import { PRIVACY_URL } from "@/lib/site-data";
import { Img } from "./Img";

export function SiteFooter({ lead = true }: { lead?: boolean }) {
  return (
    <>
    {lead ? (
      <section className="lead-band">
        <div className="lead-band-inner">
          <p>
            <strong>통화가 어려우시면 연락처를 남겨 주세요</strong>
            <span>담당자가 확인한 뒤 연락드립니다.</span>
          </p>
          <div className="lead-band-btns">
            <a href="/rent-register">임대 사전 고객등록</a>
            <a href="/register">관심고객 등록</a>
          </div>
        </div>
      </section>
    ) : null}
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-desc">
          혁신적인 직선형 드라이브인을 갖춘
          <br />
          청라 비즈니스 캠퍼스
        </p>
        <div className="footer-logo-box">
          <Img
            className="footer-logo"
            src="/skv1/assets/images/common/footer-logo-white.png"
            alt="청라 SK V1"
          />
          <Img className="sigong" src="/skv1/assets/images/common/sigong.png" alt="청라 SK V1 시행 교보자산신탁·시공 SK에코플랜트 로고" />
        </div>
        <ul className="footer-address">
          <li>현장 : 인천광역시 서해구 파랑로 451</li>
          <li>지식산업센터 : 574호실</li>
          <li>분양창고 : 26호실</li>
          <li>근린생활시설 : 46호실</li>
        </ul>
        <p className="footer-info">
          인천광역시 서해구(구 서구) 청라동 202-2 지산, 공장 및 근생 신축사 / 교보자산신탁(주) / 사업자번호 :
          205-59-00603
        </p>
        <ul className="footer-notes">
          <li>
            본 홈페이지에 사용된 CG, 이미지 및 영상은 소비자의 이해를 돕기 위해 제작된 것으로 실제와
            차이가 있을 수 있습니다.
          </li>
          <li>
            개발사업과 관련된 사항은 지자체 및 개발주체, 관계기관의 사정에 따라 변경 또는 취소될 수
            있으며, 당사와는 무관합니다.
          </li>
        </ul>
        <p className="footer-info">본 사이트는 SK 및 시행·시공사의 공식 홈페이지가 아닙니다.</p>
        <p className="footer-copy">© HUMANE KOREA</p>
        <p className="footer-info">
          상세 검토 자료: <a href="https://www.xn--oi2bo8o9lax7cl5fvuh0tfgyk.store/">청라지식산업센터.store</a>
        </p>
        <div className="footer-btn-box">
          <a href={PRIVACY_URL} target="_blank" rel="noreferrer">
            개인정보처리방침
          </a>
        </div>
      </div>
    </footer>
    </>
  );
}
