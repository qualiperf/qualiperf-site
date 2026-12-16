import { parse } from 'yaml';
import source from '../content/outputs.yml?raw';
import { projects, researchers } from './content';
import { requireHttpsUrl } from './content-utils';

export const outputSections = [
  { id: 'papers', title: 'Publications and preprints', kinds: ['Publication', 'Preprint'] },
  { id: 'resources', title: 'Data, models and software', kinds: ['Dataset', 'Model', 'Software'] },
  {
    id: 'conferences',
    title: 'Conference contributions',
    kinds: ['Presentation', 'Poster', 'Abstract'],
  },
] as const;

type OutputKind = (typeof outputSections)[number]['kinds'][number];

export interface ResearchOutput {
  id: string;
  kind: OutputKind;
  title: string;
  year: number;
  venue?: string;
  contributors?: string;
  url?: string;
  alternate?: string;
  projects: string[];
  researchers?: string[];
}

const kinds = new Set<string>(outputSections.flatMap(({ kinds }) => [...kinds]));
const projectIds = new Set(projects.map(({ id }) => id));
export const outputResearchers = new Map(researchers.map((person) => [person.id, person]));
const ids = new Set<string>();

export const researchOutputs = (parse(source) as ResearchOutput[])
  .map((output) => {
    const { id } = output;
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id))
      throw new Error(`Invalid or duplicate output ID: ${id}`);
    ids.add(id);
    if (!kinds.has(output.kind) || !output.title || !Number.isInteger(output.year)) {
      throw new Error(`Invalid research output: ${id}`);
    }
    if (!output.projects.length || output.projects.some((project) => !projectIds.has(project))) {
      throw new Error(`Invalid project for research output: ${id}`);
    }
    if (output.researchers?.some((researcher) => !outputResearchers.has(researcher))) {
      throw new Error(`Invalid researcher for research output: ${id}`);
    }
    return {
      ...output,
      url: output.url && requireHttpsUrl(output.url, `Research output ${id}`),
      alternate: output.alternate && requireHttpsUrl(output.alternate, `Preprint for ${id}`),
    };
  })
  .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export function groupOutputs(outputs: ResearchOutput[]) {
  return outputSections.map((section) => ({
    ...section,
    entries: outputs.filter((output) => section.kinds.some((kind) => kind === output.kind)),
  }));
}
