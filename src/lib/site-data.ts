import news from "./news.json";
import { HOME_QA, LOCATION_FAQ, PAGE_FAQ, DIRECT_QA, CAPACITY_QA } from "./page-body";

export const SITE_PHONE = "1833-3872";
export const SITE_PHONE_TEL = "18333872";
export const SITE_NAME = "청라 SK V1";
export const SITE_ORIGIN = "https://www.skv1.site";

export const NAVER_MAP = "https://naver.me/xE62XSik";
export const KAKAO_MAP = "https://kko.kakao.com/mp9eCjxBEh";
export const PRIVACY_URL = "https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.store/privacy";

const img = (file: string) => `/skv1/assets/images/${file}`;
// SEO_PUSH 2026-10-06 P1-5: same pixels re-encoded as WebP (q85~92, same dimensions); originals stay in public/.
export const webp = (path: string) => path.replace(/\.(jpe?g|png)$/i, ".webp");

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  {
    label: "사업개요",
    href: "/pages/overview.html",
    children: [{ label: "사업개요", href: "/pages/overview.html" }],
  },
  {
    label: "입지환경",
    href: "/pages/environment.html",
    children: [
      { label: "입지환경", href: "/pages/environment.html" },
      { label: "개발계획", href: "/pages/environment_02.html" },
      { label: "광역 위치도", href: "/pages/regional.html" },
    ],
  },
  {
    label: "특화설계",
    href: "/pages/drive.html",
    children: [
      { label: "제조물류 특화", href: "/pages/drive.html" },
      { label: "오피스업무 특화", href: "/pages/office.html" },
      { label: "시스템 특화", href: "/pages/managesystey.html" },
      { label: "부대시설 특화", href: "/pages/amenities.html" },
    ],
  },
  {
    label: "상품안내",
    href: "/pages/place.html",
    children: [
      { label: "배치도", href: "/pages/place.html" },
      { label: "횡단면도", href: "/pages/floorplan.html" },
      { label: "층별안내", href: "/pages/floor.html" },
      { label: "라이브오피스", href: "/pages/unit.html" },
    ],
  },
  {
    label: "혜택안내",
    href: "/pages/finance.html",
    children: [
      { label: "금융&세제 혜택", href: "/pages/finance.html" },
      { label: "이전 혜택", href: "/pages/benefit.html" },
    ],
  },
  {
    label: "홍보센터",
    href: "/pages/media.html",
    children: [
      { label: "언론보도", href: "/pages/media.html" },
      { label: "홍보영상", href: "/pages/tv.html" },
      { label: "유튜브영상", href: "/pages/tv2.html" },
    ],
  },
  { label: "오시는길", href: "/pages/location.html" },
];

export type PageKind = "image" | "floor" | "unit" | "news" | "tv" | "youtube" | "location";

export type PageDef = {
  slug: string;
  title: string;
  en: string;
  kind: PageKind;
  image?: string;
  mobile?: string;
  notes: string[];
  siblings: NavChild[];
};

const sib = (href: string) => {
  for (const item of NAV) {
    const kids = item.children ?? [];
    if (item.href === href || kids.some((c) => c.href === href)) {
      return kids.length ? kids : [{ label: item.label, href: item.href }];
    }
  }
  return [];
};

function page(
  slug: string,
  title: string,
  en: string,
  kind: PageKind,
  notes: string[],
  image?: string,
  mobile?: string,
): PageDef {
  const href = `/pages/${slug}`;
  return { slug, title, en, kind, notes, image, mobile, siblings: sib(href) };
}

const photoNote = "상기 사진은 2025년 6월 중 현장을 촬영한 실제컷입니다.";
const cgNote = "상기 CG는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다.";

