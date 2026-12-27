import { site } from "@/content/site";

const profiles = [site.social.instagram, site.social.linkedin].filter(Boolean);

// Business details for search engines (schema.org), shown on the home page. Confirmed facts only:
// add the registered name, address and phone here once the business publishes them.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
      description: site.description,
      email: site.contactEmail,
      areaServed: { "@type": "Country", name: "India" },
      ...(site.phoneNumber ? { telephone: site.phoneNumber } : {}),
      ...(profiles.length > 0 ? { sameAs: profiles } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};
