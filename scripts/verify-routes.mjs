import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const requiredSourceFiles = [
  "index.html",
  "src/shared/founder-page.css",
  "src/shared/founder-page.js",
  "src/shared/founder-data.js",
  "src/shared/hyperframe.js",
  "src/shared/motion-system.js",
  "src/shared/portrait-calibration.js",
  "vite.config.js"
];

const missingSourceFiles = requiredSourceFiles.filter((file) => !existsSync(resolve(root, file)));
if (missingSourceFiles.length) {
  throw new Error(`Missing required source files:\n${missingSourceFiles.join("\n")}`);
}

const index = readFileSync(resolve(root, "index.html"), "utf8");
const founderRenderer = readFileSync(resolve(root, "src/shared/founder-page.js"), "utf8");
const founderData = readFileSync(resolve(root, "src/shared/founder-data.js"), "utf8");
const founderCss = readFileSync(resolve(root, "src/shared/founder-page.css"), "utf8");
const hyperframe = readFileSync(resolve(root, "src/shared/hyperframe.js"), "utf8");
const motionSystem = readFileSync(resolve(root, "src/shared/motion-system.js"), "utf8");
const portraitCalibration = readFileSync(resolve(root, "src/shared/portrait-calibration.js"), "utf8");
const packageJson = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

// --- index.html is the single-page personal portfolio shell ---
for (const marker of ["og:title", "og:description", "og:image", "twitter:card", "theme-color"]) {
  if (!index.includes(marker)) throw new Error(`Portfolio page is missing ${marker} metadata`);
}
if (!index.includes('data-founder="karam"')) throw new Error('index.html must render the karam founder shell (data-founder="karam")');
if (!index.includes('id="founder-page"')) throw new Error("index.html is missing the founder-page mount point");
if (!index.includes('src="./src/shared/founder-page.js"')) throw new Error("index.html is not loading founder-page.js");
if (existsSync(resolve(root, "founders"))) throw new Error("The founders/ directory should no longer exist (single-page portfolio)");
if (existsSync(resolve(root, "src/landing-motion.js"))) throw new Error("src/landing-motion.js should no longer exist (no landing gate)");

// --- No Ahmed / no second founder anywhere in shipped source ---
for (const source of [index, founderData, founderRenderer]) {
  if (/ahmed/i.test(source)) throw new Error("Ahmed must not appear anywhere in the single-founder portfolio");
}

// --- Karam sticker asset wired end-to-end ---
if (!founderData.includes("karam-editorial-sticker-v2.png")) throw new Error("Founder data is missing karam-editorial-sticker-v2.png");
if (!existsSync(resolve(root, "public/assets/founders/karam-editorial-sticker-v2.png"))) {
  throw new Error("Prepared sticker is missing: karam-editorial-sticker-v2.png");
}
// index.html is the only page now, so the portrait must be a document-relative path
// (no ../../ traversal that assumed a nested /founders/<name>/ route)
if (founderData.includes("../../assets/founders/karam-editorial-sticker-v2.png")) {
  throw new Error("Karam portrait path still assumes a nested founders/<name>/ route depth");
}
if (!founderData.includes("./assets/founders/karam-editorial-sticker-v2.png")) {
  throw new Error("Karam portrait must be a document-relative path from the root index.html");
}

// --- Founder renderer structure ---
for (const marker of ["founder-layout", "founder-portrait-column", 'loading="eager"', 'width="2400"', 'height="3000"']) {
  if (!founderRenderer.includes(marker)) throw new Error(`Founder renderer is missing ${marker}`);
}
for (const marker of ["--founder-sticky-top", "position:sticky", "object-fit:contain", "object-position:center bottom", "max-height:100%", "transform:none", "@media (max-width:820px)", "prefers-reduced-motion:reduce"]) {
  if (!founderCss.includes(marker)) throw new Error(`Founder CSS is missing ${marker}`);
}
const oversizedPortraitRule = /\.portrait-image-area img\s*\{[^}]*(?:width|height|max-width|max-height):\s*(?:10[1-9]|1[1-9]\d|[2-9]\d{2,})%/gs;
if (oversizedPortraitRule.test(founderCss)) {
  throw new Error("Founder portrait rules must not exceed 100% inside the contained image area");
}
if (!founderRenderer.includes("data-karam-subject-stage")) {
  throw new Error("Founder renderer is missing the Karam-only subject stage");
}
if (!founderRenderer.includes("calibrateKaramPortraits")) {
  throw new Error("Founder renderer is missing Karam-only calibration initialization");
}
for (const marker of ["KARAM_ALPHA_BOUNDS", "calibrateKaramPortraits", "clearKaramCalibration", "ResizeObserver", "--karam-subject-scale", "dataset.calibrated"]) {
  if (!portraitCalibration.includes(marker)) throw new Error(`Portrait calibration is missing ${marker}`);
}
if (portraitCalibration.includes('data-founder="ahmed"') || portraitCalibration.includes("--ahmed") || /ahmed/i.test(portraitCalibration)) {
  throw new Error("Ahmed must not participate in runtime portrait calibration");
}