export const PAGES: PageDef[] = [
  page("overview.html", "사업개요", "OVERVIEW", "image", [], "sub/overview.webp", "m/assets/images/sub/m_overview.webp"),
  page(
    "environment.html",
    "입지환경",
    "ENVIRONMENT",
    "image",
    [
      "본 홈페이지에 사용된 CG, 이미지 및 영상은 소비자의 이해를 돕기 위해 제작된 것으로 실제와 차이가 있을 수 있습니다.",
      "상기 지역도는 소비자의 이해를 돕기 위해 네이버 지도를 참고하여 제작한 것으로 실제와 차이가 있을 수 있습니다.",
      "상기 청라하늘대교(구 제3연륙교) 관련 내용은 [인천경제자유구역 보도자료(24.2.13), 조선일보 보도자료(24.11.22)]를 참고한 것으로 당사와는 무관하며, 문구 중 사업주체의 고의가 아닌 착오, 누락 또는 오류로 인해 일부 표기가 잘못될 수 있으므로, 혼동을 야기하는 경우 사업주체에 대한 질의를 통해 정확한 내용을 확인하시기 바랍니다.",
      "7호선 연장(예정·개통 시기 미정) 관련 내용은 [인천경제자유구역 보도자료(22.03.22), 인천광역시 보도자료(26.12.16)]를 참고한 것이며, 개통 시기는 미정이고 역명은 향후 변경이 있을 수 있습니다.",
      "청라의료복합타운 관련 내용은 [서울아산병원 보도자료(21.10.15)]를 참고한 것입니다.",
      "청라 시티타워 관련 내용은 [인천경제자유구역 보도자료(20.06.12)], 로봇랜드 관련 내용은 [인천경제자유구역 보도자료(21.06.09)]를 참고한 것이며 개발사업과 관련된 사항은 지자체 및 개발주체, 관계기관의 사정에 따라 변경 또는 취소될 수 있으며, 당사와는 무관합니다.",
      "스타필드 청라(예정), 서울아산청라병원(예정)은 네이버지도 정보 기준으로 오픈 시기는 변경될 수 있으며 당사와는 무관합니다.",
    ],
    "sub/environment.webp",
    "m/assets/images/sub/m_environment.webp",
  ),
  page(
    "environment_02.html",
    "개발계획",
    "DEVELOPMENT",
    "image",
    [
      "본 홈페이지에 사용된 CG, 이미지 및 영상은 소비자의 이해를 돕기 위해 제작된 것으로 실제와 차이가 있을 수 있습니다.",
      "7호선 연장(예정·개통 시기 미정) 관련 내용은 [인천경제자유구역 보도자료(22.03.22), 인천광역시 보도자료(26.12.16)]를 참고한 것이며, 개통 시기는 미정이고 역명은 향후 변경이 있을 수 있습니다.",
      "7호선 종착역인 석남역까지 네이버 최소 시간 측정 기준이며, 석남역에서 개통 예정(개통 시기 미정)인 커넬웨이역까지 3개 구간의 소요시간은 네이버 기준 소요 시간을 임의로 더한 것으로 실제 운영 시간과 다를 수 있습니다.",
      "상기 개발사업과 관련된 사항은 지자체 및 개발주체, 관계기관의 사정에 따라 변경 또는 취소될 수 있으며, 당사와는 무관합니다.",
    ],
    "sub/environment_02_v2.webp",
  ),
  page(
    "regional.html",
    "광역 위치도",
    "REGIONAL",
    "image",
    [
      "상기 CG는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다.",
      "상기 CG는 소비자의 이해를 돕기 위해 제작된 것으로 실제 크기 및 거리 등과 차이가 있습니다.",
    ],
    "sub/regional.webp",
    "m/assets/images/sub/m_regional.webp",
  ),
  page("drive.html", "제조물류 특화", "DRIVE-IN", "image", [cgNote, photoNote], "sub/drive.webp"),
  page("office.html", "오피스업무 특화", "OFFICE", "image", [cgNote, photoNote], "sub/office.webp"),
  page("managesystey.html", "시스템 특화", "SYSTEM", "image", [cgNote, photoNote], "sub/managesystey.webp"),
  page("amenities.html", "부대시설 특화", "AMENITIES", "image", [cgNote, photoNote], "sub/amenities.webp", "m/assets/images/sub/m_amenities_v2.webp"),
  page("place.html", "배치도", "SITE PLAN", "image", [], "sub/place.webp", "m/assets/images/sub/m_place.webp"),
  page(
    "floorplan.html",
    "횡단면도",
    "SECTION",
    "image",
    ["상기 CG(일러스트)는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 다를 수 있습니다."],
    "sub/floorplan.webp",
    "m/assets/images/sub/m_floorplan.webp",
  ),
  page(
    "floor.html",
    "층별안내",
    "FLOOR",
    "floor",
    [
      "상기 CG는 소비자의 이해를 돕기 위한 것으로 사업과정 및 실제 시공에 따라 변경될 수 있습니다.",
      "상기에 표기된 면적, 호실 등은 오류가 있을 수 있으니 자세한 내용은 대표번호 1833-3872로 확인하시기 바랍니다.",
      "호실별 평면은 분할 등으로 실제와 차이가 있을수 있으니 반드시 현장 확인이 필요합니다.",
    ],
  ),
  page(
    "unit.html",
    "라이브오피스",
    "LIVE OFFICE",
    "unit",
    ["상기 CG 및 이미지는 입주자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있으니 반드시 현장에서 확인하시기 바랍니다."],
  ),
  page(
    "finance.html",
    "금융&세제 혜택",
    "FINANCE",
    "image",
    ["적용대상 및 추징사항 등 세부조건은 관계법령 및 관할 지자체에 확인 바랍니다."],
    "sub/finance.webp",
    "m/assets/images/sub/m_finance.webp",
  ),
  // 2026-10-12 세무 확인 전 비노출(대표 방침 2026-07-02): 과밀억제권역 이전 감면(조특법 63조·지특법 79조) 문구·이미지. 파일은 보존.
  // (이미지 인자 "sub/benefit.webp", "m/assets/images/sub/m_benefit.webp" 제거 — 파일은 public에 그대로 둔다)
  page(
    "benefit.html",
    "이전 혜택",
    "BENEFIT",
    "image",
    ["적용대상 및 추징사항 등 세부조건은 관계법령 및 관할 지자체에 확인 바랍니다."],
  ),
  page("media.html", "언론보도", "MEDIA", "news", []),
  page("tv.html", "홍보영상", "FILM", "tv", []),
  page("tv2.html", "유튜브영상", "YOUTUBE", "youtube", []),
  page(
    "location.html",
    "오시는길",
    "CONTACT",
    "location",
    ["셔틀버스의 운영 주체는 인천 서해구청으로 당사와는 무관합니다."],
    "sub/location_1224.webp",
    "m/assets/images/sub/m_location_1224.webp",
  ),
];

// 사업개요 텍스트 요약 (이미지 내용을 검색엔진·AI도 읽을 수 있도록 텍스트로 병기)
// 출처: 분양 상담자료(상담북, 2025-09) p2 프로젝트 개요·p3 설계개요/용도별 분양면적표/층별개요·p16 횡단면도,
// 8~9층 업무형·10층 라이브오피스 구분은 2026-03 분양 관리대장 기준.
// 상담북의 소재지 표기는 "인천광역시 서구 파랑로 451"이며, 2026-07-01 행정구 변경으로 현재 서해구로 표기한다.
// 가격·할인·잔여호실은 넣지 않는다.
export const OVERVIEW_FACTS: [string, string][] = [
  ["사업명", "청라 SK V1"],
  ["소재지", "인천광역시 서해구 파랑로 451 (종전 표기: 인천광역시 서구 파랑로 451)"],
  ["지역지구", "준공업지역, 지구단위계획구역 (청라국제도시 도시첨단산업단지)"],
  ["용도", "공장(지식산업센터, 부대창고), 지원시설(근린생활시설)"],
  ["대지면적", "16,159.1㎡"],
  ["건축면적", "11,506.19㎡"],
  ["연면적", "126,011.73㎡"],
  ["건폐율 / 용적률", "71.21% / 432.93%"],
  ["규모", "지하 2층 ~ 지상 10층, 철근콘크리트구조"],
  ["주차", "895대 (전기차 22대 제외)"],
  ["호실 구성", "공장(지식산업센터) 574실, 공장(부대창고) 26실, 지원시설(근린생활시설) 46실 — 합계 646실"],
  [
    "층별 용도",
    "지하 2층 부대창고·주차장·기계실·전기실 / 지하 1층~지상 7층 공장(지식산업센터)·지원시설, 지상 2~7층 드라이브인 주차장 / 지상 8~10층 공장(지식산업센터: 8~9층 업무형 오피스, 10층 라이브오피스)",
  ],
];

export const OVERVIEW_FACTS_NOTE =
  "출처: 분양 상담자료(2025-09). 상기 내용은 편집 과정상 오류가 있을 수 있으며, 호실별 면적·잔여 여부·분양조건은 대표번호 1833-3872로 확인하시기 바랍니다.";

// 이미지 위주 하위 페이지의 텍스트 요약 (검색엔진·AI가 읽을 수 있도록 원본 자료 문구로 병기)
// 출처: 분양 상담자료(상담북, 2025-09) p3·p10~p14·p16, 2026년 잔여호실 안내자료(출입문 규격).
export type PageSummary = { title: string; rows: [string, string][]; note: string };

