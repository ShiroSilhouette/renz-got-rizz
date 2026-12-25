import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const gallery = await readdir(new URL("gallery/", root), { withFileTypes: true });
const photos = gallery
  .filter((entry) => entry.isFile() && /\.(avif|gif|jpe?g|png|webp)$/i.test(entry.name))
  .map((entry) => entry.name)
  .sort(new Intl.Collator("en", { numeric: true }).compare);

for (const name of ["index.html", "details", "assets", "site.js", "styles.css", "scrapbook.css", "theme.css", "wedding.js"]) {
  await cp(new URL(name, root), new URL(name, output), { recursive: true });
}

await mkdir(new URL("gallery/", output));
for (const name of photos) {
  const path = `gallery/${encodeURIComponent(name)}`;
  await cp(new URL(path, root), new URL(path, output));
}
await writeFile(new URL("gallery-index.js", output), `window.WEDDING_GALLERY = ${JSON.stringify(photos)};\n`);
console.log(`Built ${fileURLToPath(output)} with ${photos.length} gallery photos.`);


// Serve the same invitation at a separate, self-canonical sharing URL.
const invitation = await readFile(new URL("index.html", output), "utf8");
const sharePage = invitation.replace(/(<meta property="og:url" content="[^"]+\/)"\s*>/, '$1invite.html">')
  .replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"')
  .replaceAll('wedding-preview.png', 'wedding-share.jpg');
await writeFile(new URL("invite.html", output), sharePage);
