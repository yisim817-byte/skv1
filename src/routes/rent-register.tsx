import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/rent-register")({
  head: () => ({
    meta: [
      { title: "임대 사전접수 | 청라 SK V1" },
      { name: "description", content: "청라 SK V1에 빌려서 입주할 기업의 희망 층과 평수를 미리 받습니다. 임대가 정해지면 접수한 순서대로 먼저 안내합니다." },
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
        <h1>임대 사전접수</h1>
        <p className="lead-page-intro">
          희망 층을 3순위까지 남겨 주시면 접수 시각을 기록하고, 임대가 정해지면 접수한 순서대로 먼저 안내합니다. 임대 대상
          호실, 보증금, 월 임대료, 입주 시기는 아직 정해지지 않았으며 접수가 배정이나 계약을 뜻하지는 않습니다. 바로 통화하시려면{" "}
          <a href="tel:18333872">1833-3872</a>로 전화해 주세요.
        </p>
        <LeadForm kind="rent" />
      </main>
      <SiteFooter lead={false} />
    </div>
  );
}
