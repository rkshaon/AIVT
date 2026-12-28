# syntax=docker/dockerfile:1

# Build stage: Node + pnpm, matching .nvmrc (24.18.0) and the pinned
# packageManager version in package.json.
FROM node:24.18.0-alpine AS build
WORKDIR /app

# Corepack provides the pnpm version pinned in packageManager.
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# SITE_URL is optional. Without it the build omits sitemap and canonical
# URLs, same as `pnpm build` locally.
ARG SITE_URL
RUN pnpm build

# Runtime stage: nginx serving the static build. No Node in the final image.
FROM nginx:stable-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
