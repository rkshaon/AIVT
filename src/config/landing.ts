/**
 * Public values for the campaign pages under /launch/.
 * A page whose value is empty is left out of the production build.
 */
export const landing: { waitlistUrl: string; contactEmail: string } = {
  /** Hosted waitlist form, for example a Tally or Mailchimp link. */
  waitlistUrl: '',
  contactEmail: '',
};

export const landingActions = [
  {
    id: 'waitlist',
    title: 'Join the waitlist',
    description: 'Join the waitlist for a desktop app that organizes short filmmaking with generative AI.',
    label: 'Join the waitlist',
    href: landing.waitlistUrl,
    setting: 'waitlistUrl',
  },
  {
    id: 'contact',
    title: 'Get in touch',
    description: 'Contact us about a desktop app that organizes short filmmaking with generative AI.',
    label: 'Email us',
    href: landing.contactEmail && `mailto:${landing.contactEmail}`,
    setting: 'contactEmail',
  },
  {
    id: 'how-it-works',
    title: 'Short films with AI, step by step',
    description: 'See how a desktop app takes a short film from cast to export with generative AI.',
    label: 'See how it works',
    href: '/how-it-works/',
    setting: '',
  },
];
