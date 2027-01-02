import { useMemo, useState } from "react";
import {
  FLOORS,
  KAKAO_MAP,
  NAVER_MAP,
  NEWS,
  OVERVIEW_FACTS,
  OVERVIEW_FACTS_NOTE,
  OVERVIEW_QA,
  PAGE_ANSWERS,
  PAGE_LEADS,
  PAGE_DEFS,
  PAGE_SUMMARIES,
  SOURCE_LINE,
  ASOF_20261009,
  UNITS,
  getPage,
  pageImage,
} from "@/lib/site-data";
import { LOCATION_FAQ, PAGE_BODY, PAGE_CAPTIONS, PAGE_FAQ, IMAGE_COPY, DIRECT_QA, CROSS_LINK, CAPACITY_QA } from "@/lib/page-body";
import { CITATION_PARAGRAPHS } from "@/lib/citation-paragraphs";
import { INFO_VIDEOS } from "@/lib/info-videos";
import { Img, imgDims } from "./Img";
import { RelatedPages } from "./RelatedPages";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const PAGE_SIZE = 6;

// Same visual as `.sub-hero h2` in styles.css; the page title is now the semantic H1.
const SUB_HERO_H1 = {
  margin: "8px 0 0",
  fontSize: "clamp(36px, 5vw, 60px)",
  fontWeight: 300,
  letterSpacing: "-0.04em",
} as const;

const VISUALLY_HIDDEN = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

