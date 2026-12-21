// Search labels (schema.org structured data). Google and AI assistants read
// these to understand who Laura is, what Life 2.0 offers and how the pages
// relate. Every page points at the same Person and Organization by @id, so
// they all add up to one clear picture instead of several loose ones.

export const SITE = 'https://thelife20.com';
export const PERSON_ID = `${SITE}/#laura-kelly`;
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

// Laura's own profiles. The footer icons and the search labels both read
// from here, so a changed handle only needs updating once.
export const SOCIAL = {
  instagram: 'https://www.instagram.com/the.laura.kelly/',
  linkedin: 'https://www.linkedin.com/in/lauramccarthykelly/',
  facebook: 'https://www.facebook.com/laurajoanmccarthy2019',
  youtube: 'https://www.youtube.com/@Life20WithLaura',
};

export const laura = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Laura Kelly',
  url: `${SITE}/about`,
  image: `${SITE}/assets/laura-hero.jpg`,
  jobTitle: 'Founder, Life 2.0',
  description:
    'Leadership and personal development coach who helps business owners and leaders build a life as successful as the business they have built.',
  worksFor: { '@id': ORG_ID },
  // So search engines know these profiles are all the same person.
  sameAs: Object.values(SOCIAL),
  knowsAbout: [
    'Leadership development',
    'Personal development',
    'Coaching business owners',
    'Life design',
    'Goal setting',
    'Psychology of fulfillment',
    'Emotional regulation',
  ],
};

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Life 2.0',
  legalName: 'Life 2.0 Ventures LLC',
  url: SITE,
  founder: { '@id': PERSON_ID },
  slogan: 'Build a life where achievement and fulfillment are both possible.',
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Life 2.0',
  url: SITE,
  publisher: { '@id': ORG_ID },
};

/** Wrap one or more nodes as a single JSON-LD document. */
export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
