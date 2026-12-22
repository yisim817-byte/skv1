/*!
 * 청라 SK V1 관심고객 등록 양식 (2026-12-23)
 * 3개 사이트 공용: skv1.site / 청라지식산업센터.store / 청라지식산업센터.site
 * 쓰는 법: <div id="lead"></div> 뒤에 이 파일을 읽고 Skv1Lead.mount(요소, { accent: "#색" })
 * 주소에 ?lead_test=1 을 붙이면 시험 등록(알림 없음)이다.
 */
(function () {
  "use strict";
  if (window.Skv1Lead) return;
  var ENDPOINT = "https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1/skv1-lead-submit";
  var PHONE = "1833-3872", TEL = "tel:18333872", CONSENT = "2026-12-23-v1";
  var INTEREST = ["라이브오피스", "업무형 오피스", "드라이브인 공장", "분양창고", "근린생활시설", "아직 정하지 않음"];
  var POLICY = /\.site$/.test(location.hostname) && location.hostname.indexOf("xn--") !== -1 ? "/privacy" : "https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.store/privacy";
  var MSG = {
    name: "이름을 두 글자 이상 입력해 주세요.", phone: "연락 가능한 전화번호를 숫자로 입력해 주세요.",
    consent_privacy: "개인정보 수집·이용에 동의해 주세요.", rrn_blocked: "주민등록번호로 보이는 숫자가 있습니다. 지우고 다시 등록해 주세요."
  };
  var FAIL = "지금은 등록을 처리하지 못했습니다. 대표번호 " + PHONE + "로 전화 주시면 바로 안내해 드립니다.";
  var CSS = [
    ".skl{--skl-a:#122333;color:#1b1b1b;font-size:16px;line-height:1.6;text-align:left;word-break:keep-all}",
    ".skl *{box-sizing:border-box}",
    ".skl-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px 24px}",
    ".skl-f{display:flex;flex-direction:column;gap:8px;min-width:0}.skl-w{grid-column:1/-1}",
    ".skl-f label{font-size:15px;font-weight:700}.skl-f small{font-weight:400;font-size:13px;color:#666}",
    ".skl input[type=text],.skl input[type=tel],.skl select,.skl textarea{width:100%;height:52px;margin:0;padding:0 14px;border:1px solid #b9b9b9;border-radius:4px;background:#fff;color:#1b1b1b;font:inherit;font-size:16px}",
    ".skl textarea{height:112px;padding:12px 14px;resize:vertical}",
    ".skl input:focus-visible,.skl select:focus-visible,.skl textarea:focus-visible,.skl button:focus-visible,.skl a:focus-visible{outline:3px solid var(--skl-a);outline-offset:2px}",
    ".skl [aria-invalid=true]{border-color:#b3261e}",
    ".skl-n{margin:28px 0 0;padding:18px 0 0;border-top:1px solid #d9d9d9;font-size:14px;color:#444}",
    ".skl-n dl{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:8px 0 0}.skl-n dt{font-weight:700;white-space:nowrap}.skl-n dd{margin:0}",
    ".skl-n p{margin:8px 0 0}.skl-n a{color:inherit;text-decoration:underline;text-underline-offset:3px}",
    ".skl-c{display:flex;align-items:center;gap:12px;min-height:44px;margin:16px 0 0;font-weight:700;cursor:pointer}.skl-c input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--skl-a)}",
    ".skl-b{display:flex;align-items:center;justify-content:center;width:100%;min-height:56px;margin:16px 0 0;border:0;border-radius:4px;background:var(--skl-a);color:#fff;font:inherit;font-size:17px;font-weight:700;text-decoration:none;cursor:pointer}.skl-b[disabled]{opacity:.6;cursor:default}",
    ".skl-s{margin:14px 0 0;font-size:15px;font-weight:700;color:#b3261e}.skl-s[hidden]{display:none}",
    ".skl-h{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}",
    ".skl-t{margin:0 0 20px;padding:10px 14px;background:#fff3cd;font-size:14px;font-weight:700}",
    ".skl-d h2{margin:0;font-size:26px;line-height:1.35;font-weight:700}.skl-d h2:focus{outline:none}.skl-d p{margin:12px 0 0}.skl-d strong{font-variant-numeric:tabular-nums}",
    "@media (max-width:640px){.skl-grid{grid-template-columns:1fr;gap:18px}.skl-n dl{grid-template-columns:1fr;gap:0}.skl-n dd{margin:0 0 8px}}"
  ].join("\n");

  function track(name, params) { try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (e) {} }
  function utm() {
    var p = new URLSearchParams(location.search), o = {}, saved = {};
    var K = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    try { saved = JSON.parse(sessionStorage.getItem("skv1utm") || "{}"); } catch (e) {}
    K.forEach(function (k) { var v = p.get(k) || saved[k]; if (v) o[k] = String(v).slice(0, 120); });
    return o;
  }
  function post(body, retry) {
    var c = window.AbortController ? new AbortController() : null;
    var t = c ? setTimeout(function () { c.abort(); }, 12000) : 0;
    return fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: body, signal: c ? c.signal : undefined })
      .then(function (r) { if (r.status >= 500) throw new Error("server"); return r.json(); })
      .then(function (j) { clearTimeout(t); return j || {}; }, function (e) { clearTimeout(t); if (retry > 0) return post(body, retry - 1); throw e; });
  }

  function mount(host, opt) {
    if (!host || host.getAttribute("data-skl") === "on") return;
    host.setAttribute("data-skl", "on");
    if (!document.getElementById("skl-css")) { var st = document.createElement("style"); st.id = "skl-css"; st.textContent = CSS; document.head.appendChild(st); }
    var test = new URLSearchParams(location.search).get("lead_test") === "1";
    host.innerHTML =
      '<div class="skl">' + (test ? '<p class="skl-t">시험 등록 화면입니다. 알림이 가지 않습니다.</p>' : "") +
      '<form novalidate><div class="skl-grid">' +
      '<div class="skl-f"><label for="skl-name">이름</label><input type="text" id="skl-name" name="name" autocomplete="name" maxlength="20" required></div>' +
      '<div class="skl-f"><label for="skl-phone">연락처</label><input type="tel" id="skl-phone" name="phone" autocomplete="tel" inputmode="tel" maxlength="14" placeholder="010-0000-0000" required></div>' +
      '<div class="skl-f"><label for="skl-interest">관심 공간 <small>선택</small></label><select id="skl-interest" name="interest"><option value="">골라 주세요</option>' +
      INTEREST.map(function (v) { return "<option>" + v + "</option>"; }).join("") + "</select></div>" +
      '<div class="skl-f"><label for="skl-company">회사명 · 업종 <small>선택</small></label><input type="text" id="skl-company" name="company" autocomplete="organization" maxlength="60"></div>' +
      '<div class="skl-f skl-w"><label for="skl-message">문의 내용 <small>선택</small></label><textarea id="skl-message" name="message" maxlength="1000" placeholder="필요한 면적, 입주 시기, 통화하기 좋은 시간을 남겨 주세요."></textarea></div>' +
      '</div><div class="skl-h" aria-hidden="true"><label>비워 두세요<input type="text" name="hp" tabindex="-1" autocomplete="off"></label></div>' +
      '<div class="skl-n"><strong>개인정보 수집·이용 안내</strong><dl>' +
      "<dt>받는 곳</dt><dd>휴메인코리아</dd><dt>쓰는 목적</dt><dd>청라 SK V1 분양 상담과 방문 일정 안내</dd>" +
      "<dt>항목</dt><dd>필수 이름·연락처 / 선택 관심 공간·회사명·업종·문의 내용</dd><dt>보유 기간</dt><dd>마지막 등록일부터 1년. 삭제를 요청하시면 바로 지웁니다.</dd></dl>" +
      '<p>동의하지 않으실 수 있으며, 이 경우 온라인 등록 대신 전화 상담을 이용하실 수 있습니다. 보관 서버와 알림 처리 업체는 <a href="' + POLICY + '" target="_blank" rel="noopener">개인정보처리방침</a>에 적어 두었습니다.</p></div>' +
      '<label class="skl-c"><input type="checkbox" id="skl-consent" name="consent">개인정보 수집·이용에 동의합니다 (필수)</label>' +
      '<p class="skl-s" role="alert" hidden></p><button class="skl-b" type="submit">관심고객 등록</button></form></div>';
    var root = host.firstChild, form = root.querySelector("form"), box = root.querySelector(".skl-s"), btn = root.querySelector(".skl-b"), started = false;
    if (opt && opt.accent) root.style.setProperty("--skl-a", opt.accent);
    var F = { name: "skl-name", phone: "skl-phone", consent_privacy: "skl-consent", rrn_blocked: "skl-message" };
    function el(id) { return root.querySelector("#" + id); }
    function bad(key, message) {
      box.textContent = message || MSG[key]; box.hidden = false;
      if (F[key]) { el(F[key]).setAttribute("aria-invalid", "true"); el(F[key]).focus(); }
    }
    form.addEventListener("input", function (e) {
      e.target.removeAttribute("aria-invalid");
      if (!started) { started = true; track("lead_form_start", { form_type: "skv1_lead" }); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      box.hidden = true;
      var v = function (id) { return String(el(id).value || "").trim(); };
      var data = {
        name: v("skl-name"), phone: v("skl-phone").replace(/\D/g, ""), interest: v("skl-interest"), company: v("skl-company"), message: v("skl-message"),
        hp: form.elements.hp.value, consent_privacy: el("skl-consent").checked, consent_version: CONSENT, test: test,
        page: location.pathname, referrer: (document.referrer || "").split("?")[0].slice(0, 300), utm: utm()
      };
      if (data.name.length < 2) return bad("name");
      if (!/^0\d{8,10}$/.test(data.phone)) return bad("phone");
      if (!data.consent_privacy) return bad("consent_privacy");
      btn.disabled = true; btn.textContent = "등록하는 중";
      post(JSON.stringify(data), 1).then(function (r) {
        if (r.ok === true && r.receipt_no) {
          if (!r.test) track("generate_lead", { form_type: "skv1_lead" });
          root.innerHTML = '<div class="skl-d"><h2 tabindex="-1">관심고객 등록이 완료되었습니다</h2><p>접수번호 <strong></strong></p><p>담당자가 확인한 뒤 남겨 주신 번호로 연락드리겠습니다.</p><a class="skl-b" href="' + TEL + '">바로 전화하기 ' + PHONE + "</a></div>";
          root.querySelector("strong").textContent = r.receipt_no;
          root.querySelector("h2").focus({ preventScroll: true });
          requestAnimationFrame(function () { window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.pageYOffset - 140), behavior: "instant" }); });
          return;
        }
        btn.disabled = false; btn.textContent = "관심고객 등록";
        bad(MSG[r.reason] ? r.reason : "", MSG[r.reason] ? "" : FAIL);
      }).catch(function () { btn.disabled = false; btn.textContent = "관심고객 등록"; bad("", FAIL); });
    });
  }
  window.Skv1Lead = { mount: mount };
})();
