// 접수 함수의 입력 검사와 저장 요청을 가짜 DB로 확인한다. 외부로 나가는 요청은 없다.
import assert from "node:assert";
let handler; const calls = [];
globalThis.Deno = { env: { get: (k) => ({ SUPABASE_URL: "http://db", SUPABASE_SERVICE_ROLE_KEY: "x".repeat(20) })[k] }, serve: (h) => (handler = h) };
globalThis.fetch = async (u, o) => { calls.push([String(u), o?.body && JSON.parse(o.body)]); return new Response(JSON.stringify({ ok: true, state: "new", receipt_no: "RT270101-ABCDEF", received_at: "2027-01-01T00:00:00Z", test: true, jobs: [] })); };
await import("../functions/skv1-lease-submit/index.ts");
const good = { name: "홍길동", phone: "010-0000-0000", wishes: ["3층", "9층"], area: "30~50평", biz: "부품 조립", consent_privacy: true, consent_notice: true, consent_version: "v" };
const send = async (b, origin = "https://www.skv1.site") => { const r = await handler(new Request("http://f/skv1-lease-submit", { method: "POST", headers: { origin }, body: JSON.stringify(b) })); return [r.status, await r.json()]; };
let [s, j] = await send(good); assert.equal(s, 200); assert.equal(j.state, "new"); assert.equal(calls[0][1].p.site, "skv1"); assert.equal(calls[0][1].p.is_test, false);
await send(good, "https://cheongna-jisan-site-abc-yisim817-6215s-projects.vercel.app"); assert.equal(calls[1][1].p.site, "site"); assert.equal(calls[1][1].p.is_test, true);
for (const [k, v, e] of [["wishes", [], "wish"], ["wishes", ["3층", "3층"], "wish_dup"], ["wishes", ["99층"], "wish"], ["area", "x", "area"], ["biz", "", "biz"], ["biz", "900101-1234567", "rrn_blocked"], ["consent_notice", false, "consent_notice"], ["consent_privacy", false, "consent_privacy"], ["phone", "1", "phone"], ["hp", "bot", "rejected"]])
  assert.equal((await send({ ...good, [k]: v }))[1].reason, e, k);
// 팝업에서 이름·연락처만 남긴 등록: 양식이 비운 항목을 기본값으로 채워 보낸다.
[s, j] = await send({ name: "홍길동", phone: "010-0000-0000", company: "", biz: "상담 때 확인", wishes: ["상관없음"], area: "아직 정하지 않음", use: "", move_when: "", consent_privacy: true, consent_notice: true, consent_sms: false, consent_version: "LEASE-2026-12-31-v2" }); assert.equal(s, 200); assert.deepEqual(calls[2][1].p.wishes, ["상관없음"]);
assert.equal((await send(good, "https://evil.example"))[0], 403); assert.equal(calls.length, 3);
console.log("PASS");
