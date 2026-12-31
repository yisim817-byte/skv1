// skv1-lease-submit — 청라 SK V1 3개 사이트 임대 사전접수 (2026-12-31, 아직 배포하지 않음)
// 분양용 skv1-lead-submit 과 같은 구조다. 대장(skv1_lease)과 알림 제목만 다르다.
// 순서: 검증 → 대장 저장 → 바로 응답 → 뒤에서 운영자 카톡·메일. 알림이 실패해도 접수는 남고 /retry 로 다시 보낸다.
// 고객에게는 아무것도 보내지 않는다. 비밀값·이름·전화번호는 로그에 남기지 않는다.
const env = (k: string) => (globalThis as any).Deno.env.get(k) ?? "";
const SB_URL = env("SUPABASE_URL");
const SB_KEY = env("SUPABASE_SERVICE_ROLE_KEY");
const K2 = "xn--oi2bo8o9lax7cl5fvuh0tfgyk.store", K3 = "xn--oi2bo8o9lax7cl5fvuh0tfgyk.site";
const PROD: Record<string, string> = {
  "https://www.skv1.site": "skv1", "https://skv1.site": "skv1",
  [`https://www.${K2}`]: "store", [`https://${K2}`]: "store",
  [`https://www.${K3}`]: "site", [`https://${K3}`]: "site",
};
const PREVIEW = /^https:\/\/(cheongna-skv1-landing|cheongna-jisan-site|skv1)-[a-z0-9-]+-yisim817-6215s-projects\.vercel\.app$/;
const PROJECT: Record<string, string> = { skv1: "skv1", "cheongna-skv1-landing": "store", "cheongna-jisan-site": "site" };
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1):\d{2,5}$/;
const SITE_LABEL: Record<string, string> = { skv1: "skv1.site", store: "청라지식산업센터.store", site: "청라지식산업센터.site" };
const FLOORS = ["10층", "9층", "8층", "7층", "6층", "5층", "4층", "3층", "2층", "1층", "지하 1층", "지하 2층", "상관없음"];
const AREA = ["10평대", "20평대", "30~50평", "50~100평", "100~300평", "300평 이상", "아직 정하지 않음"];
const USE = ["제조·공장", "사무실", "창고", "라이브오피스", "상가", "아직 정하지 않음"];
const WHEN = ["3개월 안", "6개월 안", "1년 안", "아직 정하지 않음"];

