import { CITATION_PARAGRAPHS } from "@/lib/citation-paragraphs";
import { useState } from "react";
import {
  KAKAO_MAP,
  MAP_TABS,
  NAVER_MAP,
  PILLARS,
  SITE_PHONE,
  SITE_PHONE_TEL,
  SPECIALS,
  homeMorePages,
} from "@/lib/site-data";
import { HOME_QA } from "@/lib/page-body";
import { Img } from "./Img";
import { RelatedPages } from "./RelatedPages";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const PILLAR_ALT: Record<string, [string, string, string]> = {
  Traffic: ["청라하늘대교 개통 교통 배경", "청라하늘대교 쾌속교통 표지", "청라하늘대교 개통 교통 배경"],
  Business: ["청라 4차산업 비즈니스 거점 배경", "청라 4차산업 비즈니스 거점 표지", "청라 4차산업 비즈니스 거점 배경"],
  Vision: ["청라 하나드림타운 비전 배경", "청라 미래비전 안내 표지", "청라 하나드림타운 비전 배경"],
  Infra: ["청라 생활인프라 안내 배경", "청라 생활인프라 안내 표지", "청라 생활인프라 모바일 배경"],
};

export function HomePage() {
  const [map, setMap] = useState(0);
  const [special, setSpecial] = useState(0);
  const active = MAP_TABS[map] ?? MAP_TABS[0];
  const feature = SPECIALS[special] ?? SPECIALS[0];

  return (
    <div className="home">
      <SiteHeader tone="home" />
      <main>
      <section className="hero">
        <video
          className="hero-still"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/hero-poster.webp"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-copy">
          <p className="hero-kicker">
            다시 없을 <span className="c-sk">SK</span> <span className="c-v1">V1</span>
          </p>
          <p className="hero-line">성공의 기어를 올리다!</p>
          <p className="hero-logo">
            <span className="c-name">청라</span> <span className="c-sk">SK</span> <span className="c-v1">V1</span>
          </p>
          <p className="hero-sub">
            혁신적인 직선형 드라이브인을 갖춘
            <br />
            청라에서 다시 없을 비즈니스 캠퍼스!
          </p>
          <p className="hero-sub" style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, maxWidth: 640 }}>
            청라 SK V1(청라 SKV1)은 인천 서해구 파랑로 451의 지식산업센터입니다. 지식산업센터 574실·분양창고
            26실·근린생활시설 46실과 직선형 드라이브인으로 구성됩니다. 호실 조건은 분양
            상담자료(2025-09)로 확인합니다.
          </p>
          <p className="hero-sub" style={{ marginTop: 8, fontSize: 13 }}>
            자료 기준일 2026-10-09 · 출처 분양 상담자료(2025-09)
          </p>
        </div>
      </section>

      {PILLARS.map((pillar) => {
        const alt = PILLAR_ALT[pillar.key] ?? ["청라 SK V1 입지 배경", "청라 SK V1 입지 표지", "청라 SK V1 입지 모바일"];
        return (
        <section className="pillar" key={pillar.key}>
          <Img className="pillar-bg pc-only" src={pillar.bg} alt={alt[0]} />
          <Img
            className="pillar-bg mo-only"
            src={pillar.mobile ?? pillar.bg}
            alt={pillar.mobile ? alt[2] : alt[0]}
          />
          <div className="pillar-copy">
            <Img className="pillar-sign" src={pillar.sign} alt={alt[1]} />
            <h2>
              {pillar.title.split("\n").map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </h2>
            <ul>
              {pillar.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="fine">※ 상기 이미지는 이해를 돕기 위한 컷입니다.</p>
          </div>
        </section>
        );
      })}

      <p className="more-wrap">
        <a className="more" href="/pages/environment.html">
          View More +
        </a>
      </p>

      <section className="map-sec">
        <div className="map-head">
          <p>CHEONGNA SK V1</p>
          <h2>광역에서 생활권까지</h2>
        </div>
        <div className="map-layout">
          <ul className="map-tabs">
            {MAP_TABS.map((tab, index) => (
              <li key={tab.id}>
                <button
                  type="button"
                  className={index === map ? "is-active" : ""}
                  onClick={() => setMap(index)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="map-stage">
            <Img src={active.image} alt={active.label.length >= 8 ? active.label : `청라 SK V1 입지 ${active.label}`} />
            <Img className="map-logo" src="/skv1/assets/images/main/envi6-logo.png" alt="청라 SK V1" />
          </div>
        </div>
        <p className="fine center">※ 클릭하시면 해당 영역을 확인하실 수 있습니다.</p>
      </section>

      <section className="specials">
        <div className="special-stage">
          <div className="special-visual">
            <Img src={feature.image} alt={`청라 SK V1 특화설계 ${feature.no}`} />
            <a className="special-more" href="/pages/drive.html">
              <span>View</span>
              <span>More</span>
              <span>+</span>
            </a>
            <p className="special-info">
              CHEONGNA <span>SK V1</span>
            </p>
          </div>
          <div className="special-copy">
            <p className="special-lead">물류부터 첨단 제조 비즈니스를 위한</p>
            <h2>특화설계</h2>
            <Img className="special-thumb" src={feature.thumb} alt="청라 SK V1 직선형 드라이브인 차량 램프" />
            <p className="special-en">Special Design {feature.no}</p>
            <p className="special-sub">
              {feature.lines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <h3>
              {feature.title.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </h3>
            <div className="special-nav">
              {SPECIALS.map((item, index) => (
                <button
                  key={item.no}
                  type="button"
                  className={index === special ? "is-active" : ""}
                  onClick={() => setSpecial(index)}
                >
                  {item.no}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="media-zone">
        <div className="section-intro light">
          <p>Media zone</p>
          <h2>
            SK V1
            <br />
            성공의 기어를 올리다
          </h2>
          <p className="lead">
            청라 SK V1 에서
            <br />
            비즈니스의 성공 가도에 오르십시오!
          </p>
        </div>
        <video
          controls
          playsInline
          poster="/skv1/assets/images/main/video-poster-new.webp"
          preload="metadata"
        >
          <source src="/media/promo.mp4?v=20260907" type="video/mp4" />
        </video>
      </section>

      <section className="visit">
        <div className="visit-copy">
          <h2>오시는길</h2>
          <p className="fine">※ 셔틀버스의 운영 주체는 인천 서해구청으로 당사와는 무관합니다.</p>
          <ul className="visit-facts">
            <li>
              <strong>셔틀 버스</strong>
              <span>
                무료운영 중
                <br />
                (청라 SK V1 ~ 가정역)
              </span>
            </li>
            <li>
              <strong>분양 문의</strong>
              <a href={`tel:${SITE_PHONE_TEL}`}>{SITE_PHONE}</a>
            </li>
            <li>
              <strong>현장</strong>
              <span>인천광역시 서해구 파랑로 451</span>
            </li>
          </ul>
          <div className="map-links">
            <a className="naver" href={NAVER_MAP} target="_blank" rel="noreferrer">
              <Img src="/skv1/assets/images/main/naver.png" alt="청라 SK V1 네이버 지도보기" />
              <Img className="hover" src="/skv1/assets/images/main/naver-hover.png" alt="청라 SK V1 네이버 지도보기 버튼(마우스 올림)" />
            </a>
            <a className="kakao" href={KAKAO_MAP} target="_blank" rel="noreferrer">
              <Img src="/skv1/assets/images/main/kakao.png" alt="청라 SK V1 다음 지도보기" />
            </a>
          </div>
          <a className="more" href="/pages/location.html">
            View More +
          </a>
        </div>
        <Img
          className="visit-map"
          src="/skv1/assets/images/main/contact-map.webp"
          alt="청라 SK V1 위치"
        />
      </section>
      {/* R103 D8·D9: 질문형 소제목 + 답 문단(히어로 소개 문단 문장 그대로). 기존 문답 블록 클래스를 그대로 쓴다. */}
      <section className="overview-facts" style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 20px" }}>
        <div className="overview-qa" style={{ marginBottom: 32 }}>
          <p>{CITATION_PARAGRAPHS[""]}</p>
        </div>
        {HOME_QA.map(({ q, a, link }) => (
          <div className="overview-qa" key={q} style={{ marginBottom: 32 }}>
            <h2 className="overview-facts-title">{q}</h2>
            <p>{a}</p>
            {link ? (
              <p>
                <a href={link.href} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
                  {link.text}
                </a>
              </p>
            ) : null}
          </div>
        ))}
        <section className="overview-facts related-pages" aria-labelledby="home-pages-title">
          <h2 id="home-pages-title" className="overview-facts-title">
            청라 SK V1 쪽별 안내
          </h2>
          <ul>
            {homeMorePages.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>
        <RelatedPages slug="" />
      </section>
      </main>
      <SiteFooter />
    </div>
  );
}