// 본문 끝 「함께 보면 좋은 안내」. 글자는 대상 쪽의 주제어를 쓴다.
const PAGE_TOPIC: Record<string, string> = {
  "overview.html": "청라 SK V1 규모와 호실 구성",
  "location.html": "현장 주소와 오시는 길",
  "environment.html": "교통·입지환경",
  "environment_02.html": "7호선 연장·GTX 개발계획",
  "regional.html": "광역 위치도",
  "drive.html": "드라이브인 구조와 층고",
  "office.html": "업무형 오피스 층고와 발코니",
  "unit.html": "라이브오피스 타입별 면적",
  "floor.html": "층별 용도와 바닥면적",
  "floorplan.html": "건물 횡단면도",
  "place.html": "건물 배치도와 출입구",
  "amenities.html": "옥상정원·휴게공간 등 부대시설",
  "managesystey.html": "건물 관리·보안 시스템",
  "finance.html": "취득세·재산세 감면 검토 요건",
  "benefit.html": "기업 이전 세제 안내",
  "media.html": "언론보도 기사 목록",
  "tv.html": "청라 SK V1 홍보영상",
  "tv2.html": "지식산업센터 정보영상 10편",
};
const PAGE_RELATED: Record<string, string[]> = {
  "": ["overview.html", "drive.html", "unit.html", "location.html"],
  "overview.html": ["floor.html", "place.html", "location.html", "managesystey.html"],
  "location.html": ["regional.html", "environment.html", "place.html", "overview.html"],
  "environment.html": ["environment_02.html", "regional.html", "location.html", "media.html"],
  "environment_02.html": ["environment.html", "regional.html", "location.html", "media.html"],
  "regional.html": ["location.html", "environment_02.html", "environment.html", "place.html"],
  "drive.html": ["floor.html", "floorplan.html", "managesystey.html", "tv.html"],
  "office.html": ["unit.html", "amenities.html", "floor.html", "benefit.html"],
  "unit.html": ["office.html", "floor.html", "amenities.html", "finance.html"],
  "floor.html": ["floorplan.html", "unit.html", "office.html", "drive.html"],
  "floorplan.html": ["floor.html", "drive.html", "place.html", "amenities.html"],
  "place.html": ["floorplan.html", "amenities.html", "location.html", "drive.html"],
  "amenities.html": ["managesystey.html", "place.html", "floorplan.html", "office.html"],
  "managesystey.html": ["amenities.html", "drive.html", "floorplan.html", "overview.html"],
  "finance.html": ["benefit.html", "unit.html", "overview.html", "tv2.html"],
  "benefit.html": ["finance.html", "overview.html", "office.html", "tv2.html"],
  "media.html": ["tv.html", "tv2.html", "environment_02.html", "benefit.html"],
  "tv.html": ["tv2.html", "media.html", "drive.html", "overview.html"],
  "tv2.html": ["tv.html", "media.html", "finance.html", "unit.html"],
};

// 첫 화면 본문이 이미 연결하는 쪽을 뺀 나머지. 첫 화면 아래 「쪽별 안내」에 쓴다.
const HOME_LINKED = new Set([...PAGE_RELATED[""], "environment.html"]);
export const homeMorePages = Object.entries(PAGE_TOPIC)
  .filter(([slug]) => !HOME_LINKED.has(slug))
  .map(([slug, label]) => ({ href: `/pages/${slug}`, label }));

export const relatedPages = (slug: string) =>
  (PAGE_RELATED[slug] ?? []).map((to) => ({ href: `/pages/${to}`, label: PAGE_TOPIC[to] }));

// 본문 안에 출처 문구가 없던 쪽의 자료 기준 한 줄.
export const PAGE_SOURCE: Record<string, string> = {
  "benefit.html": "자료 기준: 분양 상담자료(2025-09), 자료 기준일 2026-10-09",
  "environment.html": "자료 기준: 입지환경 이미지의 표기, 인천광역시 보도자료(2026-08-14, 2026-12-04, 2026-12-16)",
  "media.html": "자료 기준: 언론사 게재 기사 목록, 가장 최근 기사 2026-03-04",
  "tv.html": "자료 기준: 청라 SK V1 홍보영상(3분 59초), 게시일 2026-09-25",
  "tv2.html": "자료 기준: 유튜브 공개 영상 10편, 확인일 2026-12-25",
};

export const PAGE_SUMMARIES: Record<string, PageSummary> = {
  "drive.html": {
    title: "청라 SK V1 제조물류 특화 요약",
    rows: [
      ["직선형 드라이브인", "3번 회전으로 지상 7층까지 도달하는 직선형 드라이브인 설계"],
      ["도어투도어", "차량이 각 사업장 안으로 들어가는 도어투도어 시스템 적용"],
      ["드라이브인 주차장", "지상 2~7층 (지상 1층 하역장)"],
      ["제조형 공장 층고", "지상 2~7층 5,600mm (천정마감 없음)"],
      ["호실 출입문", "지하 1층~지상 7층 제조형 호실 약 폭 2.5m × 높이 3.0m (위치에 따라 차량 출입 제한 가능)"],
    ],
    note: "출처: 분양 상담자료(2025-09) p3·p11·p12·p16, 2026년 잔여호실 안내자료. 차량 제원별 진입 가능 여부와 바닥하중은 현장에서 확인하시기 바랍니다.",
  },
  "floorplan.html": {
    title: "청라 SK V1 층별 층고·용도 요약 (횡단면도 기준)",
    rows: [
      ["지상 10층", "라이브오피스 · 층고 4,800mm / 천정고 4,100mm"],
      ["지상 8~9층", "공장(업무형) · 층고 5,600mm / 천정고 4,200mm"],
      ["지상 2~7층", "공장(제조형)·드라이브인 지상주차장 · 층고 5,600mm (천정마감 없음)"],
      ["지상 1층", "지원시설·하역장·지상주차장 · 층고 6,000mm / 천정고 4,200mm"],
      ["지하 1층", "공장·지원시설·지하주차장 · 층고 5,800mm / 천정고 3,000mm (공장은 천정마감 없음)"],
      ["지하 2층", "공장(부대창고)·주차장·기계실·전기실"],
    ],
    note: "출처: 분양 상담자료(2025-09) p16 횡단면도, p3 층별개요. 개별 호실의 유효 층고는 구간에 따라 다를 수 있으니 현장에서 확인하시기 바랍니다.",
  },
  "amenities.html": {
    title: "청라 SK V1 부대시설 특화 요약",
    rows: [
      ["옥상정원", "하늘 정원에서 휴식할 수 있는 입주사 편의시설 (배치도상 옥상정원)"],
      ["테라스 정원·휴게공간", "테라스 정원, 휴게공간 등 입주사 편의시설"],
      ["업무형 층 휴게공간", "지상 8층 휴게공간 (횡단면도 기준)"],
    ],
    note: "출처: 분양 상담자료(2025-09) p10·p13·p14·p16. 시설 위치와 이용 범위는 현장에서 확인하시기 바랍니다.",
  },
};

