import type { RelatedGroup } from "../content/relatedView";

/** The "Related" block of a detail page: linked titles, grouped by type. */
function RelatedList({ groups }: { groups?: RelatedGroup[] }) {
  if (!groups || groups.length === 0) return null;

  return (
    <section className="related" aria-labelledby="related-heading">
      <h2 id="related-heading">Related</h2>
      {groups.map((group) => (
        <div key={group.label} className="related-group">
          <p className="eyebrow">{group.label}</p>
          <ul className="link-list">
            {group.items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default RelatedList;