export function ContentPage({ slug }: { slug: string }) {
  const page = getPage(slug);
  if (!page) return null;
  return (
    <div className="sub-page">
      <SiteHeader tone="sub" />
      <section className="sub-hero">
        <div className="sub-hero-bg" />
        <div className="sub-hero-inner">
          <p className="sub-en">{page.en}</p>
          <h1 style={SUB_HERO_H1}>
            <span style={VISUALLY_HIDDEN}>청라 SK V1 </span>
            {page.title}
          </h1>
          {PAGE_DEFS[page.slug] ? (
            <p style={{ margin: "16px 0 0", maxWidth: 760, fontSize: 16, lineHeight: 1.65, fontWeight: 400 }}>
              {PAGE_DEFS[page.slug]}
            </p>
          ) : null}
          {PAGE_LEADS[page.slug] ? (
            <p style={{ margin: "16px 0 0", maxWidth: 760, fontSize: 16, lineHeight: 1.65, fontWeight: 400 }}>
              {PAGE_LEADS[page.slug]}
            </p>
          ) : null}
          {ASOF_20261009.has(page.slug) ? (
            <p style={{ margin: "10px 0 0", maxWidth: 760, fontSize: 13, lineHeight: 1.5 }}>{SOURCE_LINE}</p>
          ) : null}
        </div>
      </section>
      <div className="crumb-bar">
        <div className="crumb-inner">
          <a className="crumb-home" href="/">
            HOME
          </a>
          <span aria-hidden="true">›</span>
          {page.siblings.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={item.href.endsWith(page.slug) ? "is-current" : ""}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <main className="sub-main">
        <p className="sub-en-label">{page.en}</p>
        <p className="sub-ko">{page.title}</p>
        {PAGE_ANSWERS[page.slug] ? (
          <section className="page-answer page-body-text" aria-label="먼저 보는 답">
            <p>{PAGE_ANSWERS[page.slug].t}</p>
            <p className="overview-facts-note">자료 기준: {PAGE_ANSWERS[page.slug].basis}</p>
          </section>
        ) : null}
        {CITATION_PARAGRAPHS[page.slug] ? (
          <div className="page-answer page-body-text">
            <p>{CITATION_PARAGRAPHS[page.slug]}</p>
          </div>
        ) : null}
        {page.kind === "image" || page.kind === "location" ? (
          <Picture image={page.image} mobile={page.mobile} alt={`청라 SK V1 ${page.title} 안내 이미지`} />
        ) : null}
        {page.kind === "image" ? <ImageCopy slug={page.slug} /> : null}
        {page.slug === "overview.html" ? <OverviewFacts /> : null}
        {PAGE_SUMMARIES[page.slug] ? <PageSummaryTable slug={page.slug} /> : null}
        {page.kind === "floor" ? <FloorBoard /> : null}
        {page.kind === "unit" ? <UnitBoard /> : null}
        {page.kind === "unit" ? <ImageCopy slug={page.slug} /> : null}
        {page.kind === "news" ? <NewsBoard /> : null}
        {page.kind === "tv" ? <PromoFilm /> : null}
        {page.kind === "youtube" ? <YoutubeFilm /> : null}
        {page.kind === "youtube" ? <InfoVideoList /> : null}
        {/* R103 D10: 이미지·영상이 보여 주는 내용을 글자로 옮긴 캡션 */}
        {PAGE_CAPTIONS[page.slug] ? <p className="overview-facts-note">{PAGE_CAPTIONS[page.slug]}</p> : null}
        {page.kind === "location" ? <MapButtons /> : null}
        {PAGE_BODY[page.slug] ? <PageBodyText slug={page.slug} /> : null}
        {page.slug === "location.html" ? <LocationFaq /> : null}
        {PAGE_FAQ[page.slug] ? <PageFaq slug={page.slug} /> : null}
        <DirectQa slug={page.slug} />
        <CapacityQa slug={page.slug} />
        {page.notes.length ? (
          <ul className="page-info">
            {page.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
        <CrossLink slug={page.slug} />
        <EligibilityNote slug={page.slug} />
        <RelatedPages slug={page.slug} />
      </main>
      <SiteFooter />
    </div>
  );
}

// P1-5: WebP(same pixels) + intrinsic width/height. The page's main image stays eager (LCP); tab images are lazy.
function Picture({
  image,
  mobile,
  alt,
  lazy = false,
}: {
  image?: string;
  mobile?: string;
  alt: string;
  lazy?: boolean;
}) {
  if (!image) return null;
  const src = pageImage(image);
  const mobileSrc = mobile ? pageImage(mobile) : "";
  return (
    <picture className="content-picture">
      {mobile ? (
        <source media="(max-width: 768px)" srcSet={mobileSrc} {...imgDims(mobileSrc)} />
      ) : null}
      {lazy ? (
        <Img src={src} alt={alt} />
      ) : (
        <img src={src} alt={alt} decoding="async" fetchPriority="high" {...imgDims(src)} />
      )}
    </picture>
  );
}

function PlanLinks({ plans, title }: {
  plans: ReadonlyArray<readonly [string, string, string]>;
  title: string;
}) {
  return (
    <details className="plan-originals">
      <summary>{title} 원본 이미지 보기</summary>
      <ul>
        {plans.map(([label, image]) => (
          <li key={image}><a href={pageImage(image)}>{label} 평면도</a></li>
        ))}
      </ul>
    </details>
  );
}

function FloorBoard() {
  const [index, setIndex] = useState(2);
  const current = FLOORS[index] ?? FLOORS[0];
  return (
    <div>
      <div className="tab-row" role="tablist">
        {FLOORS.map(([label], i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? "is-active" : ""}
            onClick={() => setIndex(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <Picture image={current[1]} mobile={current[2]} alt={`청라 SK V1 ${current[0]} 층 평면`} lazy={index !== 2} />
      <PlanLinks plans={FLOORS} title="층별 평면도" />
    </div>
  );
}

function UnitBoard() {
  const [index, setIndex] = useState(0);
  const current = UNITS[index] ?? UNITS[0];
  return (
    <div>
      <div className="tab-row" role="tablist">
        {UNITS.map(([label], i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? "is-active" : ""}
            onClick={() => setIndex(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <Picture image={current[1]} mobile={current[2]} alt={`청라 SK V1 라이브오피스 ${current[0]} 평면`} lazy={index !== 0} />
      <PlanLinks plans={UNITS} title="라이브오피스 타입별 평면도" />
    </div>
  );
}

function NewsBoard() {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(NEWS.length / PAGE_SIZE);
  const slice = useMemo(
    () => NEWS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [page],
  );
  return (
    <div className="news">
      <ul>
        {slice.map((item) => (
          <li key={item.href + item.date}>
            <a href={item.href} target="_blank" rel="noreferrer">
              <p className="press">{item.press}</p>
              <h2>{item.title}</h2>
              <p className="info">{item.info}</p>
              <p className="date">{item.date}</p>
            </a>
          </li>
        ))}
      </ul>
      <nav className="pager" aria-label="언론보도 페이지">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            className={i === page ? "is-active" : ""}
            onClick={() => setPage(i)}
          >
            {i + 1}
          </button>
        ))}
      </nav>
    </div>
  );
}

function PromoFilm() {
  return (
    <video
      className="film"
      controls
      playsInline
      poster="/skv1/assets/images/sub/media_thum.webp"
      preload="metadata"
    >
      <source src="/media/promo.mp4?v=20260907" type="video/mp4" />
    </video>
  );
}

function YoutubeFilm() {
  return (
    <div className="youtube">
      <iframe
        src="https://www.youtube.com/embed/u57cesicD1o"
        title="청라 SK V1 유튜브영상"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

function InfoVideoList() {
  return (
    <section className="overview-facts page-body-text" aria-labelledby="info-video-title">
      <h2 id="info-video-title" className="overview-facts-title">
        지식산업센터 정보영상 {INFO_VIDEOS.length}편
      </h2>
      <p>계약 전에 많이 묻는 내용을 짧게 정리한 영상입니다. 제목을 누르면 유튜브에서 열립니다.</p>
      {INFO_VIDEOS.map((video) => (
        <div className="page-body-block" key={video.watch}>
          <h3 className="page-body-h3">
            <a href={video.watch} target="_blank" rel="noreferrer">
              {video.title}
            </a>
          </h3>
          <p className="overview-facts-note">
            {video.form} · {video.length}
          </p>
          <p>{video.summary}</p>
          <p>
            자세한 글: <a href={video.page.href}>{video.page.label}</a>
          </p>
        </div>
      ))}
    </section>
  );
}

function MapButtons() {
  return (
    <div className="map-links sub-maps">
      <a className="naver" href={NAVER_MAP} target="_blank" rel="noreferrer">
        <Img src="/skv1/assets/images/main/naver.png" alt="청라 SK V1 네이버 지도보기" />
        <Img className="hover" src="/skv1/assets/images/main/naver-hover.png" alt="청라 SK V1 네이버 지도보기 버튼(마우스 올림)" />
      </a>
      <a className="kakao" href={KAKAO_MAP} target="_blank" rel="noreferrer">
        <Img src="/skv1/assets/images/main/kakao.png" alt="청라 SK V1 다음 지도보기" />
      </a>
    </div>
  );
}

function OverviewFacts() {
  return (
    <section className="overview-facts" aria-labelledby="overview-facts-title">
      <h2 id="overview-facts-title" className="overview-facts-title">
        청라 SK V1 사업개요 요약
      </h2>
      <table>
        <caption>청라 SK V1 규모·호실 구성 (분양 상담자료 2025-09, 자료 기준일 2026-10-09)</caption>
        <tbody>
          {OVERVIEW_FACTS.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="overview-facts-note">{OVERVIEW_FACTS_NOTE}</p>
      <p className="overview-facts-note">
        소재지의 구 이름이 서구에서 서해구로 바뀐 내용은{" "}
        <a href="https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.site/cheongna/seohae-gu">인천 서해구 출범과 주소 표기</a>에
        정리했습니다.
      </p>
      {/* AEO:qa — 질문형 요약 (상기 사업개요 표 기준) */}
      {OVERVIEW_QA.map(([q, a]) => (
        <div className="overview-qa" key={q}>
          <h2 className="overview-facts-title">{q}</h2>
          <p>{a}</p>
        </div>
      ))}
      <p className="overview-facts-note">
        출처: 분양 상담자료(2025-09) 사업개요 · 자료 기준일 2026-10-09
      </p>
    </section>
  );
}

function PageSummaryTable({ slug }: { slug: string }) {
  const summary = PAGE_SUMMARIES[slug];
  if (!summary) return null;
  const id = `summary-${slug.replace(/\W+/g, "-")}`;
  return (
    <section className="overview-facts" aria-labelledby={id}>
      <h2 id={id} className="overview-facts-title">
        {summary.title}
      </h2>
      <table>
        <caption>{summary.title} (분양 상담자료 2025-09 기준)</caption>
        <tbody>
          {summary.rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="overview-facts-note">{summary.note}</p>
    </section>
  );
}

// SEO_PUSH 2026-10-06 P0-4: 이미지 안 문구를 HTML 본문으로 (출처는 page-body.ts의 src, 화면 미출력)
function PageBodyText({ slug }: { slug: string }) {
  const body = PAGE_BODY[slug];
  if (!body) return null;
  const id = `body-${slug.replace(/\W+/g, "-")}`;
  return (
    <section className="overview-facts page-body-text" aria-labelledby={id}>
      <h2 id={id} className="overview-facts-title">
        {body.title}
      </h2>
      {body.blocks.map((block, bi) => (
        <div className="page-body-block" key={bi}>
          {block.h3 ? <h3 className="page-body-h3">{block.h3}</h3> : null}
          {block.p?.map((para) => (
            <p key={para.t}>
              {para.link && para.t.includes(para.link.text) ? (
                <>
                  {para.t.slice(0, para.t.indexOf(para.link.text))}
                  <a href={para.link.href}>{para.link.text}</a>
                  {para.t.slice(para.t.indexOf(para.link.text) + para.link.text.length)}
                </>
              ) : (
                para.t
              )}
            </p>
          ))}
          {block.rows ? (
            <div className="page-body-table">
              <table>
                <caption>
                  {block.h3 ?? body.title} · 기준: {block.basis ?? "분양 상담자료(2025-09)"}
                </caption>
                {block.head ? (
                  <thead>
                    <tr>
                      {block.head.map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                ) : null}
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.cells.join("|")}>
                      {row.cells.map((cell, ci) =>
                        ci === 0 ? (
                          <th key={ci} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={ci}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      ))}
      <p className="overview-facts-note">{body.note}</p>
    </section>
  );
}

// SEO_PUSH 2026-10-06 P0-5: 보이는 FAQ (FAQPage JSON-LD와 같은 문자열)

function PageFaq({ slug }: { slug: string }) {
  const items = PAGE_FAQ[slug] ?? [];
  return (
    <section className="overview-facts" aria-labelledby={`${slug}-faq-title`}>
      <h2 id={`${slug}-faq-title`} className="overview-facts-title">
        자주 묻는 질문
      </h2>
      {items.map(({ q, a }) => (
        <div className="overview-qa" key={q}>
          <h3 className="page-body-h3">{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}

function ImageCopy({ slug }: { slug: string }) {
  const lines = IMAGE_COPY[slug];
  if (!lines) return null;
  return (
    <section className="overview-facts" aria-labelledby={`${slug}-image-copy`}>
      <h2 id={`${slug}-image-copy`} className="overview-facts-title">
        이미지 안내 글자
      </h2>
      {lines.map((line) => (
        <p className="overview-facts-note" key={line}>
          {line}
        </p>
      ))}
    </section>
  );
}

function DirectQa({ slug }: { slug: string }) {
  const items = DIRECT_QA[slug];
  if (!items) return null;
  return (
    <>
      {items.map(({ q, a, link }) => (
        <section className="overview-facts" key={q}>
          <h2 className="overview-facts-title">{q}</h2>
          <p>
            {link && a.includes(link.text) ? (
              <>
                {a.slice(0, a.indexOf(link.text))}
                <a href={link.href}>{link.text}</a>
                {a.slice(a.indexOf(link.text) + link.text.length)}
              </>
            ) : (
              a
            )}
          </p>
        </section>
      ))}
    </>
  );
}

function CapacityQa({ slug }: { slug: string }) {
  const items = CAPACITY_QA[slug];
  if (!items?.length) return null;
  return (
    <section className="overview-facts" aria-labelledby={`${slug}-capacity`}>
      <p id={`${slug}-capacity`} className="overview-facts-note">
        용량·사양 문의
      </p>
      {items.map(({ q, a }) => (
        <div key={q}>
          <h2 className="overview-facts-title">{q}</h2>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}

function EligibilityNote({ slug }: { slug: string }) {
  const text = ELIGIBILITY_NOTE[slug];
  if (!text) return null;
  return (
    <p className="overview-facts-note">
      {text.before}
      <a href={ELIGIBILITY_HREF}>{text.label}</a>
      {text.after}
    </p>
  );
}

const ELIGIBILITY_HREF = "https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.store/eligibility";
const ELIGIBILITY_NOTE: Record<string, { before: string; label: string; after: string }> = {
  "office.html": {
    before: "입주 가능 업종과 입주 요건의 근거 조문은 ",
    label: "청라지식산업센터.store 입주 요건 페이지",
    after: "에서 확인합니다.",
  },
  "unit.html": {
    before: "라이브오피스 호실을 고르기 전에, 입주 가능 업종과 입주 요건의 근거 조문은 ",
    label: "청라지식산업센터.store 입주 요건 페이지",
    after: "에서 확인합니다.",
  },
  "finance.html": {
    before: "금융·세제와 별도로, 입주 가능 업종과 입주 요건의 근거 조문은 ",
    label: "청라지식산업센터.store 입주 요건 페이지",
    after: "에서 확인합니다.",
  },
};

function CrossLink({ slug }: { slug: string }) {
  const link = CROSS_LINK[slug];
  if (!link) return null;
  return (
    <p className="overview-facts-note">
      <a href={link.href}>{link.text}</a>
    </p>
  );
}

function LocationFaq() {
  return (
    <section className="overview-facts" aria-labelledby="location-faq-title">
      <h2 id="location-faq-title" className="overview-facts-title">
        청라 SK V1 오시는길 자주 묻는 질문
      </h2>
      {LOCATION_FAQ.map(({ q, a }) => (
        <div className="overview-qa" key={q}>
          <h3 className="page-body-h3">{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}