// SEO_PUSH 2026-10-06 P0-2: 'SKV1' 붙여쓰기 병기 + 홈 title '분양'. 수치·주소는 사업개요 표·푸터에 이미 있는 값만 사용.
export const SITE_TITLE = "청라 SK V1 | 청라 지식산업센터 분양 안내";
export const SITE_DESCRIPTION =
  "청라 SK V1(SKV1)은 인천 서해구 파랑로 451 지식산업센터입니다. 574실·분양창고 26실·근린생활시설 46실과 직선형 드라이브인으로 구성됩니다.";

const OG_COVER = { src: "https://www.skv1.site/og/cover.jpg", alt: "청라 SK V1 건물 외관" };
const OG_BY_SLUG: Record<string, { src: string; alt: string }> = {
  "overview.html": { src: "https://www.skv1.site/og/building.jpg", alt: "청라 SK V1 건물 외관" },
  "location.html": { src: "https://www.skv1.site/og/regional.jpg", alt: "청라 SK V1 광역 위치도" },
  "regional.html": { src: "https://www.skv1.site/og/regional.jpg", alt: "청라 SK V1 광역 위치도" },
  "environment.html": { src: "https://www.skv1.site/og/environment.jpg", alt: "청라 SK V1 입지환경 지도" },
  "environment_02.html": { src: "https://www.skv1.site/og/development.jpg", alt: "청라 IHP 도시첨단산업단지 업종배치계획도" },
  "unit.html": { src: "https://www.skv1.site/og/liveoffice.jpg", alt: "청라 SK V1 라이브오피스 복층 내부" },
  "place.html": { src: "https://www.skv1.site/og/place.jpg", alt: "청라 SK V1 배치도" },
  "amenities.html": { src: "https://www.skv1.site/og/garden.jpg", alt: "청라 SK V1 8층 옥외정원(공용부)" },
  "managesystey.html": { src: "https://www.skv1.site/og/building.jpg", alt: "청라 SK V1 건물 외관" },
  "finance.html": { src: "https://www.skv1.site/og/building.jpg", alt: "청라 SK V1 건물 외관" },
  "benefit.html": { src: "https://www.skv1.site/og/building.jpg", alt: "청라 SK V1 건물 외관" },
  "tv.html": { src: "https://www.skv1.site/og/film.jpg", alt: "청라 SK V1 홍보영상 첫 장면" },
  "tv2.html": { src: "https://www.skv1.site/og/film.jpg", alt: "청라 SK V1 홍보영상 첫 장면" },
  "office.html": { src: "https://www.skv1.site/og/office.jpg", alt: "청라 SK V1 업무형 오피스 호실 내부" },
  "drive.html": { src: "https://www.skv1.site/og/drive.jpg", alt: "청라 SK V1 직선형 드라이브인 내부" },
  "floor.html": { src: "https://www.skv1.site/og/floor.jpg", alt: "청라 SK V1 1층 평면" },
  "floorplan.html": { src: "https://www.skv1.site/og/section.jpg", alt: "청라 SK V1 횡단면 도면" },
};

export const ROBOTS_META = {
  name: "robots",
  content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

export function pageOgMeta(slug = "") {
  const og = OG_BY_SLUG[slug] ?? OG_COVER;
  return [
    { property: "og:image", content: og.src },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: og.alt },
    { name: "twitter:image", content: og.src },
    { name: "twitter:image:alt", content: og.alt },
  ];
}

// SEO_PUSH 2026-10-06 P0-3: 하위 페이지 <title> (og:title·H1은 그대로). 없는 페이지는 기존 형식 "청라 SK V1 {제목} | 청라 지식산업센터".
export const PAGE_TITLES: Record<string, string> = {
  "location.html": "청라 SK V1 주소·오시는길 | 서해구 파랑로 451",
  "drive.html": "청라 SK V1 드라이브인 | 제조물류 특화설계",
  "unit.html": "청라 SK V1 라이브오피스 평면도 | A·B·C·D 타입",
  "floor.html": "청라 SK V1 층별 평면도 | 지하 2층부터 지상 10층",
  "overview.html": "청라 SK V1 사업개요 | 지하2층~지상10층 646실",
  "office.html": "청라 SK V1 오피스 설계 | 8~9층 층고·발코니",
  "managesystey.html": "청라 SK V1 건물 설비 | 보안·에너지·통신",
  "amenities.html": "청라 SK V1 부대시설 | 옥상정원·8층 휴게공간·세미나실",
  "finance.html": "청라 SK V1 취득세·재산세 감면 요건 | 금융·세제 안내",
  "benefit.html": "청라 SK V1 기업 이전 | 법인세·취득세 확인 사항",
  "environment.html": "청라 SK V1 입지환경 | 청라하늘대교·7호선 연장(예정)",
  "environment_02.html": "청라 SK V1 주변 개발계획 | IHP·7호선 연장(예정)",
  "place.html": "청라 SK V1 배치도 | 주출입구·차량 진출입구",
  "regional.html": "청라 SK V1 광역 위치도 | 청라국제도시 IHP",
  "floorplan.html": "청라 SK V1 횡단면도 | 층별 층고·천정고",
};

