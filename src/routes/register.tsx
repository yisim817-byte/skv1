import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "관심고객 등록 | 청라 SK V1" },
      { name: "description", content: "청라 SK V1 분양 상담을 원하시면 이름과 연락처를 남겨 주세요. 담당자가 확인한 뒤 연락드립니다." },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: "https://www.skv1.site/register" }],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <div className="sub-page">
      <SiteHeader tone="sub" />
      <main className="lead-page">
        <h1>관심고객 등록</h1>
        <p className="lead-page-intro">
          이름과 연락처를 남겨 주시면 담당자가 확인한 뒤 연락드립니다. 바로 통화하시려면{" "}
          <a href="tel:18333872">1833-3872</a>로 전화해 주세요.
        </p>
        <LeadForm />
      </main>
      <SiteFooter lead={false} />
    </div>
  );
}
