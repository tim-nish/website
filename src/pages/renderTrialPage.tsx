import { renderToStaticMarkup } from "react-dom/server";
import type { TrialPageView } from "../content/trialView";
import SiteLayout from "../layout/SiteLayout";
import { articleJsonLd, buildPageMetaHtml } from "../seo/pageMeta";
import TrialDetailPage from "./TrialDetailPage";

/** The head and body of one trial report page, as the generator writes them. */
export function renderTrialPage(view: TrialPageView, ownerName: string): { headHtml: string; bodyHtml: string } {
  const bodyHtml = renderToStaticMarkup(
    <SiteLayout>
      <TrialDetailPage
        title={view.title}
        date={view.date}
        updated={view.updated}
        label={view.label}
        projectTitle={view.projectTitle}
        projectPath={view.projectPath}
        bodyHtml={view.bodyHtml}
      />
    </SiteLayout>,
  );

  const headHtml = buildPageMetaHtml({
    title: view.title,
    description: view.summary,
    path: view.path,
    jsonLd: articleJsonLd({
      title: view.title,
      date: view.date,
      updated: view.updated,
      path: view.path,
      authorName: ownerName,
    }),
  });

  return { headHtml, bodyHtml };
}
