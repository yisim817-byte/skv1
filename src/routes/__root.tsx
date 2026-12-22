import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SITE_DESCRIPTION, SITE_JSON_LD, SITE_TITLE } from "@/lib/site-data";
import appCss from "../styles.css?url";

// 방문 측정(GA4). 운영 주소에서만 켠다. 전화 버튼은 phone_click 으로 남긴다. 이름·연락처는 보내지 않는다.
const GA4_ID = "G-XJQLMRP61W";
const GA4_SNIPPET = `(function(){var h=location.hostname;if(h!=="www.skv1.site"&&h!=="skv1.site")return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${GA4_ID}");
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}";document.head.appendChild(s);
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');if(a)gtag("event","phone_click",{page_path:location.pathname})},true)})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "naver-site-verification", content: "1cf19d6134c13c55a96fcf80255b72ba696f4b98" },
      { name: "msvalidate.01", content: "1CA8C4AC579A0BA4C40BC37CD046AC48" },
      { title: SITE_TITLE },
      {
        name: "description",
        content: SITE_DESCRIPTION,
      },
      { name: "theme-color", content: "#111111" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      // R103 D4: 기존 favicon.svg를 그대로 변환한 /favicon.ico(16·32·48)·/apple-touch-icon.png(180)·/site.webmanifest
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "alternate", type: "application/rss+xml", title: "청라 SK V1", href: "https://www.skv1.site/rss.xml" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://cdn.jsdelivr.net" },
      { rel: "preload", as: "style", href: "https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@2.0/nanumsquare.css" },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@2.0/nanumsquare.css" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(SITE_JSON_LD),
      },
      { children: GA4_SNIPPET },
      // 분양조건 팝업(3개 사이트 공용 단일 원장). 문구·수치·만료일은 public/popup/skv1-popup.js 의 CONFIG에서만 수정.
      // 청라지식산업센터.store / .site 는 https://www.skv1.site/popup/skv1-popup.js 를 그대로 불러간다.
      { src: "/popup/skv1-popup.js", defer: true },
    ],
  }),
  component: () => (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
