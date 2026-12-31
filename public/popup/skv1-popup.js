/*!
 * 청라 SK V1 분양조건 팝업 v1 (2026-10-07)
 * 3개 사이트 공용: 청라지식산업센터.store / 청라지식산업센터.site / skv1.site
 * 설정은 아래 CONFIG 한 곳에서만 수정한다.
 *  - 문구·수치를 바꾸면 CONFIG.version 도 바꾼다("오늘 하루 보지 않기" 기록 초기화).
 *  - CONFIG.expires = "YYYY-MM-DD" 이면 그날이 지나면 자동 비노출. 즉시 내리기: enabled = false.
 *  - 상담은 대표번호 전화와 관심고객 등록 양식(public/lead/skv1-lead.js)을 쓴다.
 *  - 이 파일은 공개 파일이다. 공개 승인된 문구 외의 내부 조건·메모를 적지 않는다.
 */
(function () {
  "use strict";

  var CONFIG = {
    enabled: true,
    version: "2026-12-29-v4",
    expires: null, // 예: "2026-12-31"
    delayMs: 3000,
    phoneDisplay: "1833-3872",
    phoneTel: "18333872",
    eyebrow: "분양조건 안내",
    title: "청라 SK V1 지식산업센터",
    status: "현재 적용 중인 조건",
    items: [
      { label: "직접할인 평균", value: "23%", size: "xl", note: "최초 분양가 기준 · 할인율은 호실별 상이", noteShort: "최초 분양가 기준 · 할인율은 호실별 상이" },
      { label: "계약자 페이백", value: "15%", size: "l", note: "할인된 분양가 기준 · 잔금 완납 후 시행사 지급 · 약정서 체결 조건", noteShort: "할인된 분양가 기준 · 잔금 완납 후 지급 · 약정 조건" },
      { label: "인테리어 비용 지원 (최대)", value: "1,000만원", size: "l", note: "공장 실당 1,000만원 · 라이브오피스 700만원(VAT 별도) · 창고·근생 제외 · 잔금 완납 조건", noteShort: "공장 기준 · 라이브오피스 700만원 · 창고·근생 제외 · 잔금 완납 조건" },
      { label: "분양가 일부 대여", value: "운영 중", size: "s", note: "심사 및 담보 조건에 따라 적용 · 상세 조건은 상담 시 안내", noteShort: "심사·담보 조건에 따라 적용 · 상담 시 안내" }
    ],
    notice: "조건은 호실·계약 시점·심사 결과에 따라 달라질 수 있으며 사전 고지 없이 변경될 수 있습니다. 지식산업센터는 관계 법령에 따른 입주 업종·자격 요건이 있습니다.",
    desktopCaption: "통화가 어려우시면 관심고객 등록을 남겨 주세요",
    mobileCaption: "누르면 전화가 바로 연결됩니다",
    leadLabel: "관심고객 등록",
    photo: "skv1-building.jpg", // 이 스크립트와 같은 폴더 기준
    photoAlt: "청라 SK V1 지식산업센터 건물 실사",
    reopenChip: true,
    reopenLabel: "분양조건 보기"
  };

  // 임대 사전접수(2026-12-31). 문구·단계는 여기 한 곳에서만 바꾸고 디자인만 사이트별로 다르다.
  // enabled = false 로 두면 세 사이트에서 임대 팝업·띠·버튼이 한 번에 내려가고 예전처럼 분양조건만 뜬다.
  // 임대 호실·보증금·월세·시기는 확정 자료가 나오기 전에는 적지 않는다.
  var LEASE = {
    enabled: true,
    version: "2026-12-31-lease1",
    chip: "임대 사전접수",
    saleLink: "분양조건 보기",
    go: "임대 사전접수하기",
    notice: "임대 대상 호실·보증금·월 임대료·입주 시기는 확정 전입니다. 사전접수는 호실 배정이나 계약을 보장하지 않습니다. 입주 업종 제한이 있으며 관리기관 입주계약이 필요합니다.",
    skin: {
      skv1: { title: ["임대가 정해지면", "먼저 접수한 순서대로", "안내해 드립니다"], lead: "청라 SK V1에 빌려서 입주할 기업의 희망 조건을 미리 받습니다.", accent: "#d50613", bt: "임대 사전접수", bs: "접수 순서대로 먼저 안내", bc: "접수하기" },
      store: { title: ["빌리고 싶은 층을", "먼저 골라 두세요"], lead: "임대가 정해지면 접수한 순서와 희망 순위에 맞춰 먼저 안내합니다.", accent: "#102033", bt: "임대, 원하는 층 고르기", bs: "3순위까지 미리 접수", bc: "고르기", go: "이 순위로 사전접수하기" },
      site: { title: ["빌려서 입주하려면", "업종부터 확인하세요"], lead: "청라 SK V1은 산업단지 안에 있어 임차 기업도 입주계약이 필요합니다.", accent: "#122333", bt: "임차 입주 사전접수", bs: "업종부터 함께 확인", bc: "접수하기" }
    },
    uses: ["제조·공장", "사무실", "창고", "라이브오피스", "상가"],
    areas: ["10평대", "20평대", "30~50평", "50~100평", "100~300평", "300평 이상", "아직 정하지 않음"],
    // 층별 용도·층고: 입주자 모집공고(2023년 9월)
    floors: [["10층", "라이브오피스", "4.8m"], ["9층", "업무형", "5.6m"], ["8층", "업무형", "5.6m"], ["7층", "제조형", "5.6m"], ["6층", "제조형", "5.6m"], ["5층", "제조형", "5.6m"], ["4층", "제조형", "5.6m"], ["3층", "제조형", "5.6m"], ["2층", "제조형", "5.6m"], ["1층", "상가·제조형", "6.0m"], ["지하 1층", "제조형·상가", "호실별"], ["지하 2층", "창고", "5.8m"]],
    steps: [["업종 확인", "하시는 일이 입주 대상인지 관리기관 기준으로 함께 확인합니다."], ["희망 조건 접수", "평수와 층을 남기면 접수 시각이 기록됩니다."], ["접수 순서대로 안내", "임대가 정해지면 먼저 접수한 기업부터 연락드립니다."]]
  };

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__skv1Popup) return;
  window.__skv1Popup = { version: CONFIG.version };

  // 광고로 들어온 경로(utm)를 이번 방문 동안만 기억한다. 등록 양식이 읽는다.
  try {
    var q = new URLSearchParams(location.search), src = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { if (q.get(k)) src[k] = q.get(k).slice(0, 120); });
    if (Object.keys(src).length) sessionStorage.setItem("skv1utm", JSON.stringify(src));
  } catch (e) {}

  // 어느 사이트인지. 프리뷰 주소는 프로젝트 이름으로 가린다.
  var HOST = location.hostname.replace(/^www\./, "");
  var SITE = /^xn--oi2bo8o9lax7cl5fvuh0tfgyk\.store$|^cheongna-skv1-landing-/.test(HOST) ? "store" : /^xn--oi2bo8o9lax7cl5fvuh0tfgyk\.site$|^cheongna-jisan-site-/.test(HOST) ? "site" : "skv1";
  if (/^(localhost|127\.0\.0\.1)$/.test(HOST)) SITE = (/[?&]site=(skv1|store|site)/.exec(location.search) || [0, window.__skv1Site || "skv1"])[1];
  var ON_SITE = SITE === "site", SKIN = LEASE.skin[SITE];
  var LEAD_URL = ON_SITE ? "/contact#register" : "/register";
  // 등록 양식이 있는 화면에서는 팝업과 버튼을 띄우지 않는다.
  if (location.pathname.replace(/\/$/, "") === (ON_SITE ? "/contact" : "/register")) return;
  if (/^\/(rent|rent-register)\/?$/.test(location.pathname)) return;
  // 가격·대출·세제·혜택 화면은 살 고객이 보는 곳이라 분양조건을 먼저 띄운다.
  var SALE_FIRST = /\/(finance|loan|tax-benefits|benefit)(\.html)?\/?$/.test(location.pathname);

  var KEY_HIDE = "skv1popup:hideUntil:" + CONFIG.version + (LEASE.enabled ? ":" + LEASE.version : "");
  var KEY_CLOSED = "skv1popup:closed:" + CONFIG.version;

  var scriptEl = document.currentScript;
  var baseUrl = "";
  try {
    baseUrl = scriptEl && scriptEl.src ? scriptEl.src.replace(/[^\/]*(\?.*)?$/, "") : "";
  } catch (e) { baseUrl = ""; }

  function store(kind) {
    try { return kind === "local" ? window.localStorage : window.sessionStorage; } catch (e) { return null; }
  }
  function getItem(kind, key) { var s = store(kind); try { return s ? s.getItem(key) : null; } catch (e) { return null; } }
  function setItem(kind, key, val) { var s = store(kind); try { if (s) s.setItem(key, val); } catch (e) {} }

  function isExpired() {
    if (!CONFIG.expires) return false;
    var p = String(CONFIG.expires).split("-");
    if (p.length !== 3) return false;
    var end = new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59, 999);
    return Date.now() > end.getTime();
  }
  function hiddenToday() {
    var v = getItem("local", KEY_HIDE);
    return v ? Date.now() < +v : false;
  }
  function endOfToday() {
    var d = new Date();
    d.setHours(23, 59, 59, 999);
    return d.getTime();
  }
  function isMobile() {
    try { return window.matchMedia("(max-width: 767px)").matches; } catch (e) { return window.innerWidth < 768; }
  }
  function track(action) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", "skv1_popup", {
          popup_action: action,
          popup_version: CONFIG.version,
          popup_view: view,
          popup_device: isMobile() ? "mobile" : "desktop"
        });
      }
    } catch (e) {}
  }

  if (!CONFIG.enabled || isExpired() || hiddenToday()) return;

  // ---------- DOM helpers ----------
  var SVG_NS = "http://www.w3.org/2000/svg";
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
      if (k === "text") el.textContent = attrs[k];
      else if (k === "className") el.className = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    if (children) for (var i = 0; i < children.length; i++) if (children[i]) el.appendChild(children[i]);
    return el;
  }
  function icon(paths, size, stroke) {
    var s = document.createElementNS(SVG_NS, "svg");
    s.setAttribute("width", size); s.setAttribute("height", size);
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "none");
    s.setAttribute("stroke", stroke); s.setAttribute("stroke-width", "2");
    s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    s.setAttribute("aria-hidden", "true");
    for (var i = 0; i < paths.length; i++) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", paths[i]); s.appendChild(p);
    }
    return s;
  }
  var PHONE = ["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"];
  var CLOSE = ["M6 6l12 12", "M18 6L6 18"];

  var CSS = [
    ":host{all:initial}",
    "*{box-sizing:border-box}",
    ".root{color:#122333;-webkit-font-smoothing:antialiased;line-height:1.4}",
    ".ov{position:fixed;inset:0;z-index:2147483000;background:rgba(10,18,28,.56);display:flex;align-items:center;justify-content:center;padding:16px;animation:fade .2s ease-out}",
    ".card{position:relative;width:460px;max-width:100%;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:14px;box-shadow:0 24px 60px rgba(10,18,28,.35);animation:rise .22s ease-out}",
    ".card:focus{outline:none}",
    ".photo{display:block;width:100%;height:140px;object-fit:cover;object-position:50% 45%;background:#E6E9EC}",
    ".x{position:absolute;top:12px;right:12px;width:44px;height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
    ".x:focus-visible,.btn:focus-visible,.btn2:focus-visible,.foot button:focus-visible,.chip:focus-visible{outline:3px solid #9A724E;outline-offset:2px}",
    ".body{padding:24px 28px 20px;display:flex;flex-direction:column;gap:18px}",
    ".head{display:flex;flex-direction:column;gap:6px}",
    ".eb{font-size:13px;font-weight:600;letter-spacing:.04em;color:#7A5A3C}",
    ".tt{margin:0;font-size:24px;line-height:1.3;font-weight:700;color:#122333}",
    ".st{font-size:13px;color:#4A5560}",
    ".rows{display:flex;flex-direction:column;border-top:1px solid #E1E5E8}",
    ".row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:1px solid #E1E5E8}",
    ".lb{display:flex;flex-direction:column;gap:4px;min-width:0}",
    ".ln{font-size:15px;font-weight:700}",
    ".nt{font-size:12.5px;line-height:1.5;color:#4A5560}",
    ".v{font-weight:700;color:#122333;white-space:nowrap;line-height:1;letter-spacing:-.02em}",
    ".v.xl{font-size:40px}.v.l{font-size:26px}.v.s{font-size:17px;font-weight:600;letter-spacing:0}",
    ".ntc{margin:0;font-size:12px;line-height:1.6;color:#4A5560}",
    ".cta{display:flex;flex-direction:column;gap:8px}",
    ".btn{height:56px;border-radius:10px;background:#122333;color:#fff;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:10px;font-size:17px;font-weight:700;font-family:inherit}",
    ".btn:hover{background:#0B1724}",
    ".btn2{height:48px;border-radius:10px;border:1px solid #122333;color:#122333;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700}",
    ".btn2:hover{background:#F6F4F1}",
    ".cap{text-align:center;font-size:13px;color:#4A5560}",
    ".foot{display:flex;justify-content:space-between;align-items:center;padding:0 16px;height:48px;background:#F6F4F1;border-top:1px solid #E8E4DE}",
    ".foot button{height:44px;padding:0 12px;border:0;background:transparent;font-size:13px;color:#4A5560;cursor:pointer;font-family:inherit}",
    ".foot .cl{font-weight:600;color:#122333}",
    /* mobile bottom sheet */
    ".ov.m{align-items:flex-end;padding:0}",
    ".m .card{width:100%;max-width:520px;max-height:min(560px,85vh);border-radius:18px 18px 0 0;animation:up .24s ease-out;padding-bottom:env(safe-area-inset-bottom)}",
    ".grab{display:flex;justify-content:center;padding-top:10px}.grab i{width:40px;height:4px;border-radius:2px;background:#C9CFD5}",
    ".m .x{top:8px;right:8px;background:transparent}",
    ".m .body{padding:10px 20px 8px;gap:12px}",
    ".m .eb{font-size:12px}.m .tt{font-size:20px}.m .st{font-size:12px}",
    ".m .row{padding:11px 0;gap:12px}.m .ln{font-size:14px}.m .nt{font-size:12px;line-height:1.45}",
    ".m .v.xl{font-size:32px}.m .v.l{font-size:22px}.m .v.s{font-size:15px}",
    ".m .btn{height:52px;font-size:16px}.m .cta{display:grid;grid-template-columns:1fr auto}.m .cta .cap{grid-column:1/-1}.m .btn{font-size:15px;gap:7px}.m .btn2{height:52px;font-size:14px;padding:0 12px}.m .cap{font-size:12px}",
    ".m .foot{background:#fff;border-top:0;padding:0 10px;height:44px}",
    /* 임대 사전접수: 공통 */
    ".lz{--ac:#122333;--bg:#fff;--fg:#122333;--mu:#4A5560;--ln:#DDE2E6;background:var(--bg);color:var(--fg);border-radius:0;word-break:keep-all}.lz button,.lz input,.lz select{font-family:inherit;color:inherit}",
    ".lz h2{margin:0;font-size:34px;line-height:1.32;font-weight:800;letter-spacing:-.03em}.lz h2 span{display:block}.lz .l{margin:12px 0 0;font-size:16px;line-height:1.65;color:var(--mu)}",
    ".lz .x{background:transparent;color:var(--fg);z-index:3}.lz .n{margin:14px 0;font-size:13px;line-height:1.6;color:var(--mu)}",
    ".lz .go{width:100%;height:56px;margin:20px 0 0;border:0;background:var(--ac);color:#fff;font-size:17px;font-weight:700;cursor:pointer}",
    ".lz .ft{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:50px;border-top:1px solid var(--ln);margin-top:auto}.lz .ft button,.lz .ft a{min-height:44px;display:inline-flex;align-items:center;padding:0;border:0;background:none;font-size:14px;color:var(--mu);cursor:pointer;text-decoration:none}.lz .ft a{font-weight:700;color:var(--fg)}.lz .ft .sw{font-weight:700;color:var(--fg);text-decoration:underline;text-underline-offset:3px}",
    ".lz button:focus-visible,.lz a:focus-visible,.lz input:focus-visible,.lz select:focus-visible{outline:3px solid var(--ac);outline-offset:2px}",
    ".lz .q{margin:22px 0 10px;font-size:15px;font-weight:700}",
    ".lz.f2{width:600px;padding:34px 34px 0;display:flex;flex-direction:column}.lz.f2 h2{font-size:26px;margin-bottom:18px;padding-right:40px}.lz .bk{align-self:flex-start;min-height:44px;margin:-10px 0 0;padding:0;border:0;background:none;font-size:14px;color:var(--mu);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.lz.f2 .ft{margin-top:16px}",
    /* skv1.site */
    ".z-skv1{--ac:#d50613;--fg:#111;--mu:#333;--ln:#e5e5e5}.card.z-skv1.f1{width:940px}.z-skv1.f1{display:grid;grid-template-columns:42% 1fr;min-height:560px}.z-skv1 .im{width:100%;height:100%;object-fit:cover;object-position:62% 50%;min-height:0;position:absolute;inset:0}.z-skv1 .iw{position:relative;background:#E6E9EC}.z-skv1.f1 .r{padding:44px 40px 0;display:flex;flex-direction:column}.z-skv1.f1 h2{font-size:36px}",
    ".ch{display:flex;flex-wrap:wrap;gap:8px}.ch button{height:44px;padding:0 15px;border:1px solid #8a8a8a;background:#fff;font-size:15px;cursor:pointer}.lz .ch [aria-pressed=true]{background:#111;color:#fff;border-color:#111}",
    /* 청라지식산업센터.store */
    ".z-store{--ac:#102033;--bg:#F4F0E6;--fg:#102033;--mu:#5B564C;--ln:#D8CEBA}.card.z-store.f1{width:980px}.z-store.f1{display:grid;grid-template-columns:1fr 430px}.z-store .fl{padding:28px 0 26px 34px}.z-store .cap{margin:0 0 10px;font-size:14px;text-align:left;color:var(--mu)}",
    ".fr{display:grid;grid-template-columns:66px 1fr auto 34px;align-items:center;width:100%;height:43px;padding:0 8px 0 12px;border:0;border-bottom:1px solid #D8CEBA;background:#fff;font-size:15px;text-align:left;cursor:pointer}.fr b{font-size:16px}.fr small{font-size:13px;color:#5B564C}.fr i{justify-self:end;width:26px;height:26px;border-radius:50%;font-style:normal;font-size:14px;font-weight:800;line-height:26px;text-align:center}.fr:hover{background:#FBF8F1}.fr[aria-pressed=true]{background:#B8532F;color:#fff}.fr[aria-pressed=true] small{color:#fff}.fr[aria-pressed=true] i{background:#fff;color:#A3441F}.gr{height:6px;background:#141413}",
    ".z-store.f1 .r{padding:44px 34px 0;display:flex;flex-direction:column}.z-store ol{list-style:none;margin:20px 0 0;padding:0;border-top:1px solid #102033}.z-store li{display:flex;align-items:center;gap:14px;height:46px;border-bottom:1px solid #D8CEBA;font-size:16px;font-weight:600}.z-store li span{width:46px;font-weight:700;color:#A3441F}.z-store li.no{font-weight:400;color:var(--mu)}",
    /* 청라지식산업센터.site */
    ".z-site{--ac:#122333;--mu:#43505c;border-radius:14px}.card.z-site.f1{width:860px}.z-site.f1{padding:42px 46px 0;display:flex;flex-direction:column}",
    ".stp{display:grid;grid-template-columns:repeat(3,1fr);margin:30px 0 24px;padding:0;list-style:none}.stp li{position:relative;padding:22px 22px 0 0;border-top:3px solid #c5ced5}.stp li:before{content:'';position:absolute;top:-10px;left:0;width:17px;height:17px;border-radius:50%;background:#fff;border:3px solid #c5ced5;box-sizing:border-box}.stp .on{border-color:#16803C}.stp .on:before{background:#16803C;border-color:#16803C}.stp b{display:block;font-size:17px}.stp span{display:block;margin-top:4px;font-size:14px;line-height:1.55;color:#43505c}",
    ".row3{display:grid;grid-template-columns:1fr 190px 200px;gap:10px;align-items:end}.row3 label{display:block;margin-bottom:6px;font-size:14px;font-weight:700}.row3 input,.row3 select{width:100%;height:54px;padding:0 12px;border:1px solid #7f8b95;border-radius:8px;background:#fff;font-size:16px}.z-site .go{height:54px;margin:0;border-radius:8px}",
    "@media (max-width:1000px){.card.z-store.f1{width:600px}.z-store.f1{display:block}.z-store .fl{padding:28px 34px 0}.z-store.f1 .r{padding:20px 34px 0}.z-store ol{display:none}}",
    /* 휴대폰 */
    ".m .card.lz{width:100%;max-width:560px;max-height:92vh;max-height:92dvh;border-radius:0;padding-bottom:env(safe-area-inset-bottom)}.m .card.z-site{border-radius:18px 18px 0 0}.m .lz h2{font-size:25px;padding-right:44px}.m .lz .l{margin-top:8px;font-size:15px}.m .lz .n{margin:10px 0;font-size:12.5px;line-height:1.55}.m .lz .go{height:52px;margin-top:14px}.m .lz .q{margin:14px 0 8px}",
    ".m .z-skv1.f1{display:block;min-height:0}.m .z-skv1 .iw{height:130px}.m .z-skv1.f1 .r{padding:20px 20px 0}.m .z-skv1.f1 .x{background:rgba(255,255,255,.92)}.m .z-skv1.f1 h2{font-size:26px;padding-right:0}",
    ".m .z-store.f1{display:flex;flex-direction:column}.m .z-store .hd{padding:20px 18px 10px}.m .z-store .fl{padding:0 18px}.m .z-store .cap{margin:0 0 6px}.m .z-store.f1 .r{padding:0 18px}.m .fr{height:44px}",
    ".m .z-site.f1{padding:24px 20px 0}.m .stp{display:block;margin:16px 0 4px}.m .stp li{border-top:0;border-left:3px solid #c5ced5;padding:0 0 12px 20px;margin-left:8px}.m .stp li:before{left:-10px;top:3px}.m .stp .on{border-color:#16803C}.m .stp span{margin-top:0}.m .row3{grid-template-columns:1fr}.m .row3 input,.m .row3 select{height:48px}",
    ".m .lz.f2{padding:22px 18px 0}.m .lz.f2 h2{font-size:22px;margin-bottom:12px}",
    ".bn{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147482999;display:flex;align-items:center;gap:8px;padding:14px 4px 14px 16px;background:#d50613;color:#fff;box-shadow:0 12px 32px rgba(10,18,28,.4);animation:rise .24s ease-out}",
    ".bn .tx{flex:1;min-width:0;word-break:keep-all}.bn b{display:block;font-size:17px;line-height:1.35}.bn .tx span{display:block;margin-top:2px;font-size:14px}.bn button{border:0;cursor:pointer;font-family:inherit}.bn .go{flex:none;height:46px;padding:0 15px;background:#fff;color:#d50613;font-size:15px;font-weight:700}.bn .bx{flex:none;width:44px;height:44px;padding:0;background:transparent;color:inherit;display:flex;align-items:center;justify-content:center}",
    ".bn.b-store{background:#F4F0E6;color:#102033;border:1px solid #102033}.b-store .go{background:#A3441F;color:#fff}.bn.b-site{background:#122333;border-radius:12px}.b-site .go{border-radius:8px;color:#122333}",
    ".bn button:focus-visible{outline:3px solid currentColor;outline-offset:-3px}",
    ".chips{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:2147482999;display:flex;gap:8px}.chips .chip{position:static;padding:0 16px}.c-skv1 .rt{background:#d50613}.c-store .chip{border-radius:0}.c-store .rt{background:#A3441F}.c-site .rt{background:#fff;color:#122333;border:1px solid #122333}",
    ".chip{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:2147482999;height:48px;padding:0 20px;border:0;border-radius:24px;background:#122333;color:#fff;font-size:14px;font-weight:700;font-family:inherit;box-shadow:0 10px 28px rgba(10,18,28,.3);cursor:pointer}",
    "@keyframes fade{from{opacity:0}to{opacity:1}}",
    "@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",
    "@keyframes up{from{transform:translateY(100%)}to{transform:none}}",
    "@media (prefers-reduced-motion:reduce){.ov,.card,.m .card,.bn{animation:none}}"
  ].join("\n");

  var host, shadow, overlay, chip, banner, lastFocus, prevOverflow;
  var view = LEASE.enabled && !SALE_FIRST ? "lease" : "sale";
  var pick = { floors: [], use: "", area: "", biz: "" };

  function ensureHost() {
    if (host && document.body.contains(host)) return;
    host = document.createElement("div");
    host.id = "skv1-popup-host";
    host.setAttribute("data-version", CONFIG.version);
    document.body.appendChild(host);
    shadow = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var st = document.createElement("style");
    st.textContent = CSS;
    shadow.appendChild(st);
    var root = h("div", { className: "root" });
    // :host{all:initial} 이 글꼴까지 초기화하므로, 사이트 본문 글꼴을 그대로 이어받는다.
    var siteFont = "";
    try { siteFont = window.getComputedStyle(document.body).fontFamily || ""; } catch (e) {}
    root.style.fontFamily = (siteFont ? siteFont + ", " : "") + "'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', system-ui, sans-serif";
    shadow.appendChild(root);
    host.__root = root;
  }

  function buildCard(mobile) {
    var title = h("h2", { className: "tt", id: "skv1-pp-title", text: CONFIG.title });
    var rows = h("div", { className: "rows" });
    for (var i = 0; i < CONFIG.items.length; i++) {
      var it = CONFIG.items[i];
      rows.appendChild(h("div", { className: "row" }, [
        h("div", { className: "lb" }, [
          h("span", { className: "ln", text: it.label }),
          h("span", { className: "nt", text: mobile ? (it.noteShort || it.note) : it.note })
        ]),
        h("span", { className: "v " + (it.size || "l"), text: it.value })
      ]));
    }
    var call = h("a", {
      className: "btn",
      href: "tel:" + CONFIG.phoneTel,
      "aria-label": (mobile ? "상담신청 전화 연결 " : "전화 상담 ") + CONFIG.phoneDisplay
    }, [icon(PHONE, mobile ? 18 : 20, "#FFFFFF"), h("span", { text: (mobile ? "상담신청 · " : "전화 상담 ") + CONFIG.phoneDisplay })]);
    call.addEventListener("click", function () { track("call"); });

    var lead = h("a", { className: "btn2", href: LEAD_URL, text: CONFIG.leadLabel });
    lead.addEventListener("click", function () { track("lead"); });

    var xBtn = h("button", { className: "x", type: "button", "aria-label": "닫기" }, [icon(CLOSE, 18, "#122333")]);
    xBtn.addEventListener("click", function () { close("close"); });

    var today = h("button", { type: "button", text: "오늘 하루 보지 않기" });
    today.addEventListener("click", function () { setItem("local", KEY_HIDE, String(endOfToday())); close("hide_today"); });
    var cl = h("button", { type: "button", className: "cl", text: "닫기" });
    cl.addEventListener("click", function () { close("close"); });

    var photo = null;
    if (!mobile && CONFIG.photo && baseUrl) {
      photo = h("img", { className: "photo", src: baseUrl + CONFIG.photo, alt: CONFIG.photoAlt, width: "460", height: "140", decoding: "async" });
      photo.addEventListener("error", function () { if (photo.parentNode) photo.parentNode.removeChild(photo); });
    }

    var card = h("div", { className: "card", role: "dialog", "aria-modal": "true", "aria-labelledby": "skv1-pp-title", tabindex: "-1" }, [
      mobile ? h("div", { className: "grab" }, [h("i")]) : null,
      photo,
      xBtn,
      h("div", { className: "body" }, [
        h("div", { className: "head" }, [
          h("span", { className: "eb", text: CONFIG.eyebrow }),
          title,
          h("span", { className: "st", text: CONFIG.status })
        ]),
        rows,
        h("p", { className: "ntc", text: CONFIG.notice }),
        h("div", { className: "cta" }, [call, lead, h("span", { className: "cap", text: mobile ? CONFIG.mobileCaption : CONFIG.desktopCaption })])
      ]),
      h("div", { className: "foot" }, [today, LEASE.enabled ? switcher("lease", LEASE.chip) : null, cl])
    ]);
    return card;
  }

  // 임대와 분양조건 화면을 서로 바꾼다.
  function switcher(to, label) {
    var b = h("button", { type: "button", className: "sw", text: label });
    b.addEventListener("click", function () { open("switch", to); });
    return b;
  }

  // 1단계는 사이트마다 다른 질문, 2단계는 세 사이트가 같은 접수 양식(public/lead/skv1-lease.js)이다.
  function mountForm(el, onView) {
    var opt = { compact: true, accent: SKIN.accent, pick: pick, onView: onView };
    if (window.Skv1Lease) { window.Skv1Lease.mount(el, opt); return; }
    var s = document.createElement("script");
    s.src = baseUrl.replace(/popup\/$/, "lead/") + "skv1-lease.js";
    s.onload = function () { if (window.Skv1Lease) window.Skv1Lease.mount(el, opt); };
    s.onerror = function () { el.textContent = "양식을 불러오지 못했습니다. " + CONFIG.phoneDisplay + "로 전화해 주세요."; };
    document.head.appendChild(s);
  }
  function btn(cls, label, fn) {
    var b = h("button", { type: "button", className: cls || "", text: label });
    b.addEventListener("click", fn);
    return b;
  }
  function leaseCard(cls, kids) {
    var x = h("button", { className: "x", type: "button", "aria-label": "닫기" }, [icon(CLOSE, 20, "currentColor")]);
    x.addEventListener("click", function () { close("close"); });
    return h("div", { className: "card lz z-" + SITE + " " + cls, role: "dialog", "aria-modal": "true", "aria-labelledby": "skv1-pp-title", tabindex: "-1" }, [x].concat(kids));
  }
  function leaseFoot() {
    var tel = h("a", { href: "tel:" + CONFIG.phoneTel, text: CONFIG.phoneDisplay, "aria-label": "전화 문의 " + CONFIG.phoneDisplay });
    tel.addEventListener("click", function () { track("call"); });
    return h("div", { className: "ft" }, [btn("", "오늘 하루 보지 않기", function () { setItem("local", KEY_HIDE, String(endOfToday())); close("hide_today"); }), switcher("sale", LEASE.saleLink), tel]);
  }
  function heading() { return h("h2", { id: "skv1-pp-title" }, SKIN.title.map(function (t) { return h("span", { text: t + " " }); })); }
  function buildLease(mobile) {
    var lead = h("p", { className: "l", text: SKIN.lead }), note = h("p", { className: "n", text: LEASE.notice });
    var go = btn("go", SKIN.go || LEASE.go, function () { open("switch", "form"); });
    if (SITE === "store") {
      var ol = h("ol"), rows = [];
      var draw = function () {
        ol.textContent = "";
        for (var i = 0; i < 3; i++) {
          var f = LEASE.floors.filter(function (x) { return x[0] === pick.floors[i]; })[0];
          var li = h("li", { className: f ? "" : "no" }, [h("span", { text: (i + 1) + "순위" })]);
          li.appendChild(document.createTextNode(f ? f[0] + " " + f[1] : "층을 눌러 주세요"));
          ol.appendChild(li);
        }
        rows.forEach(function (r) {
          var n = pick.floors.indexOf(r.floor);
          r.el.setAttribute("aria-pressed", n > -1 ? "true" : "false");
          r.mark.textContent = n > -1 ? String(n + 1) : "";
        });
      };
      var list = h("div", { className: "fl" }, [h("p", { className: "cap", text: "원하는 층을 순서대로 3곳까지 눌러 주세요" })]);
      LEASE.floors.forEach(function (f) {
        if (f[0] === "지하 1층") list.appendChild(h("div", { className: "gr" }));
        var mark = h("i"), b = h("button", { type: "button", className: "fr", "aria-pressed": "false" }, [h("b", { text: f[0] }), h("span", { text: f[1] }), h("small", { text: "층고 " + f[2] }), mark]);
        b.addEventListener("click", function () {
          var n = pick.floors.indexOf(f[0]);
          if (n > -1) pick.floors.splice(n, 1); else if (pick.floors.length < 3) pick.floors.push(f[0]); else pick.floors[2] = f[0];
          draw();
        });
        rows.push({ floor: f[0], el: b, mark: mark });
        list.appendChild(b);
      });
      draw();
      return mobile ? leaseCard("f1", [h("div", { className: "hd" }, [heading()]), list, h("div", { className: "r" }, [go, note, leaseFoot()])])
        : leaseCard("f1", [list, h("div", { className: "r" }, [heading(), lead, ol, go, note, leaseFoot()])]);
    }
    if (SITE === "site") {
      var biz = h("input", { id: "lz-biz", type: "text", maxlength: "80", placeholder: "예: 전자부품 조립" }), area = h("select", { id: "lz-area" }, [h("option", { value: "", text: "골라 주세요" })].concat(LEASE.areas.map(function (a) { return h("option", { value: a, text: a }); })));
      biz.value = pick.biz; area.value = pick.area;
      biz.addEventListener("input", function () { pick.biz = biz.value; });
      area.addEventListener("change", function () { pick.area = area.value; });
      return leaseCard("f1", [heading(), lead, h("ol", { className: "stp" }, LEASE.steps.map(function (s, i) { return h("li", { className: i ? "" : "on" }, [h("b", { text: s[0] }), h("span", { text: s[1] })]); })),
        h("div", { className: "row3" }, [h("div", null, [h("label", { "for": "lz-biz", text: "하시는 일" }), biz]), h("div", null, [h("label", { "for": "lz-area", text: "필요한 평수" }), area]), go]), note, leaseFoot()]);
    }
    var img = baseUrl ? h("img", { className: "im", src: baseUrl + CONFIG.photo, alt: CONFIG.photoAlt, decoding: "async" }) : null;
    var chips = h("div", { className: "ch" }, LEASE.uses.map(function (u) {
      var b = h("button", { type: "button", text: u, "aria-pressed": pick.use === u ? "true" : "false" });
      b.addEventListener("click", function () {
        pick.use = u;
        Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      });
      return b;
    }));
    return leaseCard("f1", [h("div", { className: "iw" }, [img]), h("div", { className: "r" }, [heading(), lead, h("div", { className: "q", text: "어떤 공간을 찾으세요?" }), chips, go, note, leaseFoot()])]);
  }
  function buildForm() {
    var slot = h("div", { text: "접수 양식을 불러오고 있습니다." });
    var back = btn("bk", "이전으로", function () { open("switch", "lease"); }), title = h("h2", { id: "skv1-pp-title", text: "연락받으실 곳을 남겨 주세요" });
    var card = leaseCard("f2", [back, title, slot, leaseFoot()]);
    // 화면에 붙은 뒤에 넣어야 양식 스타일이 팝업 안에 들어간다. 접수가 끝나면 양식 제목은 숨긴다.
    window.setTimeout(function () { mountForm(slot, function (v) { back.style.display = title.style.display = v === "done" ? "none" : ""; card.scrollTop = 0; }); }, 0);
    return card;
  }

  // 휴대폰: 화면을 덮지 않는 하단 배너만 먼저 띄운다(검색으로 들어온 화면을 가리지 않게). 누르면 큰 화면이 열린다.
  function showBanner() {
    if (banner) return;
    ensureHost();
    var go = h("button", { type: "button", className: "go", text: SKIN.bc });
    go.addEventListener("click", function () { open("banner", "lease"); });
    var x = h("button", { type: "button", className: "bx", "aria-label": "배너 닫기" }, [icon(CLOSE, 18, "currentColor")]);
    x.addEventListener("click", function () { setItem("session", KEY_CLOSED, "1"); removeBanner(); track("banner_close"); showChip(); });
    banner = h("div", { className: "bn b-" + SITE, role: "region", "aria-label": LEASE.chip }, [
      h("div", { className: "tx" }, [h("b", { text: SKIN.bt }), h("span", { text: SKIN.bs })]), go, x]);
    if (ON_SITE) banner.style.bottom = "calc(66px + env(safe-area-inset-bottom))";
    host.__root.appendChild(banner);
    track("banner_view");
  }
  function removeBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function focusables() {
    return overlay ? Array.prototype.filter.call(overlay.querySelectorAll("a[href],button,select,summary,input:not([tabindex='-1'])"), function (e) { return e.getClientRects().length; }) : [];
  }
  function onKey(e) {
    if (!overlay) return;
    if (e.key === "Escape") { e.preventDefault(); close("close"); return; }
    if (e.key === "Tab") {
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      var active = shadow.activeElement || document.activeElement;
      if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }
  }

  function open(reason, to) {
    ensureHost();
    if (overlay && reason !== "switch") return;
    if (overlay) close("switch");
    if (to) view = to;
    removeChip();
    removeBanner();
    var mobile = isMobile();
    overlay = h("div", { className: "ov" + (mobile ? " m" : "") }, [view === "lease" ? buildLease(mobile) : view === "form" ? buildForm() : buildCard(mobile)]);
    overlay.addEventListener("click", function (e) { if (e.target === overlay && view === "sale") close("close"); }); // 임대 화면은 입력 중에 실수로 닫히지 않게 한다.
    host.__root.appendChild(overlay);
    lastFocus = document.activeElement;
    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKey, true);
    var cardEl = overlay.querySelector(".card");
    try { cardEl && cardEl.focus({ preventScroll: true }); } catch (e) { cardEl && cardEl.focus(); }
    track(reason);
  }

  function close(action) {
    if (!overlay) return;
    overlay.parentNode && overlay.parentNode.removeChild(overlay);
    overlay = null;
    document.documentElement.style.overflow = prevOverflow || "";
    document.removeEventListener("keydown", onKey, true);
    setItem("session", KEY_CLOSED, "1");
    track(action);
    if (action !== "hide_today") showChip();
    try { lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }

  function showChip() {
    if (!CONFIG.reopenChip || chip) return;
    ensureHost();
    if (LEASE.enabled) {
      var c1 = h("button", { className: "chip rt", type: "button", text: LEASE.chip }), c2 = h("button", { className: "chip", type: "button", text: CONFIG.reopenLabel });
      c1.addEventListener("click", function () { open("reopen", "lease"); });
      c2.addEventListener("click", function () { open("reopen", "sale"); });
      chip = h("div", { className: "chips c-" + SITE }, [c1, c2]);
      if (isMobile() && ON_SITE) chip.style.bottom = "calc(72px + env(safe-area-inset-bottom))";
      host.__root.appendChild(chip);
      return;
    }
    chip = h("button", { className: "chip", type: "button", text: CONFIG.reopenLabel });
    // SKV-1223-SEO: 청라지식산업센터.site 휴대폰 하단 고정 버튼(전화·상담)을 칩이 가리지 않게 올린다.
    if (isMobile() && ON_SITE) chip.style.bottom = "calc(72px + env(safe-area-inset-bottom))";
    chip.addEventListener("click", function () { open("reopen"); });
    host.__root.appendChild(chip);
  }
  function removeChip() {
    if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
    chip = null;
  }

  function start() {
    // v14.0 §3 (2026-10-12): 휴대폰(767px 이하)에서는 자동으로 열지 않는다. 칩만 보이고, 칩을 누르면 기존 팝업을 연다.
    // 타이머·스크롤·터치 리스너를 걸지 않는다. 데스크톱 동작·문구·수치·CONFIG.version은 그대로다.
    if (isMobile() && LEASE.enabled && !SALE_FIRST && !getItem("session", KEY_CLOSED)) { window.setTimeout(showBanner, 1500); return; }
    if (LEASE.enabled && getItem("session", KEY_CLOSED)) { showChip(); return; } // 닫은 뒤에는 같은 방문 동안 칩만 보인다.
    if (isMobile()) { if (!hiddenToday() && !isExpired()) showChip(); return; }
    var opened = false;
    function showLater() {
      if (opened || hiddenToday() || isExpired()) return;
      opened = true;
      open("view");
    }
    function onInput() {
      window.removeEventListener("scroll", onInput);
      window.removeEventListener("touchstart", onInput);
      showLater();
    }
    window.addEventListener("scroll", onInput, { passive: true });
    window.addEventListener("touchstart", onInput, { passive: true });
    window.setTimeout(showLater, 6000);
  }

  window.__skv1Popup.open = function (to) { open("reopen", to || "sale"); };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
