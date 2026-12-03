import type { FC } from "react";
import { Link } from "react-router-dom";
import { GuideSeoSection } from "../components/GuideSeoSection";
import { Picker } from "../components/Picker";
import { ImageColorPicker } from "../components/ImageColorPicker";
import { pageForPath } from "../seo/pages";

const LONG_FORM_GUIDES = new Set([
  "/how-to-find-the-hex-code-of-a-color-in-an-image",
  "/how-to-convert-rgb-to-hex",
]);

export const GuidePage: FC<{ path: string }> = ({ path }) => {
  const page = pageForPath(path);
  const isLongForm = LONG_FORM_GUIDES.has(path);
  const showImagePicker =
    path === "/color-picker-from-image" ||
    path === "/how-to-find-the-hex-code-of-a-color-in-an-image";

  return (
    <article className="wf-guide">
      {!isLongForm && page.faq.length > 0 ? (
        <section className="wf-faq" aria-label="FAQ">
          <h2 className="visually-hidden">FAQ</h2>
          {page.faq.map((f) => (
            <div key={f.q} className="wf-faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      ) : null}
      {showImagePicker ? (
        <>
          <ImageColorPicker />
          <p className="wf-guide-note">
            Sampled colors sync with the main picker below.{" "}
            <Link to="/">Open full picker</Link>.
          </p>
        </>
      ) : null}
      <form onSubmit={(e) => e.preventDefault()}>
        <Picker />
      </form>
      <GuideSeoSection path={path} />
    </article>
  );
};