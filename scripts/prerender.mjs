import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(rootDir, "dist-server");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(serverDir, "entry-server.js");

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing built template at ${templatePath}`);
}
if (!fs.existsSync(serverEntryPath)) {
  throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
}

const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();
const template = fs.readFileSync(templatePath, "utf8");

if (!template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing <!--app-html--> marker.");
}

const finalHtml = template.replace("<!--app-html-->", appHtml);
fs.writeFileSync(templatePath, finalHtml, "utf8");
fs.rmSync(serverDir, { recursive: true, force: true });

console.log(`Prerendered ${finalHtml.length} bytes into dist/index.html.`);