export const PAGE_DESCRIPTIONS: Record<string, string> = {
  "overview.html": "청라 SK V1 사업개요 — 인천 서해구 파랑로 451, 지하 2층~지상 10층, 지식산업센터 574실·부대창고 26실·근린생활시설 46실 구성. 상담 1833-3872",
  "environment.html": "청라 SK V1 입지환경 — 청라하늘대교는 2026년 1월 5일 개통했습니다. 7호선 연장(예정·개통 시기 미정)과 GTX-D·E 계획(고시 전·시기 미정)을 2026년 12월 기준으로 안내합니다.",
  "environment_02.html": "청라 SK V1 개발계획 — 청라하늘대교는 2026년 1월 5일 개통했습니다. 7호선 연장(예정·개통 시기 미정)과 GTX-D·E 계획(고시 전·시기 미정)의 2026년 12월 발표 내용입니다.",
  "regional.html": "청라 SK V1 광역 위치도 — 청라하늘대교는 영종과 청라를 잇고 2026년 1월 5일 개통했습니다. CG는 실제 거리와 다를 수 있습니다. 커넬웨이역은 예정입니다.",
  "drive.html": "청라 SK V1 드라이브인은 3번 회전으로 7층까지 올라가는 직선형 구조입니다. 제조형 공장 층고, 호실 출입문 크기, 지하 1층 구간별 층고를 안내합니다.",
  "office.html": "청라 SK V1 오피스업무 특화 — 전호실 발코니(지상2~9층 공장기준)와 라이브오피스 테라스 설계를 CG와 현장 실사 사진으로도 함께 안내합니다.",
  "managesystey.html": "청라 SK V1 시스템 특화 — 24시간 통합 감시 시스템과 에너지 절감 시스템, 첨단 정보통신 설계를 CG와 현장 실사 사진으로도 안내합니다.",
  "amenities.html": "청라 SK V1 부대시설 특화 — 옥상 하늘정원, 8층 휴게공간, 8층 테라스정원, 1층 세미나실 등 편의시설을 CG와 현장 실사로 안내합니다.",
  "place.html": "청라 SK V1 배치도 — 대지경계선 안의 옥상정원·테라스와 주출입구, 주출입구 쪽 파랑로와 반대편 녹지가 함께 표시되어 있는 배치 CG입니다.",
  "floorplan.html": "청라 SK V1 횡단면도 — 공장(제조형)·공장(업무형)·라이브오피스·지원시설·분양창고, 지상·지하 주차장과 하역장이 층별로 표시된 CG입니다.",
  "floor.html": "청라 SK V1 층별안내 — 지하 2층부터 지상 10층까지 층별 평면을 안내합니다. 면적·호실은 대표번호로 확인하시기 바랍니다. 면적은 ㎡ 단위입니다.",
  "unit.html": "청라 SK V1 라이브오피스 — A·B·C·D 타입별 라이브오피스 평면 이미지를 안내합니다. 실제와 차이가 있을 수 있으니 현장에서 확인하시기 바랍니다.",
  "finance.html": "청라 SK V1을 최초 분양받아 직접 사용하는 중소기업의 취득세 35%·재산세 35% 경감 검토 요건과 적용 기한, 추징 주의사항을 안내합니다.",
  "benefit.html": "청라 SK V1으로 회사를 옮길 때 법인세·소득세 감면을 받을 수 있는지, 취득세·재산세 경감은 어떤 요건으로 검토하는지 안내합니다.",
  "media.html": "청라 SK V1 언론보도 — 대한경제, 뉴스핌, 한경머니, 서울경제TV, AP신문, 파이낸셜뉴스의 청라 SK V1 기사 목록과 원문 링크입니다.",
  "tv.html": "청라 SK V1 홍보영상 — 청라 SK V1 홍보영상을 이 페이지에서 바로 시청합니다. 첫 화면에는 SK V1 간판이 보이는 건물 외관이 나옵니다.",
  "tv2.html": "청라 SK V1 유튜브 영상 목록입니다. 지식산업센터 공실 확인, 입주계약, 라이브오피스, 전용률, 드라이브인을 다룬 정보영상 10편의 제목·길이·요약을 안내합니다.",
  "location.html": "청라 SK V1 오시는길 — 인천 서해구 파랑로 451 현장과 네이버·카카오 길찾기. 청라하늘대교는 2026년 1월 5일 개통했습니다. 청라 SK V1~가정역 셔틀버스가 무료로 운행합니다.",
};

// R103 D6·D17: K1·K2가 같은 건물을 같은 @id로 가리킨다. 주소는 화면 표기 「인천광역시 서해구 파랑로 451」을 나눠 담는다(우편번호는 화면에 없어 넣지 않음).
export const BUILDING_ID = `${SITE_ORIGIN}/#building`;
export const BUILDING_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "파랑로 451",
  addressLocality: "서해구",
  addressRegion: "인천광역시",
  addressCountry: "KR",
};

export const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      // R103 D5: 화면·설명문에 쓰인 표기만(설명문 「청라 SK V1(SKV1)」, 홈 제목 「SK V1」)
      alternateName: ["SKV1", "SK V1"],
      url: `${SITE_ORIGIN}/`,
      sameAs: [
        "https://www.youtube.com/channel/UCvgJ7LvyeM3PMMU2exUJGtA",
        "https://blog.naver.com/star_7777",
      ],
      inLanguage: "ko-KR",
      about: { "@id": BUILDING_ID },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.humanekorea.co.kr/#organization",
        name: "휴메인코리아",
        url: "https://www.humanekorea.co.kr/",
        telephone: "+82-1833-3872",
      },
    },
    {
      "@type": "Place",
      "@id": BUILDING_ID,
      name: SITE_NAME,
      address: BUILDING_ADDRESS,
      // 좌표: 브이월드(국토교통부) 주소 검색 「인천광역시 서해구 파랑로 451」
      geo: { "@type": "GeoCoordinates", latitude: 37.521416, longitude: 126.650321 },
    },
  ],
};

export function getPage(slug: string) {
  return PAGES.find((p) => p.slug === slug);
}

export function pageImage(file?: string) {
  if (!file) return "";
  if (file.startsWith("m/")) return webp(`/skv1/${file}`);
  return webp(img(file));
}

export const FLOORS = [
  ["B2F", "sub/floor_b2f.webp", "m/assets/images/sub/m_floor_b2f.webp"],
  ["B1F", "sub/floor_b1f.webp", "m/assets/images/sub/m_floor_b1f.webp"],
  ["1F", "sub/floor_1f.webp", "m/assets/images/sub/m_floor_1f.webp"],
  ["2F", "sub/floor_2f.webp", "m/assets/images/sub/m_floor_2f.webp"],
  ["3F", "sub/floor_3f.webp", "m/assets/images/sub/m_floor_3f.webp"],
  ["4F", "sub/floor_4f.webp", "m/assets/images/sub/m_floor_4f.webp"],
  ["5F", "sub/floor_5f.webp", "m/assets/images/sub/m_floor_5f.webp"],
  ["6F", "sub/floor_6f.webp", "m/assets/images/sub/m_floor_6f.webp"],
  ["7F", "sub/floor_7f.webp", "m/assets/images/sub/m_floor_7f.webp"],
  ["8F", "sub/floor_8f.webp", "m/assets/images/sub/m_floor_8f.webp"],
  ["9F", "sub/floor_9f.webp", "m/assets/images/sub/m_floor_9f.webp"],
  ["10F", "sub/floor_10f.webp", "m/assets/images/sub/m_floor_10f.webp"],
] as const;

export const UNITS = [
  ["A TYPE", "sub/unit_a_v2.webp", "m/assets/images/sub/m_unit_a_v2.webp"],
  ["B TYPE", "sub/unit_b_v2.webp", "m/assets/images/sub/m_unit_b_v2.webp"],
  ["C TYPE", "sub/unit_c_v2.webp", "m/assets/images/sub/m_unit_c_v2.webp"],
  ["D TYPE", "sub/unit_d_v3.webp", "m/assets/images/sub/m_unit_d_v3.webp"],
] as const;

export type NewsItem = {
  press: string;
  title: string;
  info: string;
  date: string;
  href: string;
};

export const NEWS = news as NewsItem[];

