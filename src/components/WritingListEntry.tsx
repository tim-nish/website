export interface WritingListEntryProps {
  slug: string;
  title: string;
  date: string;
  summary: string;
  language: "en" | "ja";
  mode: "canonical" | "external";
  platform?: string;
  topics: string[];
  href: string;
}

function WritingListEntry({ title, date, summary, language, platform, topics, href }: WritingListEntryProps) {
  return (
    <article className="entry-row writing-list-entry">
      <time className="entry-date" dateTime={date}>
        {date}
      </time>
      <div className="entry-main">
        <h3>
          <a href={href}>{title}</a>
          {language !== "en" && <span className="badge language-badge">{language.toUpperCase()}</span>}
          {platform && <span className="badge platform-badge">{platform}</span>}
        </h3>
        {summary && <p className="entry-summary">{summary}</p>}
        {topics.length > 0 && (
          <p className="topic-tags">
            {topics.map((topic) => (
              <span key={topic} className="topic-tag">
                {topic}
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

export default WritingListEntry;
