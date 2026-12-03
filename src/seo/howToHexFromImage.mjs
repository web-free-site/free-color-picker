/** Long-form SEO for /how-to-find-the-hex-code-of-a-color-in-an-image */

export const HOWTO_HEX_IMAGE_H1 = "How to find the HEX code of a color in an image";

export const HOWTO_HEX_IMAGE_FAQ = [
  {
    q: "Can I get a HEX code from a screenshot without uploading it to a server?",
    a: "Yes. Free Color Picker loads your image in the browser, draws it on a local canvas, and reads the pixel you click. The file never leaves your device.",
  },
  {
    q: "What HEX format does the image picker show?",
    a: "Sampled colors appear as uppercase #RRGGBB by default. If the pixel has transparency, an eight-digit #RRGGBBAA code can be shown when alpha is below 1.",
  },
  {
    q: "Why does my sampled HEX look slightly different on another monitor?",
    a: "Screens vary in calibration and color profile. The tool reports the exact pixel values in the file you opened; your display translates those bytes to light.",
  },
  {
    q: "Can I copy RGB or HSL after picking from a photo?",
    a: "Yes. The sampled color syncs with the main picker below the canvas so you can copy HEX, RGB, HSL, HSV, HWB, or OKLCH using the format tabs and copy buttons.",
  },
];

export const HOWTO_HEX_IMAGE_STEPS = [
  {
    name: "Open the image color guide",
    text: "Go to the color picker from image page or use the image section on this how-to page.",
  },
  {
    name: "Choose a file from your device",
    text: "Click Choose image file and select JPEG, PNG, WebP, GIF, or another image format your browser supports.",
  },
  {
    name: "Click the pixel you care about",
    text: "After the preview loads, click the spot on the canvas. The tool reads that pixel with the canvas API and shows the HEX and RGB values.",
  },
  {
    name: "Copy HEX from the synced picker",
    text: "Use the hex field on the color swatch or the copy button next to the HEX output to paste into CSS or design software.",
  },
];

export function howToHexFromImageBodyHtml() {
  return `
<h2>Why designers need HEX codes from photos</h2>
<p>Brand guidelines, UI mockups, and social graphics often start as raster images. You might need to match a logo blue from a PNG, sample a highlight color from a product photo, or grab the exact shade behind text in a screenshot. HEX (hexadecimal) is the shorthand most CSS files and design tools expect: six digits after <code>#</code> that encode red, green, and blue channels.</p>
<p>Eyeballing colors or guessing from a color wheel wastes time and drifts from the source. Sampling the pixel gives you the same numbers the image file stores, which you can paste into stylesheets, Figma variables, or documentation.</p>

<h2>What Free Color Picker does in your browser</h2>
<p>This site does not upload your picture for analysis. When you pick a file, the browser creates a local object URL, loads the image into memory, and draws it onto an HTML canvas scaled to fit the page (up to about 560 pixels wide while keeping aspect ratio). When you click the canvas, JavaScript calls <code>getImageData</code> on that one pixel and converts the red, green, blue, and alpha bytes to a HEX string.</p>
<p>The sampled value is pushed into the same color state as the main picker. That means you immediately see the swatch update and can copy not only HEX but also RGB, HSL, HSV, HWB, or OKLCH—whatever formats you have enabled in the color model tabs. Conversions run with the <strong>culori</strong> library locally; there is no remote color API.</p>
<p>For a focused workflow, the <a href="/color-picker-from-image">color picker from image</a> guide page shows only the image tool plus the full picker. This how-to page adds step-by-step context; you can use the image block here without switching tabs.</p>

<h2>Step-by-step: get HEX from an image</h2>
<ol>
  <li><strong>Prepare the image.</strong> Use the highest-quality file you have. Heavy JPEG compression can shift edges by a pixel or two; PNG or WebP screenshots often sample more predictably.</li>
  <li><strong>Open the image picker.</strong> Scroll to the upload control labeled Choose image file on this page or on the dedicated image guide.</li>
  <li><strong>Load the file.</strong> Pick the photo from your computer or phone. Wait until the preview appears and the hint changes to click the image to pick a color.</li>
  <li><strong>Click the target pixel.</strong> Use the crosshair cursor on the canvas. The tool shows a line such as <code>#3366FF · rgb(51, 102, 255)</code> under the image for quick confirmation.</li>
  <li><strong>Refine if needed.</strong> The main picker below reflects the sample. Nudge HSL or RGB sliders slightly if you want a neighboring shade, or click another pixel to replace the sample.</li>
  <li><strong>Copy HEX.</strong> Type in the hex field on the large swatch or press the copy control beside the HEX row. Paste into your CSS <code>color</code> or <code>background</code> property.</li>
</ol>

<h2>Tips for accurate sampling</h2>
<p><strong>Zoom mentally by clicking carefully.</strong> The canvas scales large images down. If you need a tiny detail, crop the image externally first so one click maps closer to the pixel you intend.</p>
<p><strong>Watch compressed edges.</strong> JPEG blocks along high-contrast edges blend colors. Sample a few pixels inward from a logo outline if the edge looks muddy.</p>
<p><strong>Semi-transparent pixels.</strong> PNGs with soft shadows return alpha less than 255. The picker can append an alpha pair to HEX when transparency matters; for opaque UI fills you may prefer to sample a fully opaque area nearby.</p>
<p><strong>Screen vs. print.</strong> HEX here describes sRGB values in the file. Print workflows may need CMYK or spot colors that this tool does not output—you still get a consistent digital code for web work.</p>

<h2>After you have the HEX code</h2>
<p>Drop the value into CSS, Tailwind arbitrary values, or design tokens. You can add the swatch to the local palette (up to twelve colors stored in browser storage on this device) and export CSS custom properties or JSON. Share a color with teammates by copying the page URL after selecting a shade—the hash can encode the current color including OKLCH when that model is active.</p>
<p>If you only need conversion without a photo, use the <a href="/">main color picker</a>, the <a href="/hex-color-picker">HEX color picker guide</a>, or <a href="/how-to-convert-rgb-to-hex">how to convert RGB to HEX</a> for numeric workflows.</p>

<h2>Privacy recap</h2>
<p>Image sampling and color math stay on your machine. We do not require an account. Like other pages on this site, ads or analytics may load per our <a href="/privacy">privacy policy</a>; those are separate from the canvas readout, which never sends your file contents to our servers.</p>

<section class="wf-faq" aria-label="Frequently asked questions">
<h2>Frequently asked questions</h2>
${HOWTO_HEX_IMAGE_FAQ.map(
    (f) => `<div class="wf-faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`,
  ).join("\n")}
</section>
`.trim();
}

export function howToHexFromImagePrerenderHtml() {
  return `<h1>${HOWTO_HEX_IMAGE_H1}</h1>\n${howToHexFromImageBodyHtml()}`;
}