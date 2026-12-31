import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/rent-register")({
  head: () => ({
    meta: [
      { title: "임대 사전 고객등록 | 청라 SK V1" },
      { name: "description", content: "청라 SK V1 임대를 찾는 기업의 사전 고객등록입니다. 임대 호실이 확정되면 등록순으로 선호 호실을 먼저 안내드립니다." },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: "https://www.skv1.site/rent-register" }],
  }),
  component: RentRegisterPage,
});

function RentRegisterPage() {
  return (
    <div className="sub-page">
      <SiteHeader tone="sub" />
      <main className="lead-page">
        <h1>임대 사전 고객등록</h1>
        <p className="lead-page-intro">
          이름과 연락처를 남겨 주시면 임대 호실이 확정되는 대로 등록순으로 선호 호실을 먼저 안내드립니다. 바로 통화하시려면{" "}
          <a href="tel:18333872">1833-3872</a>로 전화해 주세요.
        </p>
        <LeadForm kind="rent" />
      </main>
      <SiteFooter lead={false} />
    </div>
  );
}
