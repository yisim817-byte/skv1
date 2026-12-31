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

  // 임대 사전고객 안내(2026-12-31). 먼저 크게 뜨고, 분양조건은 안에서 버튼으로 연다. enabled = false 면 예전처럼 분양조건만 뜬다.
  // 임대 호실·보증금·월세·시기는 확정 자료가 나오기 전에는 적지 않는다.
  var RENT = {
    enabled: true,
    version: "2026-12-31-rent1",
    eyebrow: "임대 사전고객 등록",
    title: ["청라 SK V1 임대,", "원하는 평수와 층을", "먼저 알려 주세요"],
    lead: "사무실·공장·창고로 쓸 공간을 찾는 기업의 희망 조건을 미리 받습니다.",
    facts: [
      { k: "층고", v: "5.6m", n: "지상 2~9층" },
      { k: "설계하중", v: "12kN/㎡", n: "지상 2~7층 공장" },
      { k: "주차", v: "895대", n: "전기차 22대 제외" }
    ],
    notice: "임대 대상 호실, 보증금, 월 임대료, 입주 시기는 아직 정해지지 않았습니다. 정해지면 등록하신 번호로 안내합니다. 산업단지 안 지식산업센터라 입주 업종 제한이 있고 관리기관 입주계약이 필요합니다. 층고·하중은 2023년 9월 입주자 모집공고 기준입니다.",
    chip: "임대 사전등록",
    saleLink: "분양조건 보기",
    bannerTitle: "임대 사전고객 등록",
    bannerText: "원하는 평수·층을 남겨 주세요",
    bannerCta: "등록하기"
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

  // 등록 양식이 있는 화면에서는 팝업과 칩을 띄우지 않는다.
  var ON_SITE = /\.site$/.test(location.hostname) && location.hostname.indexOf("xn--") !== -1;
  var LEAD_URL = ON_SITE ? "/contact#register" : "/register";
  if (location.pathname.replace(/\/$/, "") === (ON_SITE ? "/contact" : "/register")) return;
  if (/^\/(rent|rent-register)\/?$/.test(location.pathname)) return;

  var KEY_HIDE = "skv1popup:hideUntil:" + CONFIG.version + (RENT.enabled ? ":" + RENT.version : "");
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
    /* 임대 사전고객 */
    ".card.r{width:980px;max-height:calc(100vh - 32px)}",
    ".r .two{display:grid;grid-template-columns:1fr 1fr}",
    ".pr{background:#122333;color:#fff;padding:0 0 28px;display:flex;flex-direction:column}",
    ".pr img{display:block;width:100%;height:190px;object-fit:cover;object-position:50% 45%}",
    ".pr .in{padding:28px 36px 0;display:flex;flex-direction:column;gap:16px}",
    ".pr .eb{color:#F2C79A;font-size:15px}.pr .big{margin:0;font-size:36px;line-height:1.28;font-weight:800;letter-spacing:-.02em;word-break:keep-all}.pr .big span{display:block}",
    ".pr .ld{margin:0;font-size:16px;line-height:1.6;color:#DCE3EA;word-break:keep-all}",
    ".facts{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:12px;margin:0;padding:16px 0 0;border-top:1px solid rgba(255,255,255,.25)}",
    ".facts dt{font-size:13px;color:#DCE3EA}.facts dd{margin:2px 0 0;font-size:23px;font-weight:800;white-space:nowrap}.facts dd small{display:block;font-size:12px;font-weight:400;color:#DCE3EA}",
    ".fm{padding:32px 32px 20px;display:flex;flex-direction:column;gap:14px}.fm h3{margin:0;padding-right:44px;font-size:22px;line-height:1.35}",
    ".fm .ntc{word-break:keep-all}.fm .tel{font-size:15px;color:#122333;font-weight:700;text-underline-offset:3px}.fm .tel:focus-visible{outline:3px solid #9A724E;outline-offset:2px}",
    ".r .foot button{font-size:14px}.foot .sw{font-weight:700;color:#7A5A3C;text-decoration:underline;text-underline-offset:3px}",
    "@media (max-width:900px){.card.r{width:560px}.r .two{grid-template-columns:1fr}.pr img{display:none}}",
    ".m .card.r{width:100%;max-width:560px;max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;overflow:hidden}",
    ".m .r .two{overflow:auto;-webkit-overflow-scrolling:touch}.m .r .foot{flex:none;border-top:1px solid #E8E4DE;height:52px}",
    ".m .pr{padding:0 0 18px}.m .pr .in{padding:22px 20px 0;gap:10px}.m .pr .big{font-size:26px;padding-right:40px}.m .pr .eb{font-size:13px}.m .pr .ld{font-size:14px}.m .facts{padding-top:12px}.m .facts dd{font-size:18px}",
    ".m .r .x{background:rgba(255,255,255,.92)}.m .fm{padding:18px 20px 16px;gap:10px}.m .fm h3{font-size:18px;padding-right:0}",
    ".bn{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147482999;display:flex;align-items:center;gap:12px;padding:16px 8px 16px 18px;border-radius:14px;background:#122333;color:#fff;box-shadow:0 12px 32px rgba(10,18,28,.4);animation:rise .24s ease-out}",
    ".bn .tx{flex:1;min-width:0;word-break:keep-all}.bn b{display:block;font-size:17px;line-height:1.35}.bn .tx span{display:block;margin-top:4px;font-size:14px;color:#DCE3EA}",
    ".bn button{border:0;cursor:pointer;font-family:inherit}.bn .go{flex:none;height:48px;padding:0 16px;border-radius:10px;background:#F2C79A;color:#122333;font-size:15px;font-weight:800}.bn .bx{flex:none;width:44px;height:44px;padding:0;background:transparent;display:flex;align-items:center;justify-content:center}",
    ".bn button:focus-visible{outline:3px solid #fff;outline-offset:-3px}",
    ".chips{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:2147482999;display:flex;gap:8px}.chips .chip{position:static;padding:0 16px}.chip.rt{background:#F2C79A;color:#122333}",
    ".chip{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:2147482999;height:48px;padding:0 20px;border:0;border-radius:24px;background:#122333;color:#fff;font-size:14px;font-weight:700;font-family:inherit;box-shadow:0 10px 28px rgba(10,18,28,.3);cursor:pointer}",
    "@keyframes fade{from{opacity:0}to{opacity:1}}",
    "@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",
    "@keyframes up{from{transform:translateY(100%)}to{transform:none}}",
    "@media (prefers-reduced-motion:reduce){.ov,.card,.m .card,.bn{animation:none}}"
  ].join("\n");

  var host, shadow, overlay, chip, banner, lastFocus, prevOverflow;
  var view = RENT.enabled ? "rent" : "sale";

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
      h("div", { className: "foot" }, [today, RENT.enabled ? switcher("rent", RENT.chip) : null, cl])
    ]);
    return card;
  }

  // 임대와 분양조건 화면을 서로 바꾼다.
  function switcher(to, label) {
    var b = h("button", { type: "button", className: "sw", text: label });
    b.addEventListener("click", function () { open("switch", to); });
    return b;
  }

  function mountRent(el) {
    var opt = { compact: true, accent: "#122333" };
    if (window.Skv1Rent) { window.Skv1Rent.mount(el, opt); return; }
    var s = document.createElement("script");
    s.src = baseUrl.replace(/popup\/$/, "lead/") + "skv1-rent.js";
    s.onload = function () { if (window.Skv1Rent) window.Skv1Rent.mount(el, opt); };
    document.head.appendChild(s);
  }

  function buildRent(mobile) {
    var xBtn = h("button", { className: "x", type: "button", "aria-label": "닫기" }, [icon(CLOSE, 18, "#122333")]);
    xBtn.addEventListener("click", function () { close("close"); });
    var today = h("button", { type: "button", text: "오늘 하루 보지 않기" });
    today.addEventListener("click", function () { setItem("local", KEY_HIDE, String(endOfToday())); close("hide_today"); });
    var cl = h("button", { type: "button", className: "cl", text: "닫기" });
    cl.addEventListener("click", function () { close("close"); });
    var tel = h("a", { className: "tel", href: "tel:" + CONFIG.phoneTel, text: "전화 문의 " + CONFIG.phoneDisplay });
    tel.addEventListener("click", function () { track("call"); });
    var photo = null;
    if (!mobile && baseUrl) {
      photo = h("img", { src: baseUrl + CONFIG.photo, alt: CONFIG.photoAlt, width: "490", height: "190", decoding: "async" });
      photo.addEventListener("error", function () { if (photo.parentNode) photo.parentNode.removeChild(photo); });
    }
    var slot = h("div", { text: "등록 양식을 불러오고 있습니다." });
    mountRent(slot);
    return h("div", { className: "card r", role: "dialog", "aria-modal": "true", "aria-labelledby": "skv1-pp-title", tabindex: "-1" }, [
      xBtn,
      h("div", { className: "two" }, [
        h("div", { className: "pr" }, [photo, h("div", { className: "in" }, [
          h("span", { className: "eb", text: RENT.eyebrow }),
          h("h2", { className: "big", id: "skv1-pp-title" }, RENT.title.map(function (t) { return h("span", { text: t + " " }); })),
          h("p", { className: "ld", text: RENT.lead }),
          h("dl", { className: "facts" }, RENT.facts.map(function (f) {
            var dd = h("dd", { text: f.v }); dd.appendChild(h("small", { text: f.n }));
            return h("div", null, [h("dt", { text: f.k }), dd]);
          }))
        ])]),
        h("div", { className: "fm" }, [h("h3", { text: "임대 고객 문의" }), slot, tel, h("p", { className: "ntc", text: RENT.notice })])
      ]),
      h("div", { className: "foot" }, [today, switcher("sale", RENT.saleLink), cl])
    ]);
  }

  // 휴대폰: 화면을 덮지 않는 하단 배너만 먼저 띄운다(검색으로 들어온 화면을 가리지 않게). 누르면 큰 화면이 열린다.
  function showBanner() {
    if (banner) return;
    ensureHost();
    var go = h("button", { type: "button", className: "go", text: RENT.bannerCta });
    go.addEventListener("click", function () { open("banner", "rent"); });
    var x = h("button", { type: "button", className: "bx", "aria-label": "배너 닫기" }, [icon(CLOSE, 18, "#FFFFFF")]);
    x.addEventListener("click", function () { setItem("session", KEY_CLOSED, "1"); removeBanner(); track("banner_close"); showChip(); });
    banner = h("div", { className: "bn", role: "region", "aria-label": RENT.eyebrow }, [
      h("div", { className: "tx" }, [h("b", { text: RENT.bannerTitle }), h("span", { text: RENT.bannerText })]), go, x]);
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
    overlay = h("div", { className: "ov" + (mobile ? " m" : "") }, [view === "rent" ? buildRent(mobile) : buildCard(mobile)]);
    overlay.addEventListener("click", function (e) { if (e.target === overlay && view !== "rent") close("close"); }); // 임대 화면은 입력 중에 실수로 닫히지 않게 한다.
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
    if (RENT.enabled) {
      var c1 = h("button", { className: "chip rt", type: "button", text: RENT.chip }), c2 = h("button", { className: "chip", type: "button", text: CONFIG.reopenLabel });
      c1.addEventListener("click", function () { open("reopen", "rent"); });
      c2.addEventListener("click", function () { open("reopen", "sale"); });
      chip = h("div", { className: "chips" }, [c1, c2]);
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
    if (isMobile() && RENT.enabled && !getItem("session", KEY_CLOSED)) { window.setTimeout(showBanner, 1500); return; }
    if (RENT.enabled && getItem("session", KEY_CLOSED)) { showChip(); return; } // 닫은 뒤에는 같은 방문 동안 칩만 보인다.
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
