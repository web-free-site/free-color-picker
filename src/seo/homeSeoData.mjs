/** Shared homepage SEO copy — imported by Vite (React) and prerender-pages.mjs */

export const HOME_H1 =
  "Free Color Picker — HEX, RGB, HSL, HSV, HWB &amp; OKLCH Color Codes Online";

export const HOME_FAQ = [
  {
    q: "Is this color picker free to use?",
    a: "Yes. Free Color Picker runs entirely in your browser. There is no sign-up, download, or paid tier. You can pick colors, convert between formats, and copy codes as often as you like.",
  },
  {
    q: "Which color formats does the picker support?",
    a: "The tool supports HEX, RGB, HSL, HSV, HWB, and OKLCH. Each format has its own sliders and text field. Alpha transparency is available on supported models when your browser can display it.",
  },
  {
    q: "Are my colors or images sent to a server?",
    a: "No. Color math and image sampling use client-side APIs only. Your palette may be saved in local storage on this device for convenience, but colors are not uploaded for conversion or storage on our servers.",
  },
  {
    q: "How do I copy a color code for CSS or design tools?",
    a: "Use the copy button beside any format field after you choose a color. You can also select the text manually. HEX and other syntax update live as you move sliders or paste a value.",
  },
  {
    q: "Can I pick a color from a photo?",
    a: "Yes. Open the Color picker from image page, upload a picture from your device, and click a pixel. The sampled color syncs with the main picker so you can copy HEX, RGB, and other formats.",
  },
];

/** Visible homepage SEO body (no h1 — the app header owns the single h1 when JS runs). */
export function homeSeoBodyHtml() {
  return `
<h2>What this free online color picker does</h2>
<p>Free Color Picker helps you choose a color, preview it instantly, and copy the codes you need for CSS, design files, and documentation. You can drag sliders, type into validated fields, or paste a value in one format and see every other supported format update together. Conversions use the <strong>culori</strong> library in the browser, so nothing is sent to a remote API.</p>
<p>Beyond a single swatch, you can show or hide color models (HSL, HSV, HWB, RGB, and OKLCH), enter a HEX code directly on the preview swatch, and share a link: the page URL hash can store your current color, including OKLCH precision when that model is active. A local palette section lets you save up to twelve swatches on this device and export them as CSS custom properties or JSON.</p>

<h2>How to use the color picker</h2>
<ol>
  <li>Open the homepage and adjust any visible slider, or click a format tab to reveal HSL, HSV, HWB, RGB, or OKLCH controls.</li>
  <li>Watch the large swatch update. Type or paste into the HEX field on the swatch, or into any format&apos;s text input; invalid values are caught by built-in pattern validation.</li>
  <li>Press the copy button next to a format field to copy that exact string to your clipboard.</li>
  <li>Optional: add the current HEX to the local palette, then copy the generated CSS or JSON block for your project.</li>
  <li>Optional: visit the <a href="/color-picker-from-image">color picker from image</a> guide to sample pixels from your own photo without uploading the file to a server.</li>
</ol>

<h2>Supported color formats explained</h2>
<h3>HEX (hexadecimal)</h3>
<p>Six digits (plus optional alpha) after <code>#</code> describe red, green, and blue in base 16, for example <code>#3366FF</code>. HEX is the default shorthand in many design tools and in CSS.</p>
<h3>RGB and RGBA</h3>
<p>Red, green, and blue channels run from 0 to 255, with an optional alpha between 0 and 1. RGB maps directly to screen pixels and is easy to read in devtools.</p>
<h3>HSL and HSLA</h3>
<p>Hue is a degree on the color wheel (0–360), with saturation and lightness as percentages. Designers often prefer HSL when adjusting brightness without shifting hue.</p>
<h3>HSV (HSB)</h3>
<p>Similar to HSL but uses <strong>value</strong> instead of lightness, which matches how some graphics apps label the control. HSV sliders are available alongside HSL when enabled.</p>
<h3>HWB</h3>
<p>Hue, whiteness, and blackness describe a color in a way that can be intuitive for mixing white and black into a base hue. HWB appears in modern CSS and is supported here with the same live preview as other models.</p>
<h3>OKLCH</h3>
<p>OKLCH is a perceptual space: lightness, chroma, and hue can produce wide-gamut colors beyond classic sRGB. The swatch can indicate when a color falls outside sRGB or display-P3, so you know if a CSS fallback might differ on some screens.</p>

<h2>Practical tips for web design and CSS</h2>
<p>When you pick text and background pairs, aim for strong luminance contrast so body copy stays readable; WCAG suggests at least 4.5:1 for normal text and 3:1 for large text. Use HSL or OKLCH lightness as a quick sanity check, then verify contrast in your design tool or browser accessibility panel before shipping.</p>
<p>For CSS, paste HEX or modern <code>oklch()</code> syntax directly into stylesheets. If you export the local palette, you receive a ready-made <code>:root</code> block of custom properties. Pasting a different format into any input often auto-detects the model so wide-gamut OKLCH values are not crushed by accidental RGB rounding.</p>

<h2>Privacy and how data is handled</h2>
<p>The picker, converters, and palette run locally in your browser. Image sampling on the image guide page uses a canvas on your device only. We do not require an account to use the tool. Like other pages on this site, analytics or advertising scripts may load according to our <a href="/privacy">privacy policy</a>; those are separate from color processing, which stays on your machine.</p>

<h2>More tools and pages on this site</h2>
<p>Explore focused guides: <a href="/hex-color-picker">HEX color picker</a>, <a href="/color-picker-from-image">pick a color from an image</a>, <a href="/rgb-to-hex">RGB to HEX converter</a>, <a href="/how-to-find-the-hex-code-of-a-color-in-an-image">how to find HEX in an image</a>, and <a href="/how-to-convert-rgb-to-hex">how to convert RGB to HEX</a>. Legal and contact pages include <a href="/about">about</a>, <a href="/terms">terms</a>, and <a href="/contact">contact</a>. Free Color Picker is part of the <a href="https://web-free.site/">web-free.site</a> collection of browser-based tools.</p>

<section class="wf-faq" aria-label="Frequently asked questions">
<h2>Frequently asked questions</h2>
${HOME_FAQ.map(
    (f) => `<div class="wf-faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`,
  ).join("\n")}
</section>
`.trim();
}

/** Full static block for dist/index.html: includes the lone h1 for no-JS crawlers. */
export function homeSeoPrerenderHtml() {
  return `<h1>${HOME_H1}</h1>\n${homeSeoBodyHtml()}`;
}