import WritingListEntry, { type WritingListEntryProps } from "../components/WritingListEntry";

export interface WritingIndexPageProps {
  entries: WritingListEntryProps[];
}

function WritingList({ entries }: { entries: WritingListEntryProps[] }) {
  return (
    <div className="entry-list writing-list">
      {entries.map((entry) => (
        <WritingListEntry key={entry.slug} {...entry} />
      ))}
    </div>
  );
}

// Filters are JS-optional by construction (spec §7.3, NFR1): each "view" is its own
// always-rendered, anchor-addressable section — no JS-required faceted search, no
// CSS trickery that could hide content if unsupported. The filter nav just jumps
// the browser to the matching section.
function WritingIndexPage({ entries }: WritingIndexPageProps) {
  const enEntries = entries.filter((e) => e.language === "en");
  const jaEntries = entries.filter((e) => e.language === "ja");
  const canonicalEntries = entries.filter((e) => e.mode === "canonical");
  const externalEntries = entries.filter((e) => e.mode === "external");

  // A view is listed only when it holds some of the entries and not all of
  // them; a view equal to the whole list would repeat it.
  const views = [
    { id: "en-entries", label: "English", entries: enEntries },
    { id: "ja-entries", label: "Japanese", entries: jaEntries },
    { id: "canonical-entries", label: "Hosted here", entries: canonicalEntries },
    { id: "external-entries", label: "Elsewhere", entries: externalEntries },
  ].filter((view) => view.entries.length > 0 && view.entries.length < entries.length);

  return (
    <div className="writing-index">
      <h1>Writing</h1>
      <p className="page-lede writing-stance">
        Writing grounded in built systems and measured results — what shipped, what broke, and what the numbers
        said.
      </p>

      {views.length > 0 && (
        <nav aria-label="Filter writing" className="writing-filter-nav">
          <a href="#all-entries">All</a>
          {views.map((view) => (
            <a key={view.id} href={`#${view.id}`}>
              {view.label}
            </a>
          ))}
        </nav>
      )}

      {entries.length > 0 && (
        <section id="all-entries" aria-label="All writing">
          <WritingList entries={entries} />
        </section>
      )}

      {views.map((view) => (
        <section key={view.id} id={view.id} aria-labelledby={`${view.id}-heading`}>
          <h2 id={`${view.id}-heading`} className="section-heading">
            {view.label}
          </h2>
          <WritingList entries={view.entries} />
        </section>
      ))}
    </div>
  );
}

export default WritingIndexPage;