// --- No links back to a removed landing/founder-selection page ---
// (note: "founders/" alone is not checked here — assets/founders/karam.png is a legitimate asset path)
for (const legacy of ['href="../../"', "founders/ahmed/", "founders/karam/", "Choose a Founder", "founder-gate", "data-founder-choice"]) {
  if (founderRenderer.includes(legacy) || index.includes(legacy)) {
    throw new Error(`Legacy multi-founder / landing-gate reference still present: ${legacy}`);
  }
}

// --- Crowdix is a credential only: no Crowdix contact/marketing CTA ---
if (founderRenderer.includes("crowdiix@gmail.com") || index.includes("crowdiix@gmail.com")) {
  throw new Error("Crowdix must not appear as its own contact channel (credential-only policy)");
}
if (!founderData.includes("Co-founder of Crowdix")) {
  throw new Error('The "Co-founder of Crowdix" credential is missing from founder data');
}
if (!founderRenderer.includes("credential-badge")) {
  throw new Error("Founder renderer is missing the credential-badge markup for the Crowdix credential");
}

if (!packageJson.dependencies?.motion) throw new Error("Motion for JavaScript is not installed");
for (const forbiddenPackage of ["react", "react-dom", "framer-motion", "gsap"]) {
  if (packageJson.dependencies?.[forbiddenPackage] || packageJson.devDependencies?.[forbiddenPackage]) {
    throw new Error(`Forbidden animation/framework package installed: ${forbiddenPackage}`);
  }
}

const usedVisualTypes = [...founderData.matchAll(/visualType:\s*"([\w-]+)"/g)].map((match) => match[1]);
for (const type of usedVisualTypes) {
  if (!hyperframe.includes(`"${type}"`)) throw new Error(`Hyperframe renderer is missing template: ${type}`);
}
for (const marker of ["createHyperframe", "data-hyperframe", "MESSAGE", "AI ASSISTANT", "SCHEDULE", "BOOKING"]) {
  if (!hyperframe.includes(marker)) throw new Error(`Hyperframe renderer is missing ${marker}`);
}
for (const marker of ['from "motion"', "animate", "inView", "scroll", "stagger", "prefers-reduced-motion"]) {
  if (!motionSystem.includes(marker)) throw new Error(`Motion system is missing ${marker}`);
}
for (const marker of ["createHyperframe", "initMotionSystem", "data-kinetic-cta", "IDEA", "SYSTEM", "DELIVERY"]) {
  if (!founderRenderer.includes(marker)) throw new Error(`Founder renderer is missing ${marker}`);
}
if (founderRenderer.includes('class="project-image"><img') || founderRenderer.includes('class="shared-art reveal"><img')) {
  throw new Error("Raster project art is still the primary project presentation");
}
for (const preserved of [
  "AI Solutions Developer · Machine Learning Specialist · Content Creator · AI Workflow Builder"
]) {
  if (!founderData.includes(preserved)) throw new Error(`Required content changed or missing: ${preserved}`);
}

// --- Build output (single entry, no founders/ sub-route) ---
const requiredBuildFiles = ["dist/index.html"];
const missingBuildFiles = requiredBuildFiles.filter((file) => !existsSync(resolve(root, file)));
if (missingBuildFiles.length) {
  throw new Error(`Missing required build files:\n${missingBuildFiles.join("\n")}`);
}
if (existsSync(resolve(root, "dist/founders"))) {
  throw new Error("dist/founders should not exist — the portfolio is a single page at the root");
}
if (!existsSync(resolve(root, "dist/assets/founders/karam-editorial-sticker-v2.png"))) {
  throw new Error("Production sticker is missing: karam-editorial-sticker-v2.png");
}

if (!founderData.includes("Karam Alhams, Crowdix co-founder")) {
  throw new Error("Founder data is missing required alt text: Karam Alhams, Crowdix co-founder");
}

for (const contact of [
  "+972 59-813-1148",
  "tel:+972598131148",
  "karamalhams@gmail.com"
]) {
  if (!founderData.includes(contact)) throw new Error(`Founder contact data is missing: ${contact}`);
}
for (const marker of ["contact-links", "contact-link", "founder.contact.phoneHref", "founder.contact.email", "mailto:"]) {
  if (!founderRenderer.includes(marker)) throw new Error(`Founder renderer is missing reusable contact UI: ${marker}`);
}

console.log("Route structure and production output verified.");
