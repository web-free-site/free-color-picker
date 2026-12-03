/** Long-form SEO for /how-to-convert-rgb-to-hex */

export const HOWTO_RGB_HEX_H1 = "How to convert RGB to HEX (and HEX to RGB)";

export const HOWTO_RGB_HEX_FAQ = [
  {
    q: "What is the valid range for RGB before converting to HEX?",
    a: "Each red, green, and blue channel is an integer from 0 to 255 in standard 8-bit sRGB. The picker clamps typed values into that range when you adjust sliders or fields.",
  },
  {
    q: "How do I convert HEX back to RGB in this tool?",
    a: "Paste or type a value such as #3366FF into the hex field on the color swatch. RGB (and other enabled models) update instantly so you can copy rgb(…) syntax.",
  },
  {
    q: "Does the converter support alpha?",
    a: "Yes. Use rgba(…) or eight-digit hex #RRGGBBAA. When alpha is below 1, the hex output can include the extra two digits.",
  },
  {
    q: "Can I paste css rgb() with spaces instead of commas?",
    a: "Modern CSS allows space-separated rgb components. The parser in this picker accepts common rgb and rgba strings and maps them to the same internal color object.",
  },
];

export const HOWTO_RGB_HEX_STEPS = [
  {
    name: "Open the RGB to HEX workflow",
    text: "Use this how-to page, the RGB to HEX guide, or the homepage picker—all share the same converter.",
  },
  {
    name: "Enter RGB or paste a string",
    text: "Enable the RGB tab, move sliders, or paste rgb(51, 102, 255) into the RGB field.",
  },
  {
    name: "Read the HEX field",
    text: "The swatch hex input and HEX row show the equivalent #RRGGBB code in real time.",
  },
  {
    name: "Copy for CSS or design tools",
    text: "Press the copy button beside HEX or RGB, or select the text manually.",
  },
];

export function howToConvertRgbHexBodyHtml() {
  return `
<h2>RGB and HEX: two views of the same color</h2>
<p><strong>RGB</strong> expresses color as three integers—red, green, and blue—each from 0 to 255. It mirrors how displays light up subpixels and is familiar from browser devtools. <strong>HEX</strong> packs the same three channels into base-16 pairs after a <code>#</code> symbol, such as <code>#3366FF</code> for a vivid blue. Designers paste HEX into Figma, Canva, and CSS; developers often toggle between HEX and <code>rgb()</code> in stylesheets.</p>
<p>Converting manually is tedious and error-prone. Free Color Picker keeps one live color object in the browser: change RGB and HEX updates; paste HEX and RGB sliders move. No spreadsheet, no install—just accurate math via the <strong>culori</strong> library on your device.</p>

<h2>Convert RGB to HEX with the picker</h2>
<ol>
  <li><strong>Open the tool.</strong> Scroll to the picker on this page, visit <a href="/rgb-to-hex">RGB to HEX</a>, or use the <a href="/">homepage</a>.</li>
  <li><strong>Show RGB controls.</strong> In the color model bar, ensure RGB is visible (you can show or hide HSL, HSV, HWB, and OKLCH without losing sync).</li>
  <li><strong>Set your channels.</strong> Drag the red, green, and blue sliders, or type three numbers in the RGB field. Values outside 0–255 are clamped to valid range.</li>
  <li><strong>Read HEX.</strong> The large swatch includes a hex input; the formatted HEX row below mirrors the same code, typically uppercase with a leading <code>#</code>.</li>
  <li><strong>Copy.</strong> Use the copy icon beside HEX, or highlight the swatch field and press Ctrl+C / Cmd+C.</li>
</ol>
<p>You can also paste strings like <code>rgb(13, 110, 253)</code> or <code>rgba(0, 0, 0, 0.85)</code>. The tool detects the format and recalculates every other enabled model, which is handy when a design handoff includes only RGBA syntax.</p>

<h2>Convert HEX to RGB</h2>
<p>The direction is symmetric. Click the hex field on the swatch (or the dedicated HEX input if shown) and paste <code>#RRGGBB</code> or <code>#RRGGBBAA</code>. Built-in pattern validation rejects malformed codes before they overwrite your color. When the hex parses, RGB sliders and the <code>rgb(...)</code> text field jump to the matching channels.</p>
<p>Try a shorthand if your source uses three digits: many design tools expand <code>#36F</code> to <code>#3366FF</code>. This picker expects standard six- or eight-digit hex in the swatch field; expand shorthand first if you are pasting from an older snippet.</p>
<p>For brand work, you might receive only HEX from a style guide and need RGB for a canvas API or Android resource XML. One paste gives you both machine-friendly numbers and human-readable sliders.</p>

<h2>Understanding the math (optional)</h2>
<p>Each RGB channel maps to two hex digits. For example, red = 51 becomes <code>33</code> because 51 in decimal is 33 in hexadecimal. Green 102 is <code>66</code>, blue 255 is <code>FF</code>, so the full code is <code>#3366FF</code>. Alpha works the same way: an opacity of 1.0 is <code>FF</code>; 0.5 is about <code>80</code> in hex when multiplied by 255 and rounded.</p>
<p>You rarely need to do this by hand when the picker is open, but knowing the relationship helps debug typos. If one channel is wrong, only two hex digits change—spotting which pair drifted narrows down a bad paste quickly.</p>

<h2>RGB to HEX in CSS and design workflows</h2>
<p>In CSS you can write <code>color: #3366FF;</code> or <code>color: rgb(51 102 255);</code> in modern syntax. When migrating legacy spreadsheets of RGB tuples into a token file, batch-convert by stepping through values in the picker or save swatches to the local palette and export JSON for your build pipeline.</p>
<p>OKLCH and other models on this site are perceptual alternatives for wide-gamut screens. They are not required for basic RGB↔HEX work, but after you lock a brand color in HEX, you can switch tabs to inspect OKLCH lightness without breaking the stored RGB values.</p>

<h2>Related guides and tools</h2>
<p>Need a code from a photograph instead of numbers? Read <a href="/how-to-find-the-hex-code-of-a-color-in-an-image">how to find the HEX code of a color in an image</a> and use the canvas sampler. For a shorter focused page, see <a href="/hex-color-picker">HEX color picker</a>. Legal and contact information lives under <a href="/about">about</a> and <a href="/contact">contact</a>.</p>

<section class="wf-faq" aria-label="Frequently asked questions">
<h2>Frequently asked questions</h2>
${HOWTO_RGB_HEX_FAQ.map(
    (f) => `<div class="wf-faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`,
  ).join("\n")}
</section>
`.trim();
}

export function howToConvertRgbHexPrerenderHtml() {
  return `<h1>${HOWTO_RGB_HEX_H1}</h1>\n${howToConvertRgbHexBodyHtml()}`;
}