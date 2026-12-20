"use client";

import Script from "next/script";
import { Suspense, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  canUseMetaPixel,
  flushPendingMetaPixelEvents,
  getMetaPixelId,
  subscribeMetaPixelState,
  trackMetaPageView,
} from "@/lib/metaPixel";

function MetaPixelRouteTracker({ enabled }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedRouteRef = useRef(null);

  const search = searchParams?.toString() ?? "";
  const routeKey = search ? `${pathname}?${search}` : pathname;

  useEffect(() => {
    if (!enabled) {
      lastTrackedRouteRef.current = null;
      return;
    }

    if (!routeKey || lastTrackedRouteRef.current === routeKey) {
      return;
    }

    lastTrackedRouteRef.current = routeKey;
    trackMetaPageView();
  }, [enabled, routeKey]);

  return null;
}

export default function MetaPixel() {
  const pixelId = getMetaPixelId();
  const enabled = useSyncExternalStore(
    subscribeMetaPixelState,
    canUseMetaPixel,
    () => false
  );

  useEffect(() => {
    if (!enabled) return undefined;

    const handleReady = () => {
      flushPendingMetaPixelEvents();
    };

    window.addEventListener("dialdaur:meta-pixel-ready", handleReady);

    if (typeof window.fbq === "function") {
      flushPendingMetaPixelEvents();
    }

    return () => {
      window.removeEventListener("dialdaur:meta-pixel-ready", handleReady);
    };
  }, [enabled]);

  if (!enabled || !pixelId) {
    return null;
  }

  return (
    <>
      <Script id="meta-pixel-init" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window,document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          window.fbq.disablePushState = true;
          if (window.__dialdaurMetaPixelInitializedId !== ${JSON.stringify(pixelId)}) {
            window.fbq('init', ${JSON.stringify(pixelId)});
            window.__dialdaurMetaPixelInitializedId = ${JSON.stringify(pixelId)};
          }
          window.dispatchEvent(new Event('dialdaur:meta-pixel-ready'));
        `}
      </Script>

      <Suspense fallback={null}>
        <MetaPixelRouteTracker enabled={enabled} />
      </Suspense>
    </>
  );
}
