import NewsletterCapture from "../components/NewsletterCapture";
import RelatedList from "../components/RelatedList";
import type { RelatedGroup } from "../content/relatedView";

interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectDetailPageProps {
  title: string;
  kind: string;
  status: "active" | "maintained" | "archived";
  started: string;
  links: ProjectLink[];
  bodyHtml?: string;
  citation?: string;
  related?: RelatedGroup[];
}

function ProjectDetailPage({
  title,
  kind,
  status,
  started,
  links,
  bodyHtml,
  citation,
  related,
}: ProjectDetailPageProps) {
  return (
    <article className="project-detail">
      {status === "archived" && (
        <p className="lifecycle-banner">This project is archived (last active {started}).</p>
      )}

      <p className="back-link">
        <a href="/projects/">← Projects</a>
      </p>
      <h1>{title}</h1>
      <p className="project-meta-line">
        {kind} · {status} · started {started}
      </p>

      <p className="project-links">
        {links.map((link) => (
          <a key={link.href} className="project-link-pill" href={link.href}>
            {link.label}
          </a>
        ))}
      </p>

      {bodyHtml && <div className="prose project-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />}

      {citation && (
        <section aria-labelledby="citation-heading">
          <h2 id="citation-heading">Citation</h2>
          <pre className="citation-block" id="citation-text">
            {citation}
          </pre>
          <button type="button" className="citation-copy-button" data-copy-target="citation-text">
            Copy BibTeX
          </button>
        </section>
      )}

      <RelatedList groups={related} />

      <div className="standard-cta">
        <NewsletterCapture variant="inline" heading="Get notified about what I build next." />
      </div>
    </article>
  );
}

export default ProjectDetailPage;
