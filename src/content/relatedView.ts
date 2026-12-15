import type { ContentRecord, ContentRegistry } from "./load";
import type { ContentType } from "./schema";
import type { RelatedType } from "./schema/common";
import { isSiteProjection, type AnyArticleFrontmatter } from "./schema";

export interface RelatedItem {
  title: string;
  href: string;
}

export interface RelatedGroup {
  label: string;
  items: RelatedItem[];
}

const RELATED_TO_CONTENT: Record<RelatedType, ContentType> = {
  projects: "project",
  products: "product",
  publications: "publication",
  articles: "article",
};

const GROUP_LABEL: Record<RelatedType, string> = {
  articles: "Writing",
  projects: "Projects",
  publications: "Publications",
  products: "Products",
};

const GROUP_ORDER: RelatedType[] = ["articles", "projects", "publications", "products"];

function hrefFor(key: RelatedType, record: ContentRecord): string {
  if (key === "articles") {
    const data = record.data as AnyArticleFrontmatter;
    if (!isSiteProjection(data) && data.mode === "external" && data.external) {
      return data.external.href;
    }
    return `/writing/${record.slug}/`;
  }
  return `/${key}/${record.slug}/`;
}

/**
 * The records related to one record, as linked titles grouped by type: those it
 * names in its own `related` frontmatter and those that name it, without
 * duplicates. A detail page shows these in place of bare slugs.
 */
export function collectRelated(registry: ContentRegistry, type: ContentType, slug: string): RelatedGroup[] {
  const own = (registry.bySlug[type][slug]?.data as { related?: Partial<Record<RelatedType, string[]>> } | undefined)
    ?.related;
  const inverse = registry.relatedBy[type][slug];

  const groups: RelatedGroup[] = [];
  for (const key of GROUP_ORDER) {
    const slugs = [...(own?.[key] ?? []), ...(inverse?.[key] ?? [])];
    const seen = new Set<string>();
    const items: RelatedItem[] = [];
    for (const target of slugs) {
      if (seen.has(target)) continue;
      seen.add(target);
      const record = registry.bySlug[RELATED_TO_CONTENT[key]][target];
      if (!record) continue;
      items.push({ title: (record.data as { title: string }).title, href: hrefFor(key, record) });
    }
    if (items.length > 0) groups.push({ label: GROUP_LABEL[key], items });
  }
  return groups;
}
