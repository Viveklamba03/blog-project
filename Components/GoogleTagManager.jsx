"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TJ2Q4449";

function enabled(pathname) {
  return process.env.NODE_ENV === "production" && GTM_ID && !pathname?.startsWith("/admin");
}

/** Google Tag Manager container. Production only, and never on the admin dashboard. */
export default function GoogleTagManager() {
  const pathname = usePathname();
  if (!enabled(pathname)) return null;

  return (
    <Script id="google-tag-manager" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`}
    </Script>
  );
}

/** Fallback for visitors with JavaScript disabled; render as the first child of <body>. */
export function GoogleTagManagerNoScript() {
  if (process.env.NODE_ENV !== "production" || !GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
