export const SITE_URL = "https://www.egsindia.in";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const LOCAL_SEO_KEYWORDS = [
  "EGS INDIA",
  "EGS India",
  "Expert Goods and Services",
  "egsindia.in",
  "kochi ac repairing",
  "kochi ac repair",
  "ac repair kochi",
  "ac service kochi",
  "ac mechanic kochi",
  "ac repairing ernakulam",
  "ac service ernakulam",
  "kollam ac repairing",
  "ac repair kollam",
  "ac service kollam",
  "trivandrum ac repairing",
  "ac repair trivandrum",
  "ac service thiruvananthapuram",
  "thrissur ac repairing",
  "ac repair thrissur",
  "kottayam ac repair",
  "alappuzha ac repair",
  "kozhikode ac repair",
  "calicut ac service",
  "kerala ac repair",
  "ac service near me",
  "ac repair near me",
  "split ac repair kochi",
  "inverter ac repair kerala",
  "ac gas filling kochi",
  "ac jet cleaning kochi",
  "ac water leakage repair",
  "ac installation kochi",
  "commercial hvac kerala",
  "chennai ac repair",
  "bangalore ac repair",
].join(", ");

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  ogImage?: string;
}

export function buildSeoHead({
  title,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
}: SeoConfig) {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { property: "og:site_name", content: "EGS INDIA — Expert Goods & Services" },
    { property: "og:locale", content: "en_IN" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonicalUrl },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    { property: "og:image:secure_url", content: ogImage },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];

  if (keywords) {
    meta.push({ name: "keywords", content: keywords });
  }

  return {
    meta,
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "EGS INDIA",
      alternateName: [
        "EGS India",
        "Expert Goods & Services",
        "Expert Goods and Services India",
        "egsindia.in",
      ],
      inLanguage: "en-IN",
    },
    {
      "@type": "HVACBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: "EGS INDIA — Expert Goods & Services",
      alternateName: ["EGS INDIA", "EGS India", "Expert Goods & Services"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo-full.png`,
      image: DEFAULT_OG_IMAGE,
      description:
        "EGS INDIA (Expert Goods & Services) is South India's trusted AC service, repair, installation, AMC, and commercial VRV/VRF HVAC engineering partner across Kerala, Tamil Nadu, and Karnataka.",
      telephone: "+91-98956-88833",
      email: "info@egsindia.in",
      foundingDate: "2015",
      priceRange: "₹649 - ₹50000",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kollam",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Kollam" },
        { "@type": "City", name: "Thiruvananthapuram" },
        { "@type": "City", name: "Kochi" },
        { "@type": "City", name: "Ernakulam" },
        { "@type": "City", name: "Thrissur" },
        { "@type": "City", name: "Alappuzha" },
        { "@type": "City", name: "Kottayam" },
        { "@type": "City", name: "Kozhikode" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Bangalore" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "22:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AC & HVAC Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AC Deep Jet Service",
              url: `${SITE_URL}/services/ac-service`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AC Repair & Gas Charging",
              url: `${SITE_URL}/services/ac-repair`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AC Installation & Uninstallation",
              url: `${SITE_URL}/services/ac-installation`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Annual Maintenance Contract (AMC)",
              url: `${SITE_URL}/services/ac-amc`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Commercial VRV/VRF & Chiller HVAC",
              url: `${SITE_URL}/services/commercial-hvac`,
            },
          },
        ],
      },
    },
  ],
};
