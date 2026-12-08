import { readFile, writeFile, copyFile, mkdir } from "node:fs/promises";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

// Import only the rendered Partners & Projects module from the SRD theme.
// Usage: node scripts/import-srd-demo.mjs <sdrg-child-theme directory>
const source = resolve(process.argv[2] || "");
if (!process.argv[2]) throw new Error("Pass the SRD theme directory.");
const destination = resolve(dirname(fileURLToPath(import.meta.url)), "../public/srd/demo");
const html = await readFile(resolve(source, "preview/index.html"), "utf8");
const slice = (start, end) => {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Missing SRD section: ${start}`);
  return html.slice(from, to + end.length);
};
const partners = slice('<div class="pp-col-left">', '</div><!-- .pp-col-left -->');
const projects = slice('<div class="pp-col-right" id="projects">', '</div><!-- .pp-col-right -->');
const modal = slice('<div\n  class="pp-modal-overlay"', '</div>\n</div>');
const projectData = html.match(/var sdrgPPData = (.*?);\s*<\/script>/s)?.[1];
if (!projectData) throw new Error("Missing SRD project data.");
JSON.parse(projectData);
await mkdir(resolve(destination, "assets"), { recursive: true });
await copyFile(resolve(source, "css/partners-projects.css"), resolve(destination, "partners-projects.css"));
await copyFile(resolve(source, "js/partners-projects.js"), resolve(destination, "partners-projects.js"));
await copyFile(resolve(source, "live-assets/ac85ac242330134aa7.js"), resolve(destination, "jquery.js"));

// Retain the original logos and UW typefaces, without loading the whole theme.
const masterCSS = await readFile(resolve(source, "live-assets/73ff6febdc3dc2bf94.css"), "utf8");
const faces = [...masterCSS.matchAll(/@font-face\s*\{([^}]+)\}/g)]
  .map(match => match[1])
  .filter(face => /font-family:\s*['"]Encode Sans (Normal 400|Semibold 600|Bold 700)['"]/.test(face));
const fonts = [];
for (const face of faces) {
  const font = face.match(/url\(["']?(\/live-assets\/[^"')]+\.woff)["']?\)/)?.[1];
  const weight = face.match(/font-family:\s*['"]Encode Sans [^'"]+ (\d+)['"]/)?.[1];
  if (!font || !weight) continue;
  await copyFile(resolve(source, font.slice(1)), resolve(destination, "assets", basename(font)));
  const name = { 400: "Normal 400", 600: "Semibold 600", 700: "Bold 700" }[weight];
  fonts.push(`@font-face{font-family:"Encode Sans ${name}";src:url("./assets/${basename(font)}") format("woff");font-weight:${weight};font-display:swap}`);
}
await writeFile(resolve(destination, "fonts.css"), fonts.join("\n") + "\n");
const images = [...new Set([...partners.matchAll(/src="(\/live-assets\/[^"?#]+)"/g)].map(match => match[1]))];
for (const image of images) await copyFile(resolve(source, image.slice(1)), resolve(destination, "assets", basename(image)));

for (const [name, content] of [["partners", partners], ["projects", projects]]) {
  const localContent = content.replaceAll("/live-assets/", "./assets/");
  await writeFile(resolve(destination, `${name}.html`), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SRD ${name === "partners" ? "Partners" : "Projects"} demo</title>
<link rel="stylesheet" href="./fonts.css"><link rel="stylesheet" href="./partners-projects.css"><link rel="stylesheet" href="./demo.css">
</head><body class="partners-projects-page" data-demo="${name}">
<!-- Imported from the SRD theme's rendered preview. Content and interactions use pp-data.php and partners-projects.js. -->
<main class="demo-content">${localContent}</main>${modal}
<script>var sdrgPPData = ${projectData};</script>
<script src="./jquery.js"></script><script src="./partners-projects.js"></script><script src="./demo.js"></script>
</body></html>\n`);
}
console.log(`Imported 2 SRD demos, ${images.length} logos, ${fonts.length} font weights, and ${Object.keys(JSON.parse(projectData)).length} projects.`);
