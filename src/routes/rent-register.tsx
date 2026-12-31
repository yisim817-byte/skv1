import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/LeadForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/rent-register")({
  head: () => ({
    meta: [
      { title: "임대 사전고객 등록 | 청라 SK V1" },
      { name: "description", content: "청라 SK V1 임대를 찾는 기업의 원하는 평수와 층을 미리 받습니다. 담당자가 확인한 뒤 연락드립니다." },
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
        <h1>임대 사전고객 등록</h1>
        <p className="lead-page-intro">
          원하는 평수와 층을 남겨 주시면 담당자가 확인한 뒤 연락드립니다. 임대 대상 호실, 보증금, 월 임대료, 입주
          시기는 아직 정해지지 않았으며 정해지면 등록하신 번호로 안내합니다. 바로 통화하시려면{" "}
          <a href="tel:18333872">1833-3872</a>로 전화해 주세요.
        </p>
        <LeadForm kind="rent" />
      </main>
      <SiteFooter lead={false} />
    </div>
  );
}
