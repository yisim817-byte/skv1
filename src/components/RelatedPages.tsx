import { PAGE_LASTMOD, PAGE_SOURCE, relatedPages } from "@/lib/site-data";

export function RelatedPages({ slug }: { slug: string }) {
  return (
    <section className="overview-facts related-pages" aria-labelledby="related-pages-title">
      <h2 id="related-pages-title" className="overview-facts-title">
        함께 보면 좋은 안내
      </h2>
      <ul>
        {relatedPages(slug).map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <p className="overview-facts-note">
        {PAGE_SOURCE[slug] ? `${PAGE_SOURCE[slug]} · ` : null}최종 수정{" "}
        <time dateTime={PAGE_LASTMOD[slug]}>{PAGE_LASTMOD[slug]}</time>
      </p>
    </section>
  );
}
