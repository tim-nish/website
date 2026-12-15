import NewsletterCapture from "../components/NewsletterCapture";
import type { NewsletterIssueEntry } from "../content/newsletterView";

export interface NewsletterPageProps {
  focusAreas: string[];
  issues?: NewsletterIssueEntry[];
}

// Archive slot (Story 1.7) stays empty-safe: renders nothing until real
// newsletter-issue records exist (Story 3.6, optional per spec §6.2/§10) — per the
// cadence-honesty requirement (spec §9), this page must never claim a publishing
// frequency in its copy either, regardless of archive state.
function NewsletterPage({ focusAreas, issues = [] }: NewsletterPageProps) {
  return (
    <article className="newsletter-page">
      <h1>Working notes</h1>
      <p className="page-lede newsletter-pitch">
        Short notes from work in progress: what I tried, what held and what did not. They appear when
        there is something worth noting, on no fixed schedule.
        {focusAreas.length > 0 && ` Expect topics like ${focusAreas.join(", ")}.`}
      </p>
      {issues.length === 0 && <p className="empty-note">No notes yet. Longer pieces are under <a href="/writing/">Writing</a>.</p>}

      <NewsletterCapture variant="page" />

      {issues.length > 0 && (
        <section aria-labelledby="newsletter-archive-heading">
          <h2 id="newsletter-archive-heading">Notes so far</h2>
          <ul className="newsletter-archive-list">
            {issues.map((issue) => (
              <li key={issue.slug}>
                <p className="newsletter-archive-subject">
                  {issue.archiveHref ? <a href={issue.archiveHref}>{issue.subject}</a> : issue.subject}
                </p>
                <p className="newsletter-archive-summary">{issue.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default NewsletterPage;