function originInfo(origin: string | null) {
  if (!origin) return null;
  if (Object.hasOwn(PROD, origin)) return { site: PROD[origin], test: false };
  const m = origin.match(PREVIEW);
  if (m) return { site: PROJECT[m[1]], test: true };
  return LOCAL.test(origin) ? { site: "skv1", test: true } : null;
}
function cors(origin: string | null): Record<string, string> {
  const h: Record<string, string> = { Vary: "Origin", "Cache-Control": "no-store" };
  if (origin && originInfo(origin)) Object.assign(h, { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", "Access-Control-Max-Age": "600" });
  return h;
}
const reply = (origin: string | null, status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8" } });

async function rest(path: string, body?: unknown) {
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: AbortSignal.timeout(10000),
  });
  if (!r.ok) throw new Error(`db_http_${r.status}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
async function kv(table: string, keys: string[]): Promise<Record<string, string>> {
  const rows = await rest(`${table}?select=key,value&key=in.(${keys.join(",")})`);
  return Object.fromEntries((rows ?? []).map((x: any) => [x.key, String(x.value ?? "").trim()]));
}
const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[<>\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";
const dash = (d: string) => d.length === 11 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
  : d.startsWith("02") ? `02-${d.slice(2, -4)}-${d.slice(-4)}` : `${d.slice(0, 3)}-${d.slice(3, -4)}-${d.slice(-4)}`;
const RRN = /\d{6}\s*-?\s*[1-8]\d{6}/;
async function sha(s: string) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
function safeEqual(a: string, b: string) {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}

function parse(b: any): { error: string } | { row: Record<string, unknown> } {
  if (!b || typeof b !== "object" || Array.isArray(b)) return { error: "json" };
  if (typeof b.hp === "string" && b.hp) return { error: "rejected" };
  if ([b.name, b.company, b.biz].some((v) => typeof v === "string" && RRN.test(v))) return { error: "rrn_blocked" };
  const wishes: unknown[] = Array.isArray(b.wishes) ? b.wishes : [];
  if (wishes.length < 1 || wishes.length > 3 || wishes.some((w) => !FLOORS.includes(w as string))) return { error: "wish" };
  if (new Set(wishes).size !== wishes.length) return { error: "wish_dup" };
  if (!AREA.includes(b.area)) return { error: "area" };
  const biz = text(b.biz, 80), name = text(b.name, 20), phone = typeof b.phone === "string" ? b.phone.replace(/\D/g, "") : "";
  if (biz.length < 2) return { error: "biz" };
  if (name.length < 2) return { error: "name" };
  if (!/^0\d{8,10}$/.test(phone)) return { error: "phone" };
  if (b.consent_privacy !== true) return { error: "consent_privacy" };
  if (b.consent_notice !== true) return { error: "consent_notice" };
  const consent_version = text(b.consent_version, 40);
  if (!consent_version) return { error: "consent_version" };
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) { const v = text(b.utm?.[k], 120); if (v) utm[k] = v; }
  return { row: {
    name, phone, biz, wishes, area: b.area, company: text(b.company, 60), use: USE.includes(b.use) ? b.use : "", move_when: WHEN.includes(b.move_when) ? b.move_when : "",
    receipt_no: /^RT\d{6}-[0-9A-F]{6}$/.test(b.receipt_no) ? b.receipt_no : "",
    consent_version, consent_sms: b.consent_sms === true, page: text(b.page, 200), referrer: text(b.referrer, 300), utm,
  } };
}

// ───────── 운영자 알림
const kst = (iso: string) => new Date(new Date(iso).getTime() + 9 * 3600e3).toISOString().slice(5, 16).replace("T", " ");
const KIND: Record<string, string> = { new: "신규", changed: "조건 변경", review: "같은 번호 재접수, 전화 확인 필요(순서는 그대로)" };
function lines(l: any, reason: string): [string, string][] {
  return ([
    ["구분", KIND[reason]], ["이름", l.name], ["연락처", l.phone ? dash(l.phone) : ""], ["희망", l.wishes], ["평수", l.area], ["하는 일", l.biz],
    ["접수", kst(l.created_at)], ["번호", l.receipt_no], ["사이트", SITE_LABEL[l.site]], ["용도", l.use_type], ["회사", l.company], ["입주", l.move_when],
    ["유입", [l.utm?.utm_source, l.utm?.utm_campaign].filter(Boolean).join("/")],
  ] as [string, string][]).filter(([, v]) => v);
}
const kakaoText = (l: any, reason: string) => ["[청라 SK V1 임대 사전접수]", ...lines(l, reason).map(([k, v]) => `${k}: ${v}`)].join("\n").slice(0, 200);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendKakao(l: any, reason: string) {
  const c = await kv("arkone_kakao_cfg", ["rest_key", "refresh_token", "client_secret"]);
  if (!c.rest_key || !c.refresh_token) throw new Error("KAKAO_NOT_CONNECTED");
  const f = new URLSearchParams({ grant_type: "refresh_token", client_id: c.rest_key, refresh_token: c.refresh_token });
  if (c.client_secret) f.set("client_secret", c.client_secret);
  const form = { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" };
  const tr = await fetch("https://kauth.kakao.com/oauth/token", { method: "POST", headers: form, body: f, signal: AbortSignal.timeout(10000) });
  const tk = await tr.json().catch(() => ({}));
  if (!tr.ok || !tk.access_token) throw new Error(`KAKAO_TOKEN_${tr.status}`);
  if (tk.refresh_token) {
    // 다른 현장 알림과 같은 카카오 연결을 쓴다. 읽었던 값 그대로일 때만 바꾼다.
    await fetch(`${SB_URL}/rest/v1/arkone_kakao_cfg?key=eq.refresh_token&value=eq.${encodeURIComponent(c.refresh_token)}`, {
      method: "PATCH", headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ value: tk.refresh_token, updated_at: new Date().toISOString() }), signal: AbortSignal.timeout(10000),
    });
  }
  const sr = await fetch("https://kapi.kakao.com/v2/api/talk/memo/default/send", {
    method: "POST", headers: { ...form, Authorization: `Bearer ${tk.access_token}` },
    body: new URLSearchParams({ template_object: JSON.stringify({ object_type: "text", text: kakaoText(l, reason), link: {} }) }), signal: AbortSignal.timeout(10000),
  });
  if (!sr.ok) throw new Error(`KAKAO_SEND_${sr.status}`);
  return "kakao_memo";
}

async function sendEmail(l: any, reason: string) {
  const c = await kv("arkone_config", ["gas_mail_url", "gas_mail_secret", "prereg_email_to"]);
  if (!c.gas_mail_url || !c.prereg_email_to) throw new Error("EMAIL_NOT_CONFIGURED");
  const rows = lines(l, reason);
  const subject = `[청라 SK V1 임대 사전접수${reason === "changed" ? " · 변경" : reason === "review" ? " · 확인 필요" : ""}] ${l.name ?? ""} (${l.receipt_no})`.slice(0, 150);
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;max-width:560px"><h2 style="font-size:17px">${esc(subject)}</h2><table style="font-size:15px">` +
    rows.map(([k, v]) => `<tr><td style="padding:5px 14px 5px 0;color:#665F52;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:5px 0;font-weight:600">${esc(String(v))}</td></tr>`).join("") +
    `</table><p style="font-size:12px;color:#888">개인정보 포함. 외부 전달 금지.</p></div>`;
  const r = await fetch(c.gas_mail_url, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "manual",
    body: JSON.stringify({ secret: c.gas_mail_secret || "", to: c.prereg_email_to, subject, text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"), html }), signal: AbortSignal.timeout(30000),
  });
  let out = r;
  if (r.status >= 300 && r.status < 400) {
    const loc = r.headers.get("location");
    if (!loc) throw new Error("EMAIL_NO_LOCATION");
    out = await fetch(loc, { signal: AbortSignal.timeout(15000) });
  }
  if (!out.ok || (await out.text()).trim() !== "ok") throw new Error(`EMAIL_RESULT_${out.status}`);
  return "google_apps_script";
}

async function deliver(id: string) {
  const job = await rest("rpc/skv1_lease_msg_claim", { p_id: id });
  if (!job) return;
  const { msg } = job, lease = { ...job.lease, wishes: job.wishes };
  let status = "sent", error: string | null = null, provider: string | null = null;
  try {
    const cfg = await kv("skv1_lease_cfg", ["kakao_enabled", "email_enabled"]);
    if (lease.is_test) { status = "skipped"; error = "TEST"; }
    else if (!lease.phone) { status = "skipped"; error = "EXPIRED"; }
    else if (cfg[`${msg.channel}_enabled`] !== "true") { status = "skipped"; error = "DISABLED"; }
    else provider = msg.channel === "kakao" ? await sendKakao(lease, msg.reason) : await sendEmail(lease, msg.reason);
  } catch (e) {
    error = /^[A-Za-z0-9_]+$/.test((e as Error).message ?? "") ? (e as Error).message : "SEND_ERROR";
    status = "pending";
    console.error("[skv1-lease]", msg.channel, error);
  }
  await rest("rpc/skv1_lease_msg_finish", { p_id: id, p_status: status, p_error: error, p_provider: provider });
}
async function deliverAll(ids: string[]) { for (const id of ids) { try { await deliver(id); } catch (e) { console.error("[skv1-lease] deliver", String((e as Error).message).slice(0, 60)); } } }

async function handler(req: Request): Promise<Response> {
  const origin = req.headers.get("origin");
  if (new URL(req.url).pathname.endsWith("/retry")) {
    if (req.method !== "POST") return reply(null, 405, { ok: false });
    const c = await kv("skv1_lead_cfg", ["hook_secret"]); // 분양 재시도와 같은 비밀값을 읽기만 한다.
    if (!c.hook_secret || !safeEqual(req.headers.get("x-skv1-secret") ?? "", c.hook_secret)) return reply(null, 403, { ok: false });
    const ids = (await rest("rpc/skv1_lease_retry_due", {})) ?? [];
    await deliverAll(ids);
    return reply(null, 200, { ok: true, handled: ids.length });
  }
  const info = originInfo(origin);
  if (req.method === "OPTIONS") return new Response(null, { status: info ? 204 : 403, headers: cors(origin) });
  if (req.method !== "POST") return reply(origin, 405, { ok: false, reason: "method" });
  if (!info) return reply(origin, 403, { ok: false, reason: "origin" });
  const raw = await req.text();
  if (raw.length > 8000) return reply(origin, 413, { ok: false, reason: "too_large" });
  let body: any;
  try { body = JSON.parse(raw); } catch { return reply(origin, 400, { ok: false, reason: "json" }); }
  const parsed = parse(body);
  if ("error" in parsed) return reply(origin, 400, { ok: false, reason: parsed.error });
  try {
    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
    // 운영 주소에서도 ?lead_test=1 로 열면 시험 접수가 된다(알림 0건).
    const out = await rest("rpc/skv1_lease_submit", { p: { ...parsed.row, site: info.site, is_test: info.test || body.test === true, ip_hash: ip ? await sha(`skv1lease:${SB_KEY.slice(-16)}:${ip}`) : "" } });
    if (!out?.ok) return reply(origin, 429, { ok: false, reason: out?.reason ?? "busy" });
    if (out.jobs?.length) {
      const p = deliverAll(out.jobs), rt = (globalThis as any).EdgeRuntime;
      if (rt?.waitUntil) rt.waitUntil(p); else await p;
    }
    return reply(origin, 200, { ok: true, state: out.state, receipt_no: out.receipt_no, received_at: out.received_at, test: out.test });
  } catch (e) {
    console.error("[skv1-lease] store", String((e as Error).message).slice(0, 60));
    return reply(origin, 503, { ok: false, reason: "store" });
  }
}
(globalThis as any).Deno.serve(handler);
export {};
