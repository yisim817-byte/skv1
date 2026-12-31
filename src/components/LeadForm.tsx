import { useEffect, useRef } from "react";

type LeadKind = "sale" | "rent";
type LeadApi = { mount: (el: HTMLElement, opt?: { accent?: string }) => void };

const FALLBACK =
  '<p style="margin:0;line-height:1.6">등록 양식을 불러오고 있습니다. 보이지 않으면 <a href="tel:18333872" style="text-decoration:underline">1833-3872</a>로 전화해 주세요.</p>';

// 양식 원본은 public/lead 의 skv1-lead.js(분양 관심고객)와 skv1-lease.js(임대 사전 고객등록)다(3개 사이트 공용).
export function LeadForm({ kind = "sale" }: { kind?: LeadKind }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const run = () => {
      const api = (window as unknown as Record<string, LeadApi | undefined>)[kind === "rent" ? "Skv1Lease" : "Skv1Lead"];
      if (api && ref.current) api.mount(ref.current, { accent: "#d50613" });
    };
    const script = document.createElement("script");
    script.src = kind === "rent" ? "/lead/skv1-lease.js" : "/lead/skv1-lead.js";
    script.onload = run;
    document.body.appendChild(script);
    return () => {
      script.onload = null;
    };
  }, [kind]);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: FALLBACK }} />;
}
