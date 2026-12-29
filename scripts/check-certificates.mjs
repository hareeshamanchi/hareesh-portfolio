import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const certsDir = path.join(rootDir, "public", "certificates");
const jsonPath = path.join(rootDir, "src", "data", "certificates.json");

const ALLOWED_EXT = new Set([".pdf", ".png", ".jpg", ".jpeg"]);

if (!fs.existsSync(certsDir)) {
  console.error(`Missing directory: ${certsDir}`);
  process.exit(1);
}

if (!fs.existsSync(jsonPath)) {
  console.error(`Missing file: ${jsonPath}`);
  process.exit(1);
}

const diskFiles = fs
  .readdirSync(certsDir, { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => ALLOWED_EXT.has(path.extname(name).toLowerCase()))
  .sort();

const certs = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

if (!Array.isArray(certs)) {
  console.error("src/data/certificates.json must be a JSON array.");
  process.exit(1);
}

const errors = [];
const jsonFiles = new Set();

for (const cert of certs) {
  const file = cert.file;
  const label = cert.title || "(untitled)";

  if (!file || typeof file !== "string") {
    errors.push(`Entry "${label}" is missing a valid "file" field.`);
    continue;
  }

  if (file.includes("/") || file.includes("\\")) {
    errors.push(`Entry "${label}" has a path instead of filename: "${file}".`);
  }

  if (jsonFiles.has(file)) {
    errors.push(`Duplicate JSON entry for file "${file}".`);
  }
  jsonFiles.add(file);

  const filePath = path.join(certsDir, file);
  if (!fs.existsSync(filePath)) {
    errors.push(`JSON entry "${label}" references missing file: public/certificates/${file}`);
  }

  if (cert.verifyUrl && (cert.verifyUrl === "#" || /TODO/i.test(cert.verifyUrl))) {
    errors.push(`Entry "${label}" has placeholder verifyUrl: "${cert.verifyUrl}".`);
  }
}

for (const diskFile of diskFiles) {
  if (!jsonFiles.has(diskFile)) {
    errors.push(`File public/certificates/${diskFile} has no entry in src/data/certificates.json.`);
  }
}

if (errors.length > 0) {
  console.error("Certificate integrity check FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Certificate integrity check PASSED (${certs.length} entries match ${diskFiles.length} files).`);
