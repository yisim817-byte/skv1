/*!
 * 청라 SK V1 임대 사전고객등록 양식 (2026-12-31)
 * 3개 사이트와 팝업(public/popup/skv1-popup.js)이 같이 쓴다. 분양 관심고객 양식(skv1-lead.js)과 별개 파일이다.
 * 쓰는 법: Skv1Rent.mount(요소, { accent: "#색", compact: true|false })  compact 는 팝업용 짧은 양식.
 * 접수 구분: 문의 내용이 「[임대 사전등록]」으로 시작하고 consent_version 이 RENT 로 시작한다.
 * 주소에 ?lead_test=1 을 붙이면 시험 등록(알림 없음)이다.
 */
(function () {
  "use strict";
  if (window.Skv1Rent) return;
  var ENDPOINT = "https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1/skv1-lead-submit";
  var PHONE = "1833-3872", TEL = "tel:18333872", CONSENT = "RENT-2026-12-31-v1", BTN = "임대 사전고객 등록";
  var AREA = ["10평대", "20평대", "30~50평", "50~100평", "100~300평", "300평 이상", "아직 정하지 않음"];
  var FLOOR = ["지하층", "지상 1층", "지상 2~3층", "지상 4~5층", "지상 6~7층", "지상 8~9층", "지상 10층", "상관없음"];
  var USE = ["사무실", "제조·공장", "창고·보관", "라이브오피스", "근린생활시설", "아직 정하지 않음"];
  var WHEN = ["3개월 안", "6개월 안", "1년 안", "아직 정하지 않음"];
  var ON_SITE = /\.site$/.test(location.hostname) && location.hostname.indexOf("xn--") !== -1;
  var POLICY = ON_SITE ? "/privacy" : "https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.store/privacy";
  var MSG = {
    area: "원하는 평수를 골라 주세요.", floor: "원하는 층을 골라 주세요.",
    name: "이름을 두 글자 이상 입력해 주세요.", phone: "연락 가능한 전화번호를 숫자로 입력해 주세요.",
    consent_privacy: "개인정보 수집·이용에 동의해 주세요.", rrn_blocked: "주민등록번호로 보이는 숫자가 있습니다. 지우고 다시 등록해 주세요."
  };
  var FAIL = "지금은 등록을 처리하지 못했습니다. 대표번호 " + PHONE + "로 전화 주시면 바로 안내해 드립니다.";
  var CSS = [
    ".skr{--skr-a:#122333;color:#1b1b1b;font-size:16px;line-height:1.6;text-align:left;word-break:keep-all}",
    ".skr *{box-sizing:border-box}",
    ".skr form{margin:0}",
    ".skr-g{display:grid;grid-template-columns:1fr 1fr;gap:20px 24px}",
    ".skr-f{display:flex;flex-direction:column;gap:8px;min-width:0}.skr-w{grid-column:1/-1}",
    ".skr-f label{font-size:15px;font-weight:700}.skr-f small{font-weight:400;font-size:13px;color:#666}",
    ".skr input[type=text],.skr input[type=tel],.skr select,.skr textarea{width:100%;height:52px;margin:0;padding:0 14px;border:1px solid #8c8c8c;border-radius:4px;background:#fff;color:#1b1b1b;font:inherit;font-size:16px}",
    ".skr textarea{height:112px;padding:12px 14px;resize:vertical}",
    ".skr input:focus-visible,.skr select:focus-visible,.skr textarea:focus-visible,.skr button:focus-visible,.skr a:focus-visible,.skr summary:focus-visible{outline:3px solid var(--skr-a);outline-offset:2px}",
    ".skr [aria-invalid=true]{border-color:#b3261e}",
    ".skr-n{margin:24px 0 0;padding:16px 0 0;border-top:1px solid #d9d9d9;font-size:14px;color:#444}",
    ".skr-n summary,.skr-n strong{font-weight:700}.skr-n summary{cursor:pointer;min-height:32px;line-height:32px}",
    ".skr-n dl{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:8px 0 0}.skr-n dt{font-weight:700;white-space:nowrap}.skr-n dd{margin:0}",
    ".skr-n p{margin:8px 0 0}.skr-n a{color:inherit;text-decoration:underline;text-underline-offset:3px}",
    ".skr-c{display:flex;align-items:center;gap:12px;min-height:44px;margin:12px 0 0;font-weight:700;cursor:pointer}.skr-c input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--skr-a)}",
    ".skr-b{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;margin:12px 0 0;border:0;border-radius:4px;background:var(--skr-a);color:#fff;font:inherit;font-size:17px;font-weight:700;text-decoration:none;cursor:pointer}.skr-b[disabled]{opacity:.6;cursor:default}",
    ".skr-s{margin:12px 0 0;font-size:15px;font-weight:700;color:#b3261e}.skr-s[hidden]{display:none}",
    ".skr-h{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}",
    ".skr-t{margin:0 0 16px;padding:8px 12px;background:#fff3cd;font-size:14px;font-weight:700}",
    ".skr-d h2{margin:0;font-size:24px;line-height:1.35;font-weight:700}.skr-d h2:focus{outline:none}.skr-d p{margin:12px 0 0}",
    ".skr.co .skr-g{gap:12px}.skr.co .skr-f{gap:4px}.skr.co .skr-f label{font-size:14px}",
    ".skr.co input[type=text],.skr.co input[type=tel],.skr.co select{height:48px;padding:0 10px}",
    ".skr.co .skr-n{margin:12px 0 0;padding:8px 0 0;font-size:13px}.skr.co .skr-c{margin:4px 0 0;font-size:14px}.skr.co .skr-b{margin:8px 0 0}",
    "@media (max-width:640px){.skr:not(.co) .skr-g{grid-template-columns:1fr;gap:18px}.skr-n dl{grid-template-columns:1fr;gap:0}.skr-n dd{margin:0 0 8px}}"
  ].join("\n");

  function track(name) { try { if (typeof window.gtag === "function") window.gtag("event", name, { form_type: "skv1_rent" }); } catch (e) {} }
  function utm() {
    var p = new URLSearchParams(location.search), o = {}, saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("skv1utm") || "{}"); } catch (e) {}
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { var v = p.get(k) || saved[k]; if (v) o[k] = String(v).slice(0, 120); });
    return o;
  }
  function post(body, retry) {
    var c = window.AbortController ? new AbortController() : null;
    var t = c ? setTimeout(function () { c.abort(); }, 12000) : 0;
    return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: body, signal: c ? c.signal : undefined })
      .then(function (r) { if (r.status >= 500) throw new Error("server"); return r.json(); })
      .then(function (j) { clearTimeout(t); return j || {}; }, function (e) { clearTimeout(t); if (retry > 0) return post(body, retry - 1); throw e; });
  }
  function select(id, label, list, optional) {
    return '<div class="skr-f"><label for="' + id + '">' + label + (optional ? " <small>선택</small>" : "") + '</label><select id="' + id + '"' + (optional ? "" : " required") +
      '><option value="">골라 주세요</option>' + list.map(function (v) { return "<option>" + v + "</option>"; }).join("") + "</select></div>";
  }

  function mount(host, opt) {
    if (!host || host.getAttribute("data-skr") === "on") return;
    opt = opt || {};
    host.setAttribute("data-skr", "on");
    // 팝업은 shadow DOM 안에 있어 문서 head 의 스타일이 닿지 않는다. 붙는 뿌리마다 한 번 넣는다.
    var scope = host.getRootNode ? host.getRootNode() : document;
    if (!scope.querySelector("#skr-css")) { var st = document.createElement("style"); st.id = "skr-css"; st.textContent = CSS; (scope === document ? document.head : scope).appendChild(st); }
    var co = !!opt.compact, id = co ? "skrp-" : "skr-";
    var test = new URLSearchParams(location.search).get("lead_test") === "1";
    var policy = "<dl><dt>받는 곳</dt><dd>휴메인코리아</dd><dt>쓰는 목적</dt><dd>청라 SK V1 임대 상담과 입주 일정 안내</dd>" +
      "<dt>항목</dt><dd>필수 이름·연락처·원하는 평수·원하는 층 / 선택 " + (co ? "사용 용도" : "사용 용도·입주 희망 시기·회사명·업종·문의 내용") + "</dd><dt>보유 기간</dt><dd>마지막 등록일부터 1년. 삭제를 요청하시면 바로 지웁니다.</dd></dl>" +
      '<p>동의하지 않으실 수 있으며, 이 경우 온라인 등록 대신 전화 상담을 이용하실 수 있습니다. 보관 서버와 알림 처리 업체는 <a href="' + POLICY + '" target="_blank" rel="noopener">개인정보처리방침</a>에 적어 두었습니다.</p>';
    host.innerHTML =
      '<div class="skr' + (co ? " co" : "") + '">' + (test ? '<p class="skr-t">시험 등록 화면입니다. 알림이 가지 않습니다.</p>' : "") +
      '<form novalidate><div class="skr-g">' +
      select(id + "area", co ? "원하는 평수" : "원하는 평수 <small>전용면적 기준</small>", AREA) + select(id + "floor", "원하는 층", FLOOR) +
      (co ? "" : select(id + "use", "사용 용도", USE, true) + select(id + "when", "입주 희망 시기", WHEN, true)) +
      '<div class="skr-f"><label for="' + id + 'name">이름</label><input type="text" id="' + id + 'name" autocomplete="name" maxlength="20" required></div>' +
      '<div class="skr-f"><label for="' + id + 'phone">연락처</label><input type="tel" id="' + id + 'phone" autocomplete="tel" inputmode="tel" maxlength="14" placeholder="010-0000-0000" required></div>' +
      (co ? '<div class="skr-w">' + select(id + "use", "사용 용도", USE, true) + "</div>" :
        '<div class="skr-f skr-w"><label for="' + id + 'company">회사명 · 업종 <small>선택</small></label><input type="text" id="' + id + 'company" autocomplete="organization" maxlength="60"></div>' +
        '<div class="skr-f skr-w"><label for="' + id + 'message">문의 내용 <small>선택</small></label><textarea id="' + id + 'message" maxlength="600" placeholder="장비 무게, 필요한 전력, 드나드는 차량, 통화하기 좋은 시간을 남겨 주세요."></textarea></div>') +
      '</div><div class="skr-h" aria-hidden="true"><label>비워 두세요<input type="text" name="hp" tabindex="-1" autocomplete="off"></label></div>' +
      (co ? '<details class="skr-n"><summary>개인정보 수집·이용 안내 보기</summary>' + policy + "</details>" : '<div class="skr-n"><strong>개인정보 수집·이용 안내</strong>' + policy + "</div>") +
      '<label class="skr-c"><input type="checkbox" id="' + id + 'consent">개인정보 수집·이용에 동의합니다 (필수)</label>' +
      '<p class="skr-s" role="alert" hidden></p><button class="skr-b" type="submit">' + BTN + "</button></form></div>";
    var root = host.firstChild, form = root.querySelector("form"), box = root.querySelector(".skr-s"), btn = root.querySelector(".skr-b"), started = false;
    if (opt.accent) root.style.setProperty("--skr-a", opt.accent);
    var F = { area: "area", floor: "floor", name: "name", phone: "phone", consent_privacy: "consent", rrn_blocked: co ? "name" : "message" };
    function el(k) { return root.querySelector("#" + id + k); }
    function v(k) { var e = el(k); return e ? String(e.value || "").trim() : ""; }
    function bad(key, message) {
      box.textContent = message || MSG[key]; box.hidden = false;
      if (F[key]) { el(F[key]).setAttribute("aria-invalid", "true"); el(F[key]).focus(); }
    }
    form.addEventListener("input", function (e) {
      e.target.removeAttribute("aria-invalid");
      if (!started) { started = true; track("lead_form_start"); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      box.hidden = true;
      var phone = v("phone").replace(/\D/g, "");
      if (!v("area")) return bad("area");
      if (!v("floor")) return bad("floor");
      if (v("name").length < 2) return bad("name");
      if (!/^0\d{8,10}$/.test(phone)) return bad("phone");
      if (!el("consent").checked) return bad("consent_privacy");
      var note = ["[임대 사전등록] 평수 " + v("area"), "층 " + v("floor"), v("use") && "용도 " + v("use"), v("when") && "입주 " + v("when"), v("message") && "내용 " + v("message")].filter(Boolean).join(" / ");
      var data = {
        name: v("name"), phone: phone, interest: "", company: v("company"), message: note,
        hp: form.elements.hp.value, consent_privacy: true, consent_version: CONSENT, test: test,
        page: location.pathname + (co ? "#popup" : "#rent"), referrer: (document.referrer || "").split("?")[0].slice(0, 300), utm: utm()
      };
      btn.disabled = true; btn.textContent = "등록하는 중";
      post(JSON.stringify(data), 1).then(function (r) {
        if (r.ok === true && r.receipt_no) {
          if (!r.test) track("generate_lead");
          root.innerHTML = '<div class="skr-d"><h2 tabindex="-1">임대 사전고객 등록이 완료되었습니다</h2><p>접수번호 <strong></strong></p><p>담당자가 확인한 뒤 남겨 주신 번호로 연락드리겠습니다.</p><a class="skr-b" href="' + TEL + '">바로 전화하기 ' + PHONE + "</a></div>";
          root.querySelector("strong").textContent = r.receipt_no;
          root.querySelector("h2").focus({ preventScroll: true });
          if (!co) requestAnimationFrame(function () { window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.pageYOffset - 140), behavior: "instant" }); });
          return;
        }
        btn.disabled = false; btn.textContent = BTN;
        bad(MSG[r.reason] ? r.reason : "", MSG[r.reason] ? "" : FAIL);
      }).catch(function () { btn.disabled = false; btn.textContent = BTN; bad("", FAIL); });
    });
  }
  window.Skv1Rent = { mount: mount };
})();
