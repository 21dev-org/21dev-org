/**
 * Notable-figure profiles. One file per person in this folder
 * (`src/data/figures/<slug>.ts`, exporting `figure`). Pages are thin:
 * `<NotableFigureLayout slug="..." />` renders everything from here.
 *
 * Sourcing rules (docs/NOTABLE-FIGURES-BRIEF.md): every role and timeline
 * entry carries a Source with the URL, a short supporting quote copied from
 * that page, and the date it was fetched. tests/figures.test.ts enforces it.
 */

export interface Source {
  /** https URL of the page that supports the claim */
  url: string;
  /** short quote copied verbatim from that page (original language) */
  quote: string;
  /** YYYY-MM-DD the page was fetched */
  fetched: string;
}

export interface Role {
  /** zh-TW, e.g. 'Bitcoin Core 維護者' */
  label: string;
  /** organisation or project, e.g. 'Bitcoin Core' */
  org?: string;
  /** YYYY or YYYY-MM */
  since?: string;
  /** YYYY or YYYY-MM; omit when current as of `source.fetched` */
  until?: string;
  /** role has ended but the end date is not published */
  ended?: true;
  /** the source says, in the present tense on a page the person or org maintains, that this role is current */
  current?: true;
  /** YYYY[-MM[-DD]]: the date of the source that states the role, when neither start nor status is known */
  asOf?: string;
  source: Source;
}

export type EventKind = 'work' | 'role' | 'publication' | 'event';

export interface TimelineEntry {
  /** YYYY, YYYY-MM or YYYY-MM-DD */
  date: string;
  kind: EventKind;
  /** zh-TW, one sentence */
  event: string;
  source: Source;
}

export interface Work {
  /** zh-TW or original title */
  title: string;
  url: string;
  kind: 'paper' | 'book' | 'software' | 'spec' | 'talk' | 'article' | 'site';
  /** optional year */
  year?: string;
}

export interface Figure {
  slug: string;
  /** display name as the person publicly uses it */
  name: string;
  /** set for people known only by a pseudonym: never speculate about identity */
  pseudonymous?: boolean;
  /** set when the person has died (with the source in the timeline) */
  deceased?: boolean;
  /** hub grouping */
  group:
    | 'pioneer'
    | 'core'
    | 'lightning'
    | 'privacy'
    | 'wallet'
    | 'education'
    | 'business'
    | 'nostr';
  /** one zh-TW sentence for the hub card and meta description */
  tagline: string;
  /** 2–3 zh-TW sentences: what they are known for in Bitcoin */
  summary: string;
  roles: Role[];
  timeline: TimelineEntry[];
  works?: Work[];
  /** exact author names as they appear in BIP headers (for the computed BIP list) */
  bipAuthorNames?: string[];
  /** public profiles; used for links and Person.sameAs structured data */
  links: {
    label: string;
    url: string;
    /** an archive or third-party page about the person, not their own profile (kept out of sameAs) */
    archive?: true;
  }[];
  /** schema.org knowsAbout */
  knowsAbout: string[];
}
