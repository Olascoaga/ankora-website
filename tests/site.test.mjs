import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { checkSite, root } from "../scripts/check-site.mjs";
import { localPreviewHtml } from "../scripts/preview-content.mjs";
const html = await readFile(resolve(root, "dist/index.html"), "utf8");
const science = await readFile(resolve(root, "dist/science.html"), "utf8");
const both = html + science;
const js = await readFile(resolve(root, "dist/assets/site.js"), "utf8");
const css = await readFile(resolve(root, "dist/assets/site.css"), "utf8");
const theme = await readFile(resolve(root, "dist/assets/obsidian.css"), "utf8");
const workflow = await readFile(resolve(root, ".github/workflows/pages.yml"), "utf8");
const manifest = JSON.parse(await readFile(resolve(root, "dist/assets/content-evidence.json"), "utf8"));
const counter = manifest.visitor_counter;
test("all static assets, internal anchors and publication boundaries pass", async () => { const result = await checkSite(); assert(result.bytes < 8 * 1024 * 1024); });
test("semantic landmarks and one main heading", () => { assert.equal((html.match(/<h1\b/g) || []).length, 1); for (const tag of ["header", "nav", "main", "footer"]) assert(html.includes(`<${tag}`)); assert(html.includes('class="skip-link"')); });
test("public pre-release downloads point to verified GitHub Release v0.1.0-beta.2 assets with honest disclosures", () => {
  const relBase = "https://github.com/Olascoaga/Ankora/releases/download/v0.1.0-beta.2/";
  for (const name of [
    "Ankora_0.1.0_x64-setup.exe",
    "Ankora_0.1.0_x64-sources-companion.zip",
    "Ankora_0.1.0_linux-sources-companion.zip",
    "Ankora_0.1.0_amd64.deb",
    "Ankora_0.1.0_linux_x86_64.tar.zst",
    "Ankora_0.1.0_gnina-cuda12-pack.tar.zst.part01",
    "Ankora_0.1.0_gnina-cuda12-pack.tar.zst.part02",
    "Ankora_0.1.0_Verifiable_Demo_Case.zip",
    "SHA256SUMS.txt",
  ]) assert(both.includes(`${relBase}${name}`), `Missing release download ${name}`);
  assert(html.includes("SHA256SUMS.txt"));
  assert(science.includes("assets/content-evidence.json"));
  for (const asset of Object.values(manifest.release.assets)) assert.match(asset.sha256, /^[a-f0-9]{64}$/);
  assert(html.includes("The Windows installer is unsigned"));
  assert(html.includes("SmartScreen"));
  assert(!html.includes("there is no public installer release yet"));
});
test("scientific constraints remain visible", () => { for (const text of ["not experimental affinities", "not measured affinity", "not assumed bitwise reproducible", "Modest retrospective", "known gaps"]) assert(both.includes(text), text); assert(!/universally validated|confirmed binder|trusted by|testimonials/i.test(both)); });
test("engine versions and platform boundaries are explicit", () => { for (const text of ["1.2.7", "4.2.6", "1.6", "1.3.3", "GNINA 1.3.3 is Linux-only", "Windows 11 x64", "Linux x86_64", "Gate D6", "macOS is not supported", "compatible OpenCL", "0009-0008-5522-7938"]) assert(both.includes(text), text); });
test("language switching is complete for all marked text", () => { const keys = [...both.matchAll(/data-(?:alt-|label-)?i18n="([^"]+)"/g)].map(match => match[1]); for (const key of keys) assert(new RegExp(`\\b${key}:`).test(js), `Missing Spanish ${key}`); assert(js.includes('document.documentElement.lang = next')); assert(!js.includes("innerHTML")); });
test("English source text includes closed FAQ answers and preserves line breaks", () => { assert(!js.includes("node.innerText"), "Rendered text loses closed disclosure content"); assert(js.includes("node.cloneNode(true)")); assert(js.includes('br.replaceWith("\\n")')); assert(js.includes("copy.textContent")); assert.equal([...html.matchAll(/<p data-i18n="answer\d">([^<]+)<\/p>/g)].length, 4); });
test("gallery has roving tab focus and keyboard navigation across all seven stages", () => { assert.equal((html.match(/role="tab"/g) || []).length, 7); for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) assert(js.includes(`"${key}"`)); assert(js.includes('tab.tabIndex = selected ? 0 : -1')); });
test("explicit-control contrast section presents five auditable invariants", () => { assert(science.includes('id="control"')); assert.equal((science.match(/class="control-row"/g) || []).length, 5); assert(science.includes("SHA-256-locked")); assert(science.includes("Spearman rank agreement")); assert(science.includes("symmetry-aware heavy-atom RMSD")); });
test("screenshots have alt text, captions, optional enlargement and native modal", () => { assert(html.includes('aria-labelledby="screenshot-title"')); assert(js.includes("dialog.showModal()")); assert(js.includes("dialog.close()")); assert(html.includes("Actual interface")); for (const image of both.matchAll(/<img\b[^>]*>/g)) assert(/\balt="[^"]*"/.test(image[0]), "Image needs alt text"); });
test("workflow publishes static output only with bounded permissions", () => { assert(workflow.includes("path: dist")); assert(workflow.includes("needs: verify")); assert(workflow.includes("pages: write")); assert(workflow.includes("id-token: write")); assert(!workflow.includes("secrets.")); });
test("sources, manual, platform matrix and citation links point to the maintained project", () => { for (const value of ["Olascoaga/Ankora", "assets/Ankora-User-Guide.pdf", "CITATION.cff", "VALIDATION_STATUS.md", "PLATFORM_STATUS.md", "https://orcid.org/0009-0008-5522-7938"]) assert(both.includes(value), value); });
test("the screenshot/guide manifest binds public source bytes and honest claims", async () => { assert.equal(manifest.assets.length, 16); assert.match(manifest.upstream_commit, /^[a-f0-9]{40}$/); assert.match(manifest.main_branch_commit, /^[a-f0-9]{40}$/); assert(manifest.scientific_boundary.includes("No unfavorable result is omitted")); assert(manifest.distribution.includes("public pre-release v0.1.0-beta.2")); assert.equal(manifest.release.commit, manifest.upstream_commit); });
test("real footer widget retains the provider-issued image and statistics link", () => { const embed = `<a href="${counter.statistics_url}"><img src="${counter.image_url}" alt="Flag Counter" border="0"></a>`; assert(html.includes(embed)); assert.equal(counter.counter_id, "0hUE"); assert.equal((html.match(/<img\b[^>]*src="https:/g) || []).length, 1); assert(html.indexOf('id="visitors"') > html.indexOf("<footer")); });
test("visitor disclosure distinguishes web traffic, estimates and application privacy", () => { for (const text of ["approximate countries", "earlier visits are not included", "not downloads", "Setup checks", "IP address", "temporary IP-derived hash", "advertising and cookies", "receives no scientific data"]) assert(both.includes(text), text); assert(!html.includes("This website contains no analytics")); assert(js.includes('visitorImage.addEventListener("error", visitorUnavailable)')); });
test("local preview substitutes a labelled fixture without changing deployed HTML", () => { const preview = localPreviewHtml(html, counter.image_url); assert(!preview.includes(`src="${counter.image_url}"`)); assert(preview.includes("data:image/svg+xml,")); assert(decodeURIComponent(preview).includes("Visitor counting disabled")); assert(preview.includes(counter.statistics_url)); assert(html.includes(`src="${counter.image_url}"`)); });
test("current visual identity covers all seven real captures without promoting splash or themes", () => {
  assert(html.includes('href="assets/obsidian.css"'));
  for (const color of ["#0b0c0e", "#dfa45a", "#eceae4"]) assert(theme.includes(color));
  for (const name of ["structure.jpg", "receptor.jpg", "binding-site.jpg", "gnina-screening.png", "redocking.jpg", "pose-review.jpg", "methods.jpg"]) assert(js.includes(name), name);
  assert(!/guide\d+[^\s"']*\.jpg/.test(html + js));
  assert(!/splash|Anchoring|Obsidian Instrument/.test(html));
  assert(science.includes("Workflow schematic"));
  assert(!html.includes("7AQF / RV2 · Recorded pose"));
});
test("hashed vector artwork keeps identical line endings on Windows and Pages", async () => {
  const attributes = await readFile(resolve(root, ".gitattributes"), "utf8");
  assert(attributes.includes("dist/assets/*.svg text eol=lf"));
});
test("scientific tables stay off the product page, with consistent Obsidian styling", () => {
  assert(!/drop-shadow/.test(css + theme));
  assert(!/#f6f7f1|#dceadc|#e8eee3/i.test(css + theme), "Legacy light-theme patchwork removed");
  assert.equal((science.match(/<table class="booktabs">/g) || []).length, 3);
  assert(!/<table|Gate D6|ADR-0|M0–M6/.test(html));
  assert(science.includes("Scientific validation records"));
  assert(science.includes("Platform engineering verification"));
  assert(!/filter:\s*[^;]*invert/i.test(css + theme), "Flag Counter image must not be color-inverted");
});
test("stage provenance hashes match both content-evidence.json and on-disk asset bytes", async () => {
  const stageMatches = [...js.matchAll(/image:\s*"([^"]+)"[\s\S]*?sha256:\s*"([a-f0-9]{64})"/g)];
  assert.equal(stageMatches.length, 7);
  for (const [, fileName, jsHash] of stageMatches) {
    const manifestEntry = manifest.assets.find(item => item.file === `assets/${fileName}`);
    assert(manifestEntry, `Missing manifest entry for ${fileName}`);
    assert.equal(jsHash, manifestEntry.sha256, `JS hash mismatch for ${fileName}`);
    const diskBytes = await readFile(resolve(root, "dist", manifestEntry.file));
    const diskHash = createHash("sha256").update(diskBytes).digest("hex");
    assert.equal(diskHash, jsHash, `On-disk SHA-256 mismatch for ${fileName}`);
  }
  const inspectHash = manifest.assets.find(item => item.file === "assets/structure.jpg").sha256;
  assert(html.includes(`content id sha256:${inspectHash.slice(0, 8)}…${inspectHash.slice(-4)}`));
});
test("all seven recorded walkthrough videos have byte-verified SHA-256 provenance and reduced-motion respect", async () => {
  const videoMatches = [...js.matchAll(/video:\s*"([^"]+)"[\s\S]*?videoSha256:\s*"([a-f0-9]{64})"/g)];
  assert.equal(videoMatches.length, 7);
  for (const [, fileName, jsHash] of videoMatches) {
    const manifestEntry = manifest.assets.find(item => item.file === `assets/${fileName}`);
    assert(manifestEntry, `Missing manifest entry for ${fileName}`);
    assert.equal(jsHash, manifestEntry.sha256, `JS video hash mismatch for ${fileName}`);
    const diskBytes = await readFile(resolve(root, "dist", manifestEntry.file));
    const diskHash = createHash("sha256").update(diskBytes).digest("hex");
    assert.equal(diskHash, jsHash, `On-disk video SHA-256 mismatch for ${fileName}`);
  }
  assert(html.includes('id="workflow-video"'));
  assert(html.includes('id="mode-motion"'));
  assert(html.includes('id="mode-still"'));
  assert(js.includes('matchMedia("(prefers-reduced-motion: reduce)")'));
});
test("v0.2 M0-M6.5 milestones merged on main are honestly separated from published v0.1.0-beta.2 installers", () => {
  assert(science.includes("https://github.com/Olascoaga/Ankora/blob/main/docs/validation/V02_EXTERNAL_BENCHMARK_VS_AMDOCKVS.md"));
  assert(science.includes("https://github.com/Olascoaga/Ankora/pull/2"));
  assert(science.includes("AMDockVS v0.14.1"));
  assert(science.includes("not yet in v0.1.0-beta.2 installers"));
  assert.equal(manifest.v02_development_branch.branch, "main");
  assert.equal(manifest.v02_development_branch.commit, manifest.main_branch_commit);
  assert.equal(manifest.v02_development_branch.indexed_validation_records, 146);
  assert.match(manifest.v02_development_branch.commit, /^[a-f0-9]{40}$/);
  assert.equal(manifest.v02_development_branch.packaged_in_v01_installers, false);
});

test("product tour and science are separate, linked and navigable without scripts", () => {
  assert(html.includes('href="science.html"'));
  assert(science.includes('href="./#workbench"'));
  assert(science.includes('href="./#beta"'));
  assert.equal((science.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/class="features">[\s\S]*?<\/div>/)?.[0].match(/<article>/g) || []).length, 6);
  assert(html.includes('id="next-stage"') && html.includes('id="prev-stage"'));
  assert(!science.includes("flagcounter.com"));
  assert(html.includes('id="stage-provenance" class="provenance-hash" hidden'));
});
test("7AQF preview uses the same public structure as the tour and only observed traces", async () => {
  const { default: model } = await import("../dist/assets/7aqf.js");
  assert.equal(manifest.cover.source_sha256, manifest.assets.find(item => item.file === "assets/structure.jpg").source_sha256);
  assert.equal(model.backbone.length, 370);
  assert.equal(Object.keys(model.atoms).length, 27);
  assert.equal(model.bonds.length, 29);
  for (const [a,b] of model.bonds) assert(model.atoms[a] && model.atoms[b]);
  assert(html.includes('id="protein"') && html.includes('class="fallback"'));
  assert(!science.includes('src="assets/structure.js"'));
});
