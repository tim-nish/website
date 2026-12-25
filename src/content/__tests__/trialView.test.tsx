import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { collectFeedItems } from "../../feed/feedItems";
import SiteLayout from "../../layout/SiteLayout";
import ProjectDetailPage from "../../pages/ProjectDetailPage";
import { renderTrialPage } from "../../pages/renderTrialPage";
import { buildSitemapXml } from "../../seo/sitemap";
import { loadContentRegistry, type ContentRegistry } from "../load";
import { collectRelated } from "../relatedView";
import type { ProjectFrontmatter } from "../schema";
import { collectTrialPages } from "../trialView";
import { collectWritingEntries } from "../writingView";

const GOOD = path.join(process.cwd(), "content", "__fixtures__", "good");
const TRIAL_PATH = "/projects/sample-project/trials/sample-trial/";

function withoutTrials(registry: ContentRegistry): ContentRegistry {
  return {
    records: { ...registry.records, trial: [] },
    bySlug: { ...registry.bySlug, trial: {} },
    relatedBy: { ...registry.relatedBy, trial: {} },
  };
}

// Renders a project page the way scripts/generate-static.tsx does.
function renderProjectPage(registry: ContentRegistry, slug: string): string {
  const record = registry.bySlug.project[slug];
  const data = record.data as ProjectFrontmatter;
  return renderToStaticMarkup(
    <SiteLayout>
      <ProjectDetailPage
        title={data.title}
        kind={data.kind}
        status={data.status}
        started={data.started}
        links={data.links}
        bodyHtml={record.bodyHtml || undefined}
        citation={data.citation}
        related={collectRelated(registry, "project", slug)}
      />
    </SiteLayout>,
  );
}

describe("trial report pages", () => {
  const registry = loadContentRegistry({ contentDir: GOOD });
  const pages = collectTrialPages(registry);

  it("builds a page for the fixture trial under its project's address", () => {
    expect(pages.map((page) => page.path)).toEqual([TRIAL_PATH]);
  });

  it("renders the back-link with the project's title, the trial line, and the body", () => {
    const { bodyHtml } = renderTrialPage(pages[0], "Fixture Person");

    expect(bodyHtml).toContain('<a href="/projects/sample-project/">← Sample Project</a>');
    expect(bodyHtml).toContain("<h1>The sample trial found what the fixture expected</h1>");
    expect(bodyHtml).toContain("Trial report · 2026-12-21<span> · updated 2026-12-22</span>");
    expect(bodyHtml).toContain('<div class="prose trial-body">');
    expect(bodyHtml).toContain("Fixture trial body content.");
    expect(bodyHtml).toContain('<p class="fig-title">Fixture figure</p>');
    expect(bodyHtml).toContain('class="standard-cta"');
  });

  it("prints the record's label in place of Trial report when one is given", () => {
    const { bodyHtml } = renderTrialPage({ ...pages[0], label: "Design report" }, "Fixture Person");

    expect(bodyHtml).toContain("Design report · 2026-12-21");
    expect(bodyHtml).not.toContain("Trial report");
  });

  it("omits the updated part when the trial has no updated date", () => {
    const { bodyHtml } = renderTrialPage({ ...pages[0], updated: undefined }, "Fixture Person");

    expect(bodyHtml).toContain("Trial report · 2026-12-21</p>");
    expect(bodyHtml).not.toContain("updated");
  });

  it("carries the article metadata: title, summary, canonical address and Article JSON-LD", () => {
    const { headHtml } = renderTrialPage(pages[0], "Fixture Person");

    expect(headHtml).toContain("<title>The sample trial found what the fixture expected — ");
    expect(headHtml).toContain('<meta name="description" content="A fixture trial report used to exercise the trial page." />');
    expect(headHtml).toContain(`<link rel="canonical" href="https://tim-nish.dev${TRIAL_PATH}" />`);
    expect(headHtml).toContain('"@type":"Article"');
    expect(headHtml).toContain('"datePublished":"2026-12-21"');
    expect(headHtml).toContain('"dateModified":"2026-12-22"');
  });

  it("is in the sitemap and absent from the feed and the Writing index", () => {
    expect(buildSitemapXml(pages.map((page) => page.path))).toContain(`<loc>https://tim-nish.dev${TRIAL_PATH}</loc>`);

    const feed = collectFeedItems(registry);
    expect(feed.some((item) => item.link.includes("/trials/") || item.title === pages[0].title)).toBe(false);
    expect(feed).toEqual(collectFeedItems(withoutTrials(registry)));

    const writing = collectWritingEntries(registry);
    expect(writing.some((entry) => entry.href.includes("/trials/") || entry.title === pages[0].title)).toBe(false);
    expect(writing).toEqual(collectWritingEntries(withoutTrials(registry)));
  });

  it("leaves the project page unchanged", () => {
    expect(renderProjectPage(registry, "sample-project")).toBe(
      renderProjectPage(withoutTrials(registry), "sample-project"),
    );
  });
});
