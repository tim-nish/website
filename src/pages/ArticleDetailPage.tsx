import NewsletterCapture from "../components/NewsletterCapture";
import RelatedList from "../components/RelatedList";
import type { RelatedGroup } from "../content/relatedView";

interface SyndicationEntry {
  platform: string;
  href: string;
}

export interface ArticleDetailPageProps {
  title: string;
  date: string;
  updated?: string;
  status: "published" | "updated" | "deprecated";
  bodyHtml: string;
  topics?: string[];
  syndication?: SyndicationEntry[];
  related?: RelatedGroup[];
}

function ArticleDetailPage({
  title,
  date,
  updated,
  status,
  bodyHtml,
  topics,
  syndication,
  related,
}: ArticleDetailPageProps) {
  return (
    <article className="article-detail">
      {status === "deprecated" && (
        <p className="lifecycle-banner">
          This article is deprecated — its content may no longer reflect current practice.
        </p>
      )}

      <p className="back-link">
        <a href="/writing/">← Writing</a>
      </p>
      <h1>{title}</h1>
      <p className="article-meta-line">
        {date}
        {updated && <span> · updated {updated}</span>}
      </p>

      <div className="prose article-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />

      {topics && topics.length > 0 && (
        <p className="topic-tags">
          {topics.map((topic) => (
            <span key={topic} className="topic-tag">
              {topic}
            </span>
          ))}
        </p>
      )}

      {syndication && syndication.length > 0 && (
        <p className="syndication-note">
          Also on{" "}
          {syndication.map((entry, index) => (
            <span key={entry.href}>
              {index > 0 && ", "}
              <a href={entry.href}>{entry.platform}</a>
            </span>
          ))}
          .
        </p>
      )}

      <RelatedList groups={related} />

      <div className="standard-cta">
        <NewsletterCapture variant="inline" heading="Get notified about what I build next." />
      </div>
    </article>
  );
}

export default ArticleDetailPage;
