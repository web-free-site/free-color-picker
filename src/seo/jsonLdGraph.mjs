import { SITE_HOST } from "./siteConstants.mjs";

/**
 * @param {object} page
 * @param {string} page.path
 * @param {string} page.title
 * @param {string} page.description
 * @param {string} [page.h1]
 * @param {string} page.kind
 * @param {{ q: string, a: string }[]} [page.faq]
 * @param {{ name: string, text: string }[]} [page.howToSteps]
 */
export function buildJsonLdGraph(page) {
  const url = page.path === "/" ? `${SITE_HOST}/` : `${SITE_HOST}${page.path}`;
  const graph = [
    {
      "@type": "WebApplication",
      name: "Free Color Picker",
      url,
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: "en",
    },
  ];

  if (page.kind === "guide" && page.h1 && page.howToSteps?.length) {
    graph.push({
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      inLanguage: "en",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: { "@type": "Organization", name: "web-free.site" },
    });
    graph.push({
      "@type": "HowTo",
      name: page.h1,
      description: page.description,
      step: page.howToSteps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}