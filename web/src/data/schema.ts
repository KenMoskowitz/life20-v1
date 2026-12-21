// Search labels (schema.org structured data). Google and AI assistants read
// these to understand who Laura is, what Life 2.0 offers and how the pages
// relate. Every page points at the same Person and Organization by @id, so
// they all add up to one clear picture instead of several loose ones.

export const SITE = 'https://thelife20.com';
export const PERSON_ID = `${SITE}/#laura-kelly`;
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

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
  // Laura's own profiles, so search engines know they are all the same person.
  sameAs: [
    'https://www.instagram.com/the.laura.kelly/',
    'https://www.linkedin.com/in/lauramccarthykelly/',
    'https://www.facebook.com/laurajoanmccarthy2019',
    'https://www.youtube.com/@Life20WithLaura',
  ],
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
