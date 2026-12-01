import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, "src");
const distDir = path.join(__dirname, "dist");

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyJs(js) {
  return js
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}();,=+\-*/<>!?:&|])\s*/g, "$1")
    .trim();
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, "images"), { recursive: true });

const rawCss = fs.readFileSync(path.join(srcDir, "styles.css"), "utf8");
const minCss = minifyCss(rawCss);
fs.writeFileSync(path.join(distDir, "styles.min.css"), minCss, "utf8");

const rawJs = fs.readFileSync(path.join(srcDir, "app.js"), "utf8");
const minJs = minifyJs(rawJs);
fs.writeFileSync(path.join(distDir, "app.min.js"), minJs, "utf8");

const rawHtml = fs.readFileSync(path.join(srcDir, "index.html"), "utf8");
const optHtml = rawHtml
  .replace('href="styles.css"', 'href="styles.min.css"')
  .replace('src="app.js"', 'src="app.min.js"')
  .replace(/>\s+</g, "><")
  .trim();
fs.writeFileSync(path.join(distDir, "index.html"), optHtml, "utf8");

const imgDir = path.join(srcDir, "images");
for (const file of fs.readdirSync(imgDir)) {
  fs.copyFileSync(path.join(imgDir, file), path.join(distDir, "images", file));
}

console.log(`CSS minified: ${rawCss.length}B -> ${minCss.length}B`);
console.log(`JS minified:  ${rawJs.length}B -> ${minJs.length}B`);
console.log(`HTML built:   ${rawHtml.length}B -> ${optHtml.length}B`);
