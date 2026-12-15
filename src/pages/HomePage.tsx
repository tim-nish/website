import NewsletterCapture from "../components/NewsletterCapture";
import type { FeaturedItem } from "../content/featuredWork";

interface IdentityLink {
  label: string;
  href: string;
}

export interface RecentWritingItem {
  slug: string;
  title: string;
  date: string;
  language: "en" | "ja";
  platform?: string;
  href: string;
}

export interface SectionEntry {
  label: string;
  href?: string;
  count?: number;
  microDescription?: string;
}

export interface HomePageProps {
  name: string;
  positioning: string;
  identityLinks: IdentityLink[];
  now?: string;
  featuredWork: FeaturedItem[];
  recentWriting: RecentWritingItem[];
  sections: SectionEntry[];
}

function HomePage({ name, positioning, identityLinks, now, featuredWork, recentWriting, sections }: HomePageProps) {
  const [lead, ...otherFeatured] = featuredWork;

  return (
    <div className="home-page">
      <header className="hero">
        <h1>{name}</h1>
        <p className="intro">{positioning}</p>
        <p className="identity-links">
          {identityLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </header>

      {now && (
        <p className="home-now">
          <span className="eyebrow">Now</span>
          {now}
        </p>
      )}

      {lead && (
        <section aria-labelledby="featured-work-heading">
          <h2 id="featured-work-heading" className="section-heading">
            Featured work
          </h2>
          <a className="feature-lead" href={lead.href}>
            <span className="feature-lead-title">{lead.title}</span>
            <span className="feature-lead-summary">{lead.summary}</span>
            <span className="feature-lead-more">Read about it →</span>
          </a>
          {otherFeatured.length > 0 && (
            <div className="card-grid">
              {otherFeatured.map((item) => (
                <article key={`${item.type}-${item.slug}`} className="card home-featured-card">
                  <h3>
                    <a href={item.href}>{item.title}</a>
                  </h3>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {recentWriting.length > 0 && (
        <section aria-labelledby="recent-writing-heading">
          <div className="section-heading-row">
            <h2 id="recent-writing-heading" className="section-heading">
              Recent writing
            </h2>
            <a className="section-more" href="/writing/">
              All writing →
            </a>
          </div>
          <ul className="entry-list">
            {recentWriting.map((item) => (
              <li key={item.slug} className="entry-row">
                <time className="entry-date" dateTime={item.date}>
                  {item.date}
                </time>
                <span className="entry-main">
                  <a href={item.href}>{item.title}</a>
                  {item.language !== "en" && <span className="badge">{item.language.toUpperCase()}</span>}
                  {item.platform && <span className="badge">{item.platform}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sections.length > 0 && (
        <section aria-labelledby="sections-directory-heading">
          <h2 id="sections-directory-heading" className="section-heading">
            Explore
          </h2>
          <ul className="sections-directory">
            {sections.map((section) => (
              <li key={section.label}>
                {section.href ? <a href={section.href}>{section.label}</a> : <span>{section.label}</span>}
                {typeof section.count === "number" && <span className="sections-directory-count">{section.count}</span>}
                {section.microDescription && <span className="sections-directory-micro">{section.microDescription}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="home-newsletter">
        <NewsletterCapture variant="page" heading="Get updates on new projects and benchmarks." />
      </div>
    </div>
  );
}

export default HomePage;
