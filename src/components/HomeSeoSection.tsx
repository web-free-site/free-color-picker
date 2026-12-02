import type { FC } from "react";
import { useEffect } from "react";
import { homeSeoBodyHtml } from "../seo/homeSeoData.mjs";

export const HomeSeoSection: FC = () => {
  useEffect(() => {
    document.getElementById("seo-prerender")?.remove();
  }, []);

  return (
    <section
      className="wf-home-seo"
      aria-label="About this color picker"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: shared HTML with prerender script
      dangerouslySetInnerHTML={{ __html: homeSeoBodyHtml() }}
    />
  );
};