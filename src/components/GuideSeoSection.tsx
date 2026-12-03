import type { FC } from "react";
import { useEffect } from "react";
import { howToConvertRgbHexBodyHtml } from "../seo/howToConvertRgbHex.mjs";
import { howToHexFromImageBodyHtml } from "../seo/howToHexFromImage.mjs";

const BODY_BY_PATH: Record<string, string> = {
  "/how-to-find-the-hex-code-of-a-color-in-an-image": howToHexFromImageBodyHtml(),
  "/how-to-convert-rgb-to-hex": howToConvertRgbHexBodyHtml(),
};

export const GuideSeoSection: FC<{ path: string }> = ({ path }) => {
  const html = BODY_BY_PATH[path];
  useEffect(() => {
    if (html) document.getElementById("seo-prerender")?.remove();
  }, [html]);

  if (!html) return null;

  return (
    <section
      className="wf-home-seo"
      aria-label="Guide"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: shared HTML with prerender script
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};