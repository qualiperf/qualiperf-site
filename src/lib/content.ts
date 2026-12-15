import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { initSync, parse as parseBibtex } from '@retorquere/bibtex-parser';
import { parse as parseYaml } from 'yaml';
import projectSource from '../content/projects.yml?raw';
import researcherSource from '../content/researchers.yml?raw';
import bibliography from '../content/publications.bib?raw';
import { withBase } from './paths';
import { requireHttpsUrl } from './content-utils';

export const areas = [
  {
    tag: 'Experiments',
    slug: 'experiments',
    title: 'Experimental research',
    short: 'Experiments',
    description:
      'Measure how perfusion shapes metabolism, from individual cells to the whole liver.',
  },
  {
    tag: 'Modeling',
    slug: 'modeling',
    title: 'Computational modeling',
    short: 'Modeling',
    description: 'Connect cellular, tissue, organ and whole-body models of liver function.',
  },
  {
    tag: 'Data integration',
    slug: 'dataintegration',
    title: 'Data integration',
    short: 'Data integration',
    description: 'Bring heterogeneous data together and quantify uncertainty in model predictions.',
  },
  {
    tag: 'Clinics',
    slug: 'clinics',
    title: 'Clinical research',
    short: 'Clinical research',
    description: 'Connect experimental insights with patient data to inform surgical planning.',
  },
] as const;

export interface Researcher {
  id: string;
  title: string;
  name: string;
  institute: string;
  orcid: string;
  websites: string[];
  image: string;
  projects: string[];
  tags: string[];
  publications: string[];
  cv?: string;
}

export interface Project {
  id: string;
  lead?: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
  people: Researcher[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  yearLabel: string;
  doi: string;
  url: string;
}

const portraits = import.meta.glob<string>('../assets/people/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
const illustrations = import.meta.glob<string>('../assets/icons/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const researchers: Researcher[] = (parseYaml(researcherSource) as Researcher[]).map(
  (person) => ({
    ...person,
    websites: person.websites.map((website) =>
      requireHttpsUrl(website, `Website for ${person.id}`),
    ),
    image: portraits[`../assets/people/${person.image}`],
    cv: existsSync(`public/content/cvs/CV_${person.id}.pdf`)
      ? withBase(`content/cvs/CV_${person.id}.pdf`)
      : undefined,
  }),
);

export const projects: Project[] = (
  parseYaml(projectSource) as Omit<Project, 'people' | 'image'>[]
).map((project) => ({
  ...project,
  image: illustrations[`../assets/icons/Icon_${project.id}.webp`],
  people: researchers
    .filter((person) => person.projects.includes(project.id))
    .sort((a, b) => Number(b.id === project.lead) - Number(a.id === project.lead)),
}));

export const researchProjects = projects.filter((project) => /^P\d$/.test(project.id));
export const consortium = projects.find((project) => project.id === 'QuaLiPerF')!;

const require = createRequire(import.meta.url);
initSync({
  module: readFileSync(require.resolve('@retorquere/bibtex-parser/bibtex_parser_bg.wasm')),
});

function plain(value: string = ''): string {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .replaceAll('\u2014', ' - ')
    .normalize('NFC')
    .trim();
}

const entries = new Map(parseBibtex(bibliography).entries.map((entry) => [entry.key, entry]));
export const publications: Publication[] = [...entries.values()]
  .map(({ key, fields }) => {
    const doi = (fields.doi || '').replace(/^https?:\/\/(?:dx\.)?doi\.org\//, '').trim();
    const pmid = fields.pmid || fields.pubmed;
    return {
      id: key,
      title: plain(fields.title),
      authors: (fields.author || [])
        .map((author) =>
          plain(
            author.name ||
              [author.firstName, author.prefix, author.lastName, author.suffix]
                .filter(Boolean)
                .join(' '),
          ),
        )
        .join(', '),
      journal: plain(fields.journal || fields.booktitle),
      year: Number(fields.year) || 0,
      yearLabel: plain(fields.year || 'Undated').replace(/^\((.*)\)$/, '$1'),
      doi,
      url: doi
        ? requireHttpsUrl(`https://doi.org/${doi}`, `DOI for ${key}`)
        : pmid
          ? requireHttpsUrl(`https://pubmed.ncbi.nlm.nih.gov/${pmid}/`, `PubMed link for ${key}`)
          : fields.url
            ? requireHttpsUrl(fields.url, `Publication link for ${key}`)
            : '',
    };
  })
  .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export const publicationById = new Map(
  publications.map((publication) => [publication.id, publication]),
);

export function excerpt(text: string, length = 180): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).replace(/\s+\S*$/, '')}…`;
}
