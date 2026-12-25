import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { PAGE_DESCRIPTIONS, PAGE_TITLES, SITE_DESCRIPTION, getPage, pageJsonLd, pageOgMeta, ROBOTS_META } from "@/lib/site-data";

export const Route = createFileRoute("/pages/$")({
  beforeLoad: ({ params }) => {
    const page = getPage(params._splat ?? "");
    if (!page) throw notFound();
    return { page };
  },
  head: ({ params }) => {
    const page = getPage(params._splat ?? "");
    const shareTitle = page ? `청라 SK V1 ${page.title}` : "청라 SK V1";
    const slug = params._splat ?? "";
    const title = page
      ? (PAGE_TITLES[slug] ?? `청라 SK V1 ${page.title} | 청라 지식산업센터`)
      : "청라 SK V1";
    const description = PAGE_DESCRIPTIONS[slug] ?? SITE_DESCRIPTION;
    const url = `https://www.skv1.site/pages/${slug}`;
    return {
      meta: [
        ...(page ? [ROBOTS_META] : []),
        { title },
        {
          name: "description",
          content: description,
        },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "청라 SK V1" },
        { property: "og:locale", content: "ko_KR" },
        { property: "og:title", content: shareTitle },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: shareTitle },
        { name: "twitter:description", content: description },
        ...pageOgMeta(slug),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: page
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(pageJsonLd(slug, page.title, description)),
            },
          ]
        : [],
    };
  },
  component: SubPage,
});

function SubPage() {
  const { _splat } = Route.useParams();
  return <ContentPage slug={_splat ?? ""} />;
}
