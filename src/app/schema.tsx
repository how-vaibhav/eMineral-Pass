import { SITE_URL } from "@/lib/seo";

export default function SchemaMarkup() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "MineralTrack",
              url: SITE_URL,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/icon.svg`,
              },
              description:
                "MineralTrack provides digital mineral transport authorization, QR verification, and compliance tracking.",
              areaServed: {
                "@type": "Country",
                name: "India",
              },
              knowsAbout: [
                "Mineral transport authorization",
                "eForm-C",
                "Mineral pass verification",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "howvaibhav@gmail.com",
                url: `${SITE_URL}/contact`,
              },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "MineralTrack",
              publisher: {
                "@id": `${SITE_URL}/#organization`,
              },
              inLanguage: "en-IN",
            },
          ],
        }),
      }}
    />
  );
}
