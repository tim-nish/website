import NewsletterCapture from "../components/NewsletterCapture";

export interface TrialDetailPageProps {
  title: string;
  date: string;
  updated?: string;
  label?: string;
  projectTitle: string;
  projectPath: string;
  bodyHtml: string;
}

function TrialDetailPage({ title, date, updated, label, projectTitle, projectPath, bodyHtml }: TrialDetailPageProps) {
  return (
    <article className="trial-detail">
      <p className="back-link">
        <a href={projectPath}>← {projectTitle}</a>
      </p>
      <h1>{title}</h1>
      <p className="article-meta-line">
        {label ?? "Trial report"} · {date}
        {updated && <span> · updated {updated}</span>}
      </p>

      <div className="prose trial-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />

      <div className="standard-cta">
        <NewsletterCapture variant="inline" heading="Get notified about what I build next." />
      </div>
    </article>
  );
}

export default TrialDetailPage;
