"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { CookieBanner, useConsent } from "@/components/CookieBanner";
import { MetaToast } from "@/components/MetaToast";
import { MetaBanner } from "@/components/MetaBanner";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const { consented, ready, accept, reject } = useConsent();
  const pathname = usePathname();
  const locale = pathname.startsWith("/es") ? "es" : "en";

  // Delegated engagement events for the few meaningful actions on the site:
  // outbound citations, dataset downloads and opening a random pattern.
  useEffect(() => {
    if (!ready || consented !== true) return;

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!href) return;

      if (href.startsWith("http") && !href.startsWith(window.location.origin)) {
        try {
          trackEvent("outbound_click", {
            link_url: href,
            link_domain: new URL(href).hostname,
          });
        } catch {
          /* ignore malformed URLs */
        }
        return;
      }

      if (href === "/dataset.json") {
        trackEvent("dataset_download", { file: "dataset.json" });
      } else if (/^\/(es\/)?random\/?$/.test(href)) {
        trackEvent("random_pattern");
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [ready, consented]);

  return (
    <>
      {ready && consented === true && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
      )}
      {ready && consented === true && (
        <Script id="gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', { cookie_flags: 'samesite=lax;secure' });
          `}
        </Script>
      )}

      <MetaBanner locale={locale} />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>

      <CookieBanner
        locale={locale}
        visible={ready && consented === null}
        onAccept={accept}
        onReject={reject}
      />
      <MetaToast locale={locale} />
    </>
  );
}