export const MAP_TABS = [
  { id: "00", label: "전체 보기", image: webp(img("main/envi6-map.webp")) },
  { id: "01", label: "청라하늘대교(구 제3연륙교) 개통", image: webp(img("main/envi6-map-01.webp")) },
  { id: "02", label: "인천지하철2호선", image: webp(img("main/envi6-map-02.webp")) },
  { id: "03", label: "7호선연장 (예정·개통 시기 미정)", image: webp(img("main/envi6-map-03.webp")) },
  { id: "04", label: "청라국제도시", image: webp(img("main/envi6-map-04.webp")) },
  { id: "05", label: "GRT노선 (702번)", image: webp(img("main/envi6-map-05.webp")) },
  { id: "06", label: "GRT노선 (701번)", image: webp(img("main/envi6-map-06.webp")) },
];

export const PILLARS = [
  {
    key: "Traffic",
    sign: img("main/envi2-sign.png"),
    bg: webp(img("main/envi2-bg.webp")),
    title: "청라하늘대교(구 제3연륙교) 개통으로\n쾌속교통",
    points: [
      "청라하늘대교(구 제3연륙교) 개통으로, 여의도~인천공항 이동 시간 단축",
      "7호선 청라 연장 1단계, 2028년 9월 공사 완료 계획(개통 시기 미정)",
      "GTX-D·E, 제5차 국가철도망 계획안에 포함(고시 전·정차역과 시기 미정)",
    ],
  },
  {
    key: "Business",
    sign: img("main/envi5-sign.png"),
    bg: webp(img("main/business-bg.webp")),
    title: "4차 산업 연계\n비즈니스 거점",
    points: [
      "현대 무벡스 R&D센터, 지엠테크니컬센터",
      "로봇산업 특화도시(로봇랜드 테마파크 예정)",
    ],
  },
  {
    key: "Vision",
    sign: img("main/envi4-sign.png"),
    bg: webp(img("main/envi4-bg.webp")),
    title: "빛나는 청라의\n미래비전",
    points: ["청라 하나드림타운 그룹헤드쿼터 ’26.5.21 준공", "청라 호수공원에 조성되는 시티타워 예정"],
  },
  {
    key: "Infra",
    sign: img("main/envi3-sign.png"),
    bg: webp(img("main/infra-bg.webp")),
    mobile: webp("/skv1/m/assets/images/main/m_infra-bg.webp"),
    title: "더 가깝게 누리는\n생활인프라",
    points: [
      "코스트코 청라점, 스타필드 청라(예정)",
      "의료복합타운 내 서울아산청라병원(예정)",
    ],
  },
];

export const SPECIALS = [
  {
    no: "01",
    thumb: webp(img("main/special-img-02-new-01.webp")),
    image: webp(img("main/special-img-01-new.webp")),
    lines: ["3번 회전만으로", "7층까지 도달하여 동선이 편리한"],
    title: ["직선형", "드라이브인 시스템"],
  },
  {
    no: "02",
    thumb: webp(img("main/special-img-02-new-02.webp")),
    image: webp(img("main/special-img-02-new.webp")),
    lines: ["차량이 각 사업장 안으로 진입하여 운반,", "물류 작업에 유리한"],
    title: ["도어투도어", "시스템 적용"],
  },
  {
    no: "03",
    thumb: webp(img("main/special-img-02-new-03.webp")),
    image: webp(img("main/special-img-03-new.webp")),
    lines: ["오피스 전호실 발코니 특화,", "라이브오피스 테라스설계, 옥상정원 등"],
    title: ["쾌적하고", "개방감·채광을 고려한 설계"],
  },
];

