import type { ContentRecord, ContentRegistry } from "./load";
import type { ProjectFrontmatter, TrialFrontmatter } from "./schema";

export interface TrialPageView {
  slug: string;
  path: string;
  title: string;
  summary: string;
  date: string;
  updated?: string;
  label?: string;
  projectTitle: string;
  projectPath: string;
  bodyHtml: string;
}

/** The permanent address of a trial report (AP-3): under its project's address. */
export function trialPath(project: string, slug: string): string {
  return `/projects/${project}/trials/${slug}/`;
}

/**
 * One page view per trial record. The loader has already verified that every
 * trial's `project` names an existing project record.
 */
export function collectTrialPages(registry: ContentRegistry): TrialPageView[] {
  return (registry.records.trial as ContentRecord<TrialFrontmatter>[]).map((record) => {
    const data = record.data;
    const project = registry.bySlug.project[data.project] as ContentRecord<ProjectFrontmatter>;
    return {
      slug: record.slug,
      path: trialPath(data.project, record.slug),
      title: data.title,
      summary: data.summary,
      date: data.date,
      updated: data.updated,
      label: data.label,
      projectTitle: project.data.title,
      projectPath: `/projects/${data.project}/`,
      bodyHtml: record.bodyHtml,
    };
  });
}
