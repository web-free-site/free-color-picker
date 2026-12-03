import type { FC } from "react";
import type { SeoPage } from "../seo/pages";
import { buildJsonLdGraph } from "../seo/jsonLdGraph.mjs";

interface Props {
  page: SeoPage;
}

export const JsonLd: FC<Props> = ({ page }) => {
  const data = buildJsonLdGraph(page);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
};