// AEO/GEO (2026-10-04): 사업개요 페이지 질문형 요약 — OVERVIEW_FACTS(분양 상담자료 2025-09)에 있는 사실만 사용
export const PAGE_LAST_MODIFIED = "2026-10-04";
// 화면에 적는 자료 기준일(개요 문답에 이미 있는 2026-10-09)과 WebPage dateModified를 맞춘다.
export const ASOF_20261009 = new Set([
  "",
  "overview.html",
  "location.html",
  "finance.html",
  "benefit.html",
  "drive.html",
  "office.html",
  "unit.html",
  "floor.html",
  "environment.html",
  "environment_02.html",
]);
export const SOURCE_LINE = "자료 기준일 2026-10-09 · 출처 분양 상담자료(2025-09)";
export const PAGE_DEFS: Record<string, string> = {
  "floor.html":
    "청라 SK V1은 지하 2층~지상 10층, 연면적 합계 126,011.73㎡의 지식산업센터로, 지하 2층은 부대창고·주차장, 지하 1층~지상 7층은 공장(지식산업센터)·지원시설, 지상 8~9층은 업무형 오피스, 10층은 라이브오피스입니다. (분양 상담자료 2025-09, 자료 기준일 2026-10-09)",
  "finance.html":
    "청라 SK V1 취득세·재산세 감면은 지식산업센터를 최초로 분양받은 입주자가 중소기업기본법 제2조에 따른 중소기업을 영위할 때 검토하는 취득세 35%·재산세 35% 감면입니다. (지방세특례제한법 제58조의2, 2028년 12월 31일까지, 자료 기준일 2026-10-09)",
};
export const PAGE_LEADS: Record<string, string> = {
  "overview.html":
    "청라 SK V1은 인천 서해구 파랑로 451의 지식산업센터입니다. 지하 2층~지상 10층에 지식산업센터 574실·분양창고 26실·근린생활시설 46실이 있습니다. 호실별 면적과 분양조건은 분양 상담자료(2025-09)로 확인합니다.",
  "location.html":
    "청라 SK V1 현장은 인천광역시 서해구 파랑로 451(청라동 202-2)입니다. 지식산업센터·분양창고·근린생활시설이 있는 사업지입니다. 청라하늘대교는 2026년 1월 5일 개통했습니다.",
  "environment.html":
    "청라 SK V1은 인천 서해구 파랑로 451 지식산업센터입니다. 청라하늘대교는 2026년 1월 5일 개통했고 7호선 연장은 예정이며 개통 시기는 미정입니다. 주변 개발 일정은 관계기관 자료를 확인합니다.",
  "finance.html":
    "청라 SK V1 금융·세제 안내는 인천 서해구 파랑로 451 지식산업센터의 조건을 설명합니다. 호실별 분양가 숫자는 이 페이지에 없습니다. 적용 요건은 관계 법령과 관할 지자체 기준으로 확인합니다.",
  "drive.html":
    "청라 SK V1 드라이브인은 인천 서해구 파랑로 451 지식산업센터의 직선형 차량 진입 설계입니다. 3번 회전으로 7층까지 도달하는 구조로 안내됩니다. 차량 제원과 실제 동선은 현장에서 확인합니다.",
  "office.html":
    "청라 SK V1 업무형 오피스는 인천 서해구 파랑로 451 지식산업센터의 오피스 업무공간입니다. 전호실 발코니 특화와 채광을 고려한 설계로 안내됩니다. 호실 조건은 현장에서 확인합니다.",
  "unit.html":
    "청라 SK V1 라이브오피스는 인천 서해구 파랑로 451 지식산업센터의 지상 10층 업무공간입니다. A·B·C·D 타입 평면으로 안내됩니다. 면적과 잔여 여부는 현장에서 확인합니다.",
};
// 본문 맨 앞의 답 문단. 값은 모두 같은 쪽이나 이 사이트 화면에 이미 있는 것만 쓴다.
export const PAGE_ANSWERS: Record<string, { t: string; basis: string }> = {
  "overview.html": {
    t: "청라 SK V1의 규모는 지하 2층~지상 10층, 연면적 126,011.73㎡입니다. 호실은 지식산업센터 574실, 부대창고 26실, 근린생활시설 46실로 합계 646실입니다.",
    basis: "분양 상담자료(2025-09), 자료 기준일 2026-10-09",
  },
  "unit.html": {
    t: "청라 SK V1의 라이브오피스는 지상 10층에 있는 지식산업센터 업무공간입니다. 전용면적은 A타입 51.41㎡, B타입 49.81㎡, C타입 40.26㎡, D타입 51.11㎡입니다.",
    basis: "분양 상담자료(2025-09), 라이브오피스 타입 안내 이미지",
  },
  "floor.html": {
    t: "청라 SK V1의 층별 구성은 지하 2층 분양창고, 지하 1층~지상 1층 공장·지원시설, 지상 2~7층 제조형 공장과 드라이브인 주차장, 지상 8~10층 업무형 공간입니다. 이 가운데 10층이 라이브오피스입니다.",
    basis: "분양 상담자료(2025-09) 층별개요",
  },
  "drive.html": {
    t: "청라 SK V1의 드라이브인은 차량이 3번 회전으로 지상 7층까지 올라가는 직선형 구조입니다. 드라이브인 주차장은 지상 2~7층에 있으며, 호실 위치에 따라 차량 출입이 제한될 수 있습니다.",
    basis: "분양 상담자료(2025-09), 2026년 잔여호실 안내자료",
  },
  "office.html": {
    t: "청라 SK V1의 업무형 오피스는 지상 8~9층에 있으며 층고 5,600mm, 천정고 4,200mm입니다. 발코니는 지상 2~9층 공장 전 호실에 있습니다.",
    basis: "분양 상담자료(2025-09) 층별개요·횡단면도",
  },
  "managesystey.html": {
    t: "청라 SK V1의 시스템 특화는 24시간 CCTV 통합 감시, 로이복층 유리와 기밀성 높은 창호, 광케이블 정보통신 인프라의 세 가지입니다.",
    basis: "시스템 특화 이미지, 분양 상담자료(2025-09)",
  },
  "amenities.html": {
    t: "청라 SK V1의 부대시설은 옥상 하늘정원, 8층 휴게공간, 8층 테라스정원, 1층 세미나실입니다. 입주사가 함께 쓰는 편의시설이며 이용 범위는 관리 규정으로 확인합니다.",
    basis: "부대시설 특화 이미지, 분양 상담자료(2025-09)",
  },
  "environment.html": {
    t: "청라 SK V1의 교통 여건은 2026년 1월 5일 개통한 청라하늘대교와 공사 중인 7호선 청라 연장으로 나눠 봅니다. 7호선 연장의 개통 시기는 미정입니다.",
    basis: "인천광역시 보도자료(2026-08-14, 2026-12-04, 2026-12-16)",
  },
  "environment_02.html": {
    t: "청라 SK V1의 주변 개발계획은 공사 중인 7호선 청라 연장(개통 시기 미정)과 계획 단계인 GTX-D·E(고시 전·시기 미정)입니다. 7호선 1단계는 2028년 9월까지 공사를 마칠 계획입니다.",
    basis: "인천광역시 보도자료(2026-12-04, 2026-12-16), 확인일 2026-12-24",
  },
  "place.html": {
    t: "청라 SK V1의 배치도는 건물과 도로, 출입구의 위치를 보여 주는 CG입니다. 주출입구 2곳과 부출입구 1곳, 차량진입구와 차량진출구가 모두 파랑로 쪽에 있습니다.",
    basis: "배치도 이미지, 확인일 2026-12-27",
  },
  "regional.html": {
    t: "청라 SK V1의 광역 위치도는 사업지와 커넬웨이역(예정·개통 시기 미정), 가정역, 중봉로 교차로, 주변 산업·생활시설의 위치를 함께 표시한 CG입니다.",
    basis: "광역 위치도 이미지, 확인일 2026-12-27",
  },
  "media.html": {
    t: "청라 SK V1의 언론보도는 대한경제·뉴스핌·한경머니 등 언론사에 실린 기사 목록입니다. 가장 최근 기사는 2026년 3월 4일자이며, 제목을 누르면 언론사 원문이 열립니다.",
    basis: "가장 최근 기사 2026-03-04, 언론사 게재 기사 목록",
  },
  "tv2.html": {
    t: "청라 SK V1의 유튜브 영상은 공실 확인, 입주계약, 라이브오피스, 전용률, 드라이브인을 다룬 지식산업센터 정보영상 10편입니다. 영상마다 자세한 글을 함께 연결했습니다.",
    basis: "유튜브 공개 영상 10편, 확인일 2026-12-25",
  },
};
// SEO_PUSH 2026-10-06: 본문을 바꾼 페이지는 dateModified 갱신
export const PAGE_MODIFIED_20261012 = new Set(["benefit.html"]); // v14.0 §2 세제 비노출
export const PAGE_MODIFIED_20261009 = new Set(["managesystey.html", "floor.html"]);
export const PAGE_MODIFIED_20261008 = new Set(["drive.html", "unit.html", "office.html", "amenities.html"]);
export const PAGE_MODIFIED_20261006 = new Set([
  "",
  "location.html",
  "drive.html",
  "unit.html",
  "overview.html",
  "floor.html",
  "office.html",
  "amenities.html",
  "managesystey.html",
  "finance.html",
  "benefit.html",
]);

// R103: 본문(main)을 바꾼 6페이지(홈·overview·location·place·regional·tv)만 2026-11-12. 공용 푸터 로고 alt만 바뀐 페이지는 날짜를 두지 않는다.
// R59에서 PAGE_LASTMOD로 대체. 값은 운영 sitemap lastmod 그대로. 화면 자료 기준일 문구는 바꾸지 않는다.
// 2027-01-02: 모든 쪽에 안내 문단을 더함(SEO6-0102).
export const PAGE_LASTMOD: Record<string, string> = {
  "": "2027-01-02",
  "overview.html": "2027-01-02",
  "location.html": "2027-01-02",
  "office.html": "2027-01-02",
  "unit.html": "2027-01-02",
  "floor.html": "2027-01-02",
  "floorplan.html": "2027-01-02",
  "finance.html": "2027-01-02",
  "benefit.html": "2027-01-02",
  "amenities.html": "2027-01-02",
  "drive.html": "2027-01-02",
  "environment.html": "2027-01-02",
  "environment_02.html": "2027-01-02",
  "managesystey.html": "2027-01-02",
  "media.html": "2027-01-02",
  "place.html": "2027-01-02",
  "regional.html": "2027-01-02",
  "tv.html": "2027-01-02",
  "tv2.html": "2027-01-02",
};

