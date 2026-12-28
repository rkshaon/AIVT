# GitHub Actions Configuration

This documents the variables and secret used by [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml). Deploy behavior and rollback are in [Deployment and release](DEPLOYMENT_AND_RELEASE.md).

Nothing here belongs in the repository: configuration lives in GitHub so one workflow works for any domain or server.

## What the workflow uses

| Job | Runs on | Does |
|---|---|---|
| `verify` | Pull requests targeting `dev`, pushes to `dev`, manual runs | `pnpm verify` |
| `deploy` | Pushes to `dev`, manual runs | Builds the image and deploys it to the server over SSH |

## Variables
Repository **Settings → Secrets and variables → Actions → Variables**. Variables are plain text and visible to anyone who can read the repository, so none of them are sensitive.

| Name | Required | Default | Example | Purpose |
|---|---|---|---|---|
| `SITE_URL` | yes | — | `https://example.com` | Production domain, baked into the build (sitemap, canonical URLs, social preview images) |
| `SSH_HOST` | yes | — | `deploy@203.0.113.10` | SSH user and host of the deploy server |
| `SSH_KNOWN_HOSTS` | yes | — | see [Pinning the server's host key](#pinning-the-servers-host-key) | Pinned SSH host key(s); the workflow refuses unpinned connections |
| `SSH_PORT` | no | `22` | `22` | SSH port |
| `DEPLOY_BIND` | no | `127.0.0.1` | `127.0.0.1` | Interface the container publishes on. Use `0.0.0.0` only if nothing else fronts it |
| `DEPLOY_PORT` | no | `8080` | `8080` | Port the container publishes on; the TLS proxy forwards here |

## Secret
Repository **Settings → Secrets and variables → Actions → Secrets**. The private key is the only secret: it grants deploy access to the server and is masked in logs.

| Name | Required | Purpose |
|---|---|---|
| `SSH_PRIVATE_KEY` | yes | Private key whose public half authorizes the deploy user on the server. Paste the whole key, including the `-----BEGIN`/`-----END` lines |

## Setup steps
1. **Generate a dedicated deploy key pair** (do not reuse a personal key):

   ```sh
   ssh-keygen -t ed25519 -C "github-actions-deploy" -f aivt-deploy -N ""
   ```

2. **Authorize the public key on the server** — append `aivt-deploy.pub` to the deploy user's `~/.ssh/authorized_keys`. Use a user with permission to run Docker (or give it passwordless `docker` via `sudoers`).

3. **Pin the server's host key** (below) and add it as `SSH_KNOWN_HOSTS`.

4. **Add the GitHub configuration** — variables from the table above in the Variables tab, the private key (`aivt-deploy`, the file without `.pub`) as `SSH_PRIVATE_KEY` in the Secrets tab.

5. **Clean up**: delete `aivt-deploy` and `aivt-deploy.pub` from your machine once pasted; keep them nowhere else.

6. **Verify** after merging: Actions → *CI and deploy* → **Run workflow** (manual runs deploy). The workflow fails fast with a named list if anything is missing.

## Pinning the server's host key
Run this from any machine and paste the output into `SSH_KNOWN_HOSTS`:

```sh
ssh-keyscan -t ed25519,rsa your-server
```

This is what keeps deploys from silently accepting a swapped host key. If the server is rebuilt or changes keys, the deploy fails with a host key verification error until `SSH_KNOWN_HOSTS` is refreshed — that failure is intentional.

## Rotation and revocation
- **Private key leaked or rotated**: generate a new pair, replace the public key in the server's `authorized_keys`, replace `SSH_PRIVATE_KEY`. The old key stops working once removed from `authorized_keys`.
- **Server changed**: re-run `ssh-keyscan` and update `SSH_KNOWN_HOSTS`.
- **`SITE_URL` changed** (domain change): update the variable and redeploy; the value is baked in at build time, so existing deployments keep the old domain until then.

## Troubleshooting
| Failure | Likely cause |
|---|---|
| `Missing required configuration: …` | The named variable or secret is not set (or is set on a different environment) |
| `Host key verification failed` | `SSH_KNOWN_HOSTS` missing, outdated, or for a different server |
| `Permission denied (publickey)` | Public key not in the server user's `authorized_keys`, or `SSH_HOST` names the wrong user |
| Deploy stops at the health check, site left untouched | New image did not serve; on the server check `docker logs aivt-website-next` output from the run and that `DEPLOY_PORT + 1` is free |
| `permission denied` from Docker on the server | The deploy user cannot run Docker; add it to the `docker` group or allow passwordless `docker` |
