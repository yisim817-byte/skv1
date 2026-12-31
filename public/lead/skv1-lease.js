/*!
 * 청라 SK V1 임대 사전 고객등록 양식 (2026-12-31)
 * 3개 사이트와 팝업(public/popup/skv1-popup.js)이 같이 쓴다. 분양 관심고객 양식(skv1-lead.js)과 대장이 다르다.
 * 쓰는 법: Skv1Lease.mount(요소, { accent: "#색", compact: true|false, onView: 함수 })
 * 꼭 받는 것은 이름·연락처·개인정보 동의뿐이다. 업종·희망 층·면적은 선택이며, 비우면 접수 서버가 받는 기본값(BLANK)으로 보낸다.
 * 「상관없음」으로 등록하면 모든 층의 순서에 등록 시각 그대로 들어간다(supabase/skv1_lease.sql skv1_lease_queue)
 * 운영 주소가 아니면(프리뷰·로컬) 서버로 보내지 않고 예시 등록번호만 보여 준다.
 * 운영 주소에 ?lead_test=1 을 붙이면 시험 접수(알림 없음)다.
 */
(function () {
  "use strict";
  if (window.Skv1Lease) return;
  var ENDPOINT = "https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1/skv1-lease-submit";
  var PHONE = "1833-3872", TEL = "tel:18333872", CONSENT = "LEASE-2026-12-31-v3", BTN = "사전 고객등록";
  var BLANK = { floor: "상관없음", area: "아직 정하지 않음", biz: "상담 때 확인" };
  var K2 = "xn--oi2bo8o9lax7cl5fvuh0tfgyk.store", K3 = "xn--oi2bo8o9lax7cl5fvuh0tfgyk.site";
  var HOST = location.hostname.replace(/^www\./, "");
  var LIVE = HOST === "skv1.site" || HOST === K2 || HOST === K3;
  var POLICY = HOST === K3 || /^cheongna-jisan-site-/.test(HOST) || /^cheongna-skv1-landing-/.test(HOST) || HOST === K2 ? "/privacy" : "https://www." + K2 + "/privacy";
  // 층별 용도는 입주자 모집공고(2023년 9월) 기준.
  var FLOORS = [["10층", "라이브오피스"], ["9층", "업무형"], ["8층", "업무형"], ["7층", "제조형"], ["6층", "제조형"], ["5층", "제조형"], ["4층", "제조형"], ["3층", "제조형"], ["2층", "제조형"], ["1층", "상가·제조형"], ["지하 1층", "제조형·상가"], ["지하 2층", "창고"]];
  var AREA = ["10평대", "20평대", "30~50평", "50~100평", "100~300평", "300평 이상"];
  var WHEN = ["3개월 안", "6개월 안", "1년 안"];
  var MSG = {
    name: "이름을 두 글자 이상 입력해 주세요.", phone: "연락 가능한 전화번호를 숫자로 입력해 주세요.",
    consent_privacy: "개인정보 수집·이용에 동의해 주세요.",
    rrn_blocked: "주민등록번호로 보이는 숫자가 있습니다. 지우고 다시 등록해 주세요."
  };
  var NOTICE = "임대 호실·임대료·입주 시기는 확정 전이며, 등록이 호실 배정이나 계약을 보장하지 않습니다.";
  var FAIL = "지금은 등록을 처리하지 못했습니다. 대표번호 " + PHONE + "로 전화 주시면 바로 안내해 드립니다.";
  var CSS = [
    ".skl{--a:#122333;color:#1b1b1b;font-size:16px;line-height:1.6;text-align:left;word-break:keep-all}.skl *{box-sizing:border-box}.skl form{margin:0}",
    ".skl-g{display:grid;grid-template-columns:1fr 1fr;gap:18px 20px}.skl-w{grid-column:1/-1}.skl-o{margin:20px 0 0;border:1px solid #d9d9d9;border-radius:4px}.skl-o summary{cursor:pointer;padding:14px 16px;font-size:15px;font-weight:700}.skl-o summary small{font-weight:400;font-size:14px;color:#5c5c5c}.skl-o .skl-g{padding:4px 16px 18px}.skl-i{margin:12px 0 0;font-size:14px;line-height:1.6;color:#444}",
    ".skl-f{display:flex;flex-direction:column;gap:6px;min-width:0}.skl-f label{font-size:15px;font-weight:700}.skl-f small{font-weight:400;font-size:13px;color:#5c5c5c}",
    ".skl input[type=text],.skl input[type=tel],.skl select{width:100%;height:52px;margin:0;padding:0 12px;border:1px solid #7f7f7f;border-radius:4px;background:#fff;color:#1b1b1b;font:inherit;font-size:16px}",
    ".skl input:focus-visible,.skl select:focus-visible,.skl button:focus-visible,.skl a:focus-visible,.skl summary:focus-visible{outline:3px solid var(--a);outline-offset:2px}.skl [aria-invalid=true]{border-color:#b3261e}",
    ".skl-c{display:flex;align-items:flex-start;gap:12px;padding:9px 0;font-size:15px;line-height:1.55;cursor:pointer}.skl-c input{width:22px;height:22px;margin:1px 0 0;flex:none;accent-color:var(--a)}.skl-cs{margin:20px 0 0;padding:10px 0 0;border-top:1px solid #d9d9d9}",
    ".skl-n{font-size:14px;color:#444;margin:0 0 6px 34px}.skl-n summary{cursor:pointer;min-height:32px;line-height:32px;text-decoration:underline;text-underline-offset:3px}.skl-n dl{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:4px 0 0}.skl-n dt{font-weight:700;white-space:nowrap}.skl-n dd{margin:0}.skl-n p{margin:8px 0 0}.skl-n a{color:inherit}",
    ".skl-b{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;margin:12px 0 0;padding:0 12px;border:1px solid var(--a);border-radius:4px;background:var(--a);color:#fff;font:inherit;font-size:17px;font-weight:700;text-decoration:none;cursor:pointer}.skl .skl-b{color:#fff}.skl .skl-b.o{color:var(--a)}.skl-b[disabled]{opacity:.6;cursor:default}.skl-b.o{background:#fff;color:var(--a)}",
    ".skl-s{margin:12px 0 0;font-size:15px;font-weight:700;color:#b3261e}.skl-s[hidden]{display:none}.skl-h{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}",
    ".skl-t{margin:0 0 16px;padding:8px 12px;background:#fff3cd;color:#3d3000;font-size:14px;font-weight:700}",
    ".skl-d h2{margin:0;font-size:24px;line-height:1.35;font-weight:700}.skl-d h2:focus{outline:none}.skl-d p{margin:10px 0 0}.skl-d dl{margin:16px 0 8px;border-top:2px solid var(--a)}.skl-d dl div{display:flex;justify-content:space-between;gap:20px;padding:11px 0;border-bottom:1px solid #dcdcdc}.skl-d dd{margin:0;font-weight:700;text-align:right}",
    ".skl.co .skl-g{grid-template-columns:1fr;gap:12px}.skl.co .skl-f{gap:4px}.skl.co .skl-f label{font-size:14px}.skl.co input[type=text],.skl.co input[type=tel],.skl.co select{height:50px;padding:0 12px}.skl.co .skl-c{padding:5px 0;font-size:14px}.skl.co .skl-cs{margin:12px 0 0;padding:6px 0 0}.skl.co .skl-n{font-size:13px}.skl.co .skl-i{margin:10px 0 0;font-size:13px;line-height:1.55}",
    "@media (max-width:640px){.skl:not(.co) .skl-g{grid-template-columns:1fr}.skl-n dl{grid-template-columns:1fr;gap:0}.skl-n dd{margin:0 0 8px}}"
  ].join("\n");

  function track(name) { try { if (typeof window.gtag === "function") window.gtag("event", name, { form_type: "skv1_lease" }); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function utm() {
    var p = new URLSearchParams(location.search), o = {}, saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("skv1utm") || "{}"); } catch (e) {}
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { var v = p.get(k) || saved[k]; if (v) o[k] = String(v).slice(0, 120); });
    return o;
  }
  function post(data, retry) {
    if (!LIVE) return new Promise(function (ok) { setTimeout(function () { ok({ ok: true, receipt_no: data.receipt_no || "RT000000-SAMPLE", state: data.receipt_no ? "changed" : "new", received_at: new Date().toISOString(), test: true, demo: true }); }, 400); });
    var c = window.AbortController ? new AbortController() : null, t = c ? setTimeout(function () { c.abort(); }, 12000) : 0;
    return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(data), signal: c ? c.signal : undefined })
      .then(function (r) { if (r.status >= 500) throw new Error("server"); return r.json(); })
      .then(function (j) { clearTimeout(t); return j || {}; }, function (e) { clearTimeout(t); if (retry > 0) return post(data, retry - 1); throw e; });
  }
  function options(list, sel, first) {
    return '<option value="">' + first + "</option>" + list.map(function (v) {
      var val = v[1] === undefined || typeof v === "string" ? v : v[0], txt = typeof v === "string" ? v : v[0] + (v[1] ? " " + v[1] : "");
      return '<option value="' + val + '"' + (val === sel ? " selected" : "") + ">" + txt + "</option>";
    }).join("");
  }
  function sel(id, label, list, val, optional, first) {
    return '<div class="skl-f"><label for="' + id + '">' + label + (optional ? " <small>선택</small>" : "") + '</label><select id="' + id + '"' + (optional ? "" : " required") + ">" + options(list, val, first || "선택") + "</select></div>";
  }
  function inp(id, label, attrs, val, optional) {
    return '<div class="skl-f"><label for="' + id + '">' + label + (optional ? " <small>선택</small>" : "") + '</label><input id="' + id + '" ' + attrs + ' value="' + esc(val || "") + '"' + (optional ? "" : " required") + "></div>";
  }
  function when(iso) { try { return new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", hour12: false }); } catch (e) { return iso; } }

  function mount(host, opt) {
    if (!host || host.getAttribute("data-skl") === "on") return;
    opt = opt || {};
    host.setAttribute("data-skl", "on");
    // 팝업은 shadow DOM 안이라 문서 head 의 스타일이 닿지 않는다. 붙는 뿌리마다 한 번 넣는다.
    var scope = host.getRootNode ? host.getRootNode() : document;
    if (!scope.querySelector("#skl-css")) { var st = document.createElement("style"); st.id = "skl-css"; st.textContent = CSS; (scope === document ? document.head : scope).appendChild(st); }
    var co = !!opt.compact, id = co ? "sklp-" : "skl-", root;
    var test = new URLSearchParams(location.search).get("lead_test") === "1";
    host.innerHTML = '<div class="skl' + (co ? " co" : "") + '"></div>';
    root = host.firstChild;
    if (opt.accent) root.style.setProperty("--a", opt.accent);

    function draw() {
      root.innerHTML = (!LIVE ? '<p class="skl-t">미리보기입니다. 눌러도 저장되거나 전송되지 않습니다.</p>' : test ? '<p class="skl-t">시험 등록 화면입니다. 알림이 가지 않습니다.</p>' : "") +
        '<form novalidate><div class="skl-g">' +
        inp(id + "name", "이름", 'type="text" autocomplete="name" maxlength="20"') + inp(id + "phone", "연락처", 'type="tel" autocomplete="tel" inputmode="tel" maxlength="14" placeholder="010-0000-0000"') + "</div>" +
        (co ? "" : '<details class="skl-o"><summary>희망 조건 남기기 <small>선택</small></summary><div class="skl-g">' +
          inp(id + "company", "회사명", 'type="text" autocomplete="organization" maxlength="60"', "", true) + inp(id + "biz", "업종", 'type="text" maxlength="80" placeholder="예: 전자부품 제조"', "", true) +
          sel(id + "floor", "희망 층", FLOORS, "", true) + sel(id + "area", "필요 면적", AREA, "", true) + sel(id + "when", "입주 희망 시기", WHEN, "", true) + "</div></details>") +
        '<div class="skl-h" aria-hidden="true"><label>비워 두세요<input type="text" name="hp" tabindex="-1" autocomplete="off"></label></div>' +
        '<div class="skl-cs"><label class="skl-c"><input type="checkbox" id="' + id + 'privacy"><span><b>(필수)</b> 개인정보 수집·이용에 동의합니다</span></label>' +
        '<details class="skl-n"><summary>수집·이용 내용 보기</summary><dl><dt>받는 곳</dt><dd>휴메인코리아</dd><dt>쓰는 목적</dt><dd>청라 SK V1 임대 상담, 등록 순서 관리, 임대 호실 안내</dd><dt>필수</dt><dd>이름, 연락처</dd>' + (co ? "" : "<dt>선택</dt><dd>회사명, 업종, 희망 층, 필요 면적, 입주 희망 시기</dd>") + '<dt>보유 기간</dt><dd>마지막 등록일부터 1년. 삭제를 요청하시면 바로 지웁니다.</dd><dt>문자 수신 (선택)</dt><dd>청라 SK V1 임대 호실·조건·일정 안내(광고성 정보 포함)를 문자로 보내는 데 씁니다. 동의하지 않아도 등록할 수 있고, 언제든 거부하실 수 있습니다.</dd></dl>' +
        '<p>동의하지 않으실 수 있으며, 이 경우 전화 상담을 이용하실 수 있습니다. 임대인에게 정보를 전달해야 할 때는 따로 동의를 받습니다. 보관 서버와 알림 처리 업체는 <a href="' + POLICY + '" target="_blank" rel="noopener">개인정보처리방침</a>에 있습니다.</p></details>' +
        '<label class="skl-c"><input type="checkbox" id="' + id + 'sms"><span>(선택) 문자 안내 수신에 동의합니다</span></label></div>' +
        '<p class="skl-s" role="alert" hidden></p><button class="skl-b" type="submit">' + BTN + '</button><p class="skl-i">' + NOTICE + "</p></form>";
      var form = root.querySelector("form"), box = root.querySelector(".skl-s"), btn = root.querySelector(".skl-b"), started = false;
      var F = { name: "name", phone: "phone", consent_privacy: "privacy", rrn_blocked: "name" };
      function el(k) { return root.querySelector("#" + id + k); }
      function v(k) { var e = el(k); return e ? String(e.value || "").trim() : ""; }
      function bad(key, message) {
        box.textContent = message || MSG[key]; box.hidden = false;
        if (F[key]) { el(F[key]).setAttribute("aria-invalid", "true"); el(F[key]).focus(); }
      }
      form.addEventListener("input", function (e) { e.target.removeAttribute("aria-invalid"); if (!started) { started = true; track("lead_form_start"); } });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        box.hidden = true;
        var phone = v("phone").replace(/\D/g, "");
        if (v("name").length < 2) return bad("name");
        if (!/^0\d{8,10}$/.test(phone)) return bad("phone");
        if (!el("privacy").checked) return bad("consent_privacy");
        var data = {
          name: v("name"), phone: phone, company: v("company"), biz: v("biz").length < 2 ? BLANK.biz : v("biz"), wishes: [v("floor") || BLANK.floor], area: v("area") || BLANK.area, use: "", move_when: v("when"),
          // consent_notice: v2부터 따로 체크받지 않고 버튼 바로 아래에 NOTICE 를 항상 보여 준다. 서버가 요구하는 값이라 「고지함」 뜻으로 보낸다.
          consent_privacy: true, consent_notice: true, consent_sms: el("sms").checked, consent_version: CONSENT, hp: form.elements.hp.value, test: test,
          page: location.pathname + (co ? "#popup" : "#lease"), referrer: (document.referrer || "").split("?")[0].slice(0, 300), utm: utm()
        };
        btn.disabled = true; btn.textContent = "등록하는 중";
        post(data, 1).then(function (r) {
          if (r.ok === true) { if (!r.test && r.state === "new") track("generate_lead"); return done(r); }
          btn.disabled = false; btn.textContent = BTN;
          bad(MSG[r.reason] ? r.reason : "", MSG[r.reason] ? "" : FAIL);
        }).catch(function () { btn.disabled = false; btn.textContent = BTN; bad("", FAIL); });
      });
    }

    function done(r) {
      // 이미 등록된 번호를 다시 넣으면 서버는 처음 순서를 그대로 두고 담당자 확인으로 돌린다.
      var review = r.state === "review";
      var rows = review ? [] : [["등록번호", r.receipt_no], ["등록 시각", when(r.received_at)]];
      root.innerHTML = '<div class="skl-d">' + (r.demo ? '<p class="skl-t" style="margin:0 0 16px">미리보기 화면입니다. 등록번호는 예시이며 저장되지 않았습니다.</p>' : "") +
        '<h2 tabindex="-1">' + (review ? "이미 등록된 번호입니다" : "사전 고객등록이 완료되었습니다") + "</h2><p>" +
        (review ? "처음 등록하신 순서는 그대로 유지됩니다. 담당자가 확인한 뒤 연락드립니다." : "임대 호실이 확정되면 등록순으로 먼저 연락드립니다. 업종과 희망 호실은 상담 때 확인합니다.") + "</p>" +
        (rows.length ? "<dl>" + rows.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
        '<a class="skl-b" href="' + TEL + '">전화 문의 ' + PHONE + "</a></div>";
      if (opt.onView) opt.onView("done");
      root.querySelector("h2").focus({ preventScroll: true });
      if (!co) window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.pageYOffset - 140), behavior: "instant" });
      else if (host.scrollIntoView) host.scrollIntoView({ block: "nearest" });
    }
    draw();
  }
  window.Skv1Lease = { mount: mount };
})();