// 모든 쪽이 저장소 첫 커밋(2026-09-25)에 함께 들어왔다.
export const PAGE_FIRST_PUBLISHED = "2026-09-25";

export const OVERVIEW_QA: [string, string][] = [
  [
    "청라 SK V1의 건물 규모는 어떻게 되나요?",
    // R103 D9: 같은 페이지 기존 문장만 이어 붙임(소개 문단 첫 문장 + 기존 답 + 자료 기준일 줄). 근거 R103_PROVENANCE.csv
    "청라 SK V1은 인천 서해구 파랑로 451의 지식산업센터입니다. 지하 2층~지상 10층 철근콘크리트구조이며, 대지면적 16,159.1㎡, 연면적 126,011.73㎡입니다. 주차는 895대(전기차 22대 제외)로 안내되어 있습니다. 자료 기준일 2026-10-09 · 출처 분양 상담자료(2025-09)",
  ],
  [
    "청라 SK V1의 호실은 어떻게 구성되나요?",
    "공장(지식산업센터) 574실, 공장(부대창고) 26실, 지원시설(근린생활시설) 46실로 합계 646실입니다. 지상 8~9층은 업무형 오피스, 10층은 라이브오피스로 구성되며, 호실별 면적·잔여 여부·분양조건은 대표번호 1833-3872로 확인하시기 바랍니다.",
  ],
];

const ORG_REF = { "@id": "https://www.humanekorea.co.kr/#organization" };

// SKV1120 K1-V: uploadDate는 시간대 포함. duration은 public/media mvhd 실측(hero 34.09초→PT34S, promo 239.352초→PT3M59S). name·description은 그대로.
const PAGE_VIDEOS: Record<string, { slug: string; name: string; description: string; thumbnailUrl: string; contentUrl: string; uploadDate: string; duration: string }[]> = {
  "": [
    {
      slug: "hero",
      name: "다시 없을 SK V1",
      description: "혁신적인 직선형 드라이브인을 갖춘 청라에서 다시 없을 비즈니스 캠퍼스!",
      thumbnailUrl: `${SITE_ORIGIN}/media/hero-poster.webp`,
      contentUrl: `${SITE_ORIGIN}/media/hero.mp4`,
      uploadDate: "2026-09-25T00:00:00+09:00",
      duration: "PT34S",
    },
    {
      slug: "promo",
      name: "SK V1 성공의 기어를 올리다",
      description: "청라 SK V1 에서 비즈니스의 성공 가도에 오르십시오!",
      thumbnailUrl: `${SITE_ORIGIN}/skv1/assets/images/main/video-poster-new.webp`,
      contentUrl: `${SITE_ORIGIN}/media/promo.mp4`,
      uploadDate: "2026-09-25T00:00:00+09:00",
      duration: "PT3M59S",
    },
  ],
  "tv.html": [
    {
      slug: "promo",
      name: "청라 SK V1 홍보영상",
      description: "청라 SK V1 홍보영상입니다. 첫 화면에는 SK V1 간판이 보이는 건물 외관이 나옵니다.",
      thumbnailUrl: `${SITE_ORIGIN}/skv1/assets/images/sub/media_thum.webp`,
      contentUrl: `${SITE_ORIGIN}/media/promo.mp4`,
      uploadDate: "2026-09-25T00:00:00+09:00",
      duration: "PT3M59S",
    },
  ],
};

export function pageJsonLd(slug: string, title: string, description: string) {
  const og = OG_BY_SLUG[slug] ?? OG_COVER;
  const url = slug ? `${SITE_ORIGIN}/pages/${slug}` : `${SITE_ORIGIN}/`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: slug ? `${SITE_NAME} ${title}` : SITE_NAME,
      description,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      publisher: ORG_REF,
      datePublished: PAGE_FIRST_PUBLISHED,
      dateModified: PAGE_LASTMOD[slug],
      primaryImageOfPage: { "@type": "ImageObject", url: og.src, width: 1200, height: 630, caption: og.alt },
      // R103 D6: 모든 페이지가 같은 건물 노드를 가리킨다.
      about: { "@id": BUILDING_ID },
    },
  ];
  // R103 D13: 화면에 문답이 있는 페이지는 FAQPage 1개를 WebPage.mainEntity로 연결한다(orphan 0).
  const faqItems: [string, string][] = [
    ...(slug === "overview.html" ? OVERVIEW_QA : []),
    ...(PAGE_FAQ[slug] ?? []).map(({ q, a }) => [q, a] as [string, string]),
    ...(DIRECT_QA[slug] ?? []).map(({ q, a }) => [q, a] as [string, string]),
    ...(CAPACITY_QA[slug] ?? []).map(({ q, a }) => [q, a] as [string, string]),
    ...(slug === "location.html" ? LOCATION_FAQ.map(({ q, a }) => [q, a] as [string, string]) : []),
    ...(slug === "" ? HOME_QA.map(({ q, a }) => [q, a] as [string, string]) : []),
  ];
  if (faqItems.length) {
    (graph[0] as Record<string, unknown>).mainEntity = { "@id": `${url}#faq` };
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: faqItems.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (slug) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "HOME", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    });
    (graph[0] as Record<string, unknown>).breadcrumb = { "@id": `${url}#breadcrumb` };
  }
  const videos = PAGE_VIDEOS[slug] ?? [];
  if (videos.length) {
    const videoIds = videos.map((video) => ({ "@id": `${url}#video-${video.slug}` }));
    (graph[0] as Record<string, unknown>).video = videoIds.length === 1 ? videoIds[0] : videoIds;
    for (const video of videos) {
      graph.push({
        "@type": "VideoObject",
        "@id": `${url}#video-${video.slug}`,
        name: video.name,
        description: video.description,
        thumbnailUrl: video.thumbnailUrl,
        contentUrl: video.contentUrl,
        uploadDate: video.uploadDate,
        duration: video.duration,
        isPartOf: { "@id": `${url}#webpage` },
      });
    }
  }
  // R103 D13: 같은 @id의 FAQPage가 2개(overview: OVERVIEW_QA·PAGE_FAQ) 나가던 것을 위에서 1개로 합쳤다.
  // R103 D6: location 전용 Place(#place)는 사이트 공통 건물 노드(#building)로 바꿨다.
  return { "@context": "https://schema.org", "@graph": graph };
}
