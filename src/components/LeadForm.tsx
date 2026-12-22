import { useEffect, useRef } from "react";

type LeadApi = { mount: (el: HTMLElement, opt?: { accent?: string }) => void };

const FALLBACK =
  '<p style="margin:0;line-height:1.6">등록 양식을 불러오고 있습니다. 보이지 않으면 <a href="tel:18333872" style="text-decoration:underline">1833-3872</a>로 전화해 주세요.</p>';

// 양식 원본은 public/lead/skv1-lead.js 하나다(3개 사이트 공용).
export function LeadForm() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const run = () => {
      const api = (window as unknown as { Skv1Lead?: LeadApi }).Skv1Lead;
      if (api && ref.current) api.mount(ref.current, { accent: "#d50613" });
    };
    const script = document.createElement("script");
    script.src = "/lead/skv1-lead.js";
    script.onload = run;
    document.body.appendChild(script);
    return () => {
      script.onload = null;
    };
  }, []);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: FALLBACK }} />;
}
