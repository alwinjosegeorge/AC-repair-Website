import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { FloatingActions } from "../components/FloatingActions";
import {
  captureTrackingParams,
  getTrackingConfig,
  DEFAULT_TRACKING_CONFIG,
  pushDataLayer,
} from "../lib/tracking";
import { pingDatabaseKeepAlive } from "../lib/db";
import { ORGANIZATION_JSON_LD } from "../lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "EGS INDIA | Expert Goods & Services — AC Service & HVAC Solutions" },
      {
        name: "description",
        content:
          "EGS INDIA (Expert Goods & Services) — Certified AC service, repair, installation, AMC & commercial VRV/VRF HVAC solutions across Kerala, Chennai & South India. 90-min arrival & 30-day warranty.",
      },
      {
        name: "keywords",
        content:
          "EGS INDIA, EGS India, Expert Goods and Services, egsindia.in, AC service Kerala, AC repair Kochi, AC repair Kollam, AC service Trivandrum, AC deep jet cleaning, HVAC solutions South India",
      },
      { name: "author", content: "EGS INDIA — Expert Goods & Services" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "geo.region", content: "IN-KL" },
      { name: "geo.placename", content: "Kollam, Kochi, Thiruvananthapuram, Kerala" },
      // Google Search Console Site Verification Meta Tag
      {
        name: "google-site-verification",
        content: DEFAULT_TRACKING_CONFIG.gscVerification,
      },
      { property: "og:site_name", content: "EGS INDIA — Expert Goods & Services" },
      { property: "og:locale", content: "en_IN" },
      {
        property: "og:title",
        content: "EGS INDIA | Expert Goods & Services — AC Service & HVAC Solutions",
      },
      {
        property: "og:description",
        content:
          "EGS INDIA (Expert Goods & Services) — Certified AC service, repair, installation, AMC & commercial HVAC solutions across Kerala & South India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.egsindia.in" },
      { property: "og:image", content: "https://www.egsindia.in/og-image.png" },
      { property: "og:image:secure_url", content: "https://www.egsindia.in/og-image.png" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "EGS INDIA - HVAC Engineering & Doorstep AC Solutions" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "EGS INDIA | Expert Goods & Services — AC Service & HVAC Solutions",
      },
      {
        name: "twitter:description",
        content:
          "EGS INDIA (Expert Goods & Services) — Certified AC service, repair, installation, AMC & commercial HVAC solutions across Kerala & South India.",
      },
      { name: "twitter:image", content: "https://www.egsindia.in/og-image.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/logo-only.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const gtmId = DEFAULT_TRACKING_CONFIG.gtmId;
  const ga4Id = DEFAULT_TRACKING_CONFIG.ga4MeasurementId;
  const gAdsId = DEFAULT_TRACKING_CONFIG.googleAdsId;
  const metaPixelId = DEFAULT_TRACKING_CONFIG.metaPixelId;

  return (
    <html lang="en">
      <head>
        <HeadContent />

        {/* Structured Data (JSON-LD) for Google Search Knowledge Graph & Local SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />

        {/* 1. Google Tag Manager - Pre-init dataLayer */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ga4Id}', { send_page_view: false });
gtag('config', '${gAdsId}');`,
          }}
        />

        {/* 2. Google Tag Manager Main Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
          }}
        />

        {/* 3. Meta Pixel Main Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Meta Pixel (noscript fallback) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useRouterState({ select: (s) => s.location });

  useEffect(() => {
    captureTrackingParams();
  }, []);

  // Pre-warm Neon serverless database in the background when visitor arrives
  // Eliminates cold-start latency so booking submissions and queries are instantaneous
  useEffect(() => {
    if (typeof window === "undefined") return;
    const warmDb = () => {
      pingDatabaseKeepAlive().catch(() => {});
    };
    if ("requestIdleCallback" in window) {
      (window as any).requestIdleCallback(warmDb, { timeout: 3500 });
    } else {
      setTimeout(warmDb, 1500);
    }
  }, []);

  useEffect(() => {
    // Dispatch page view to dataLayer, GA4 & Meta Pixel on route change
    pushDataLayer("page_view", {
      page_path: location.pathname,
      page_search: location.searchStr,
      page_title: typeof document !== "undefined" ? document.title : "EGS INDIA",
    });
  }, [location.pathname, location.searchStr]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <FloatingActions />
    </QueryClientProvider>
  );
}

