import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");

const IMAGES = [
  { file: "hero/hero-1.jpg", id: "photo-1600607687939-ce8a6c25118c", w: 2400 },
  { file: "banners/city-edit.jpg", id: "photo-1449824913935-59a10b8d2000", w: 2000 },
  { file: "banners/home-work.jpg", id: "photo-1524758631624-e2822e304c36", w: 2000 },
  { file: "banners/travel.jpg", id: "photo-1488646953014-85cb44e25828", w: 2000 },
  { file: "banners/architecture.jpg", id: "photo-1572120360610-d971b9d7767c", w: 2400 },
  { file: "banners/about.jpg", id: "photo-1554995207-c18c203602cb", w: 1800 },
  { file: "banners/philosophy.jpg", id: "photo-1618221195710-dd6b41faaea6", w: 2000 },
  { file: "lifestyle/at-home.jpg", id: "photo-1586023492125-27b2c045efd7", w: 1400 },
  { file: "lifestyle/work.jpg", id: "photo-1486312338219-ce68d2c6f44d", w: 1400 },
  { file: "lifestyle/everyday.jpg", id: "photo-1441986300917-64674bd600d8", w: 1400 },
  { file: "lifestyle/travel.jpg", id: "photo-1469854523086-cc02fe5b3800", w: 1400 },
  { file: "lifestyle/personal.jpg", id: "photo-1487412947147-5cebf100ffc2", w: 1400 },
  { file: "lifestyle/entertain.jpg", id: "photo-1414235077428-338989a2e8c0", w: 1400 },
  { file: "lifestyle/outdoor.jpg", id: "photo-1416879595882-3373a0480b5b", w: 1400 },
  { file: "categories/home.jpg", id: "photo-1600210492486-724fe5c67fb0", w: 1400 },
  { file: "categories/kitchen-dining.jpg", id: "photo-1556912173-3bb406ef7e77", w: 1400 },
  { file: "categories/workspace.jpg", id: "photo-1497366216548-37526070297c", w: 1400 },
  { file: "categories/travel.jpg", id: "photo-1553531384-cc64ac80f931", w: 1400 },
  { file: "categories/apparel.jpg", id: "photo-1489980557514-251d61ba3f7", w: 1400 },
  { file: "categories/personal.jpg", id: "photo-1522335789203-aabd1fc37cd9", w: 1400 },
  { file: "categories/wellness.jpg", id: "photo-1544367567-0f2fcb009e0b", w: 1400 },
  { file: "categories/outdoor.jpg", id: "photo-1416879595882-3373a0480b5b", w: 1400 },
  { file: "categories/gifts.jpg", id: "photo-1549465220-1a8b9238cd48", w: 1400 },
];

function download(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { "User-Agent": "RSoutheastHoldings/1.0" } }, (res) => {
      if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`${res.statusCode} ${url}`));
        return;
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve(Buffer.concat(chunks)));
    });
    req.on("error", reject);
  });
}

for (const image of IMAGES) {
  const dest = path.join(PUBLIC, image.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const url = `https://images.unsplash.com/${image.id}?auto=format&fit=crop&w=${image.w}&q=80`;
  try {
    const buf = await download(url);
    if (buf.length < 8000) throw new Error(`too small (${buf.length} bytes)`);
    fs.writeFileSync(dest, buf);
    console.log(`ok ${image.file} (${buf.length} bytes)`);
  } catch (err) {
    console.error(`fail ${image.file}: ${err.message}`);
  }
}
