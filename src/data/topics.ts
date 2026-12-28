export const topics = [
  { id: 'hygiene', name: 'Daily care', blurb: 'The small habits that do most of the work.' },
  { id: 'conditions', name: 'Common conditions', blurb: 'What goes wrong, how to notice, and what helps.' },
  { id: 'whole-body', name: 'Whole\u2011body health', blurb: 'How the mouth and the rest of you are connected.' },
] as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Adds the site's base path to an internal link. */
export const link = (path: string) => `${base}${path}`;
