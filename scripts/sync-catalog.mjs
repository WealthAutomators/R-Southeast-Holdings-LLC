/**
 * Copy selected Ecommerce-Product-Library assets into public/products.
 * Library is treated as read-only.
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { products as libraryProducts, absolutePath } from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEST = join(ROOT, "public", "products");

export const ASSET_MAP = {
  "civic-table-lamp": "asset_098",
  "arc-floor-lamp": "asset_094",
  "meridian-knit-throw": "asset_109",
  "loft-linen-cushion": "asset_112",
  "grid-wall-clock": "asset_114",
  "study-line-print": "asset_118",
  "compact-side-table": "asset_120",
  "entry-wall-shelf": "asset_106",
  "round-entry-mirror": "asset_116",
  "entry-coat-hooks": "asset_102",
  "console-catch-all": "asset_103",
  "lidded-storage-box": "asset_117",
  "coffee-grinder": "asset_127",
  "everyday-ceramic-mug": "asset_125",
  "stoneware-dinner-plate": "asset_137",
  "walnut-cutting-board": "asset_142",
  "stemware-wine-glass": "asset_141",
  "electric-kettle": "asset_139",
  "matte-flatware-set": "asset_128",
  "commute-travel-tumbler": "asset_132",
  "standing-desk-lamp": "asset_045",
  "hardcover-notebook": "asset_146",
  "studio-fountain-pen": "asset_145",
  "aluminum-laptop-stand": "asset_148",
  "weekly-desk-planner": "asset_154",
  "ceramic-pen-cup": "asset_150",
  "canvas-weekender": "asset_183",
  "minimalist-daypack": "asset_193",
  "commuter-messenger-bag": "asset_192",
  "leather-luggage-tag": "asset_191",
  "compact-crossbody": "asset_185",
  "structured-briefcase": "asset_181",
  "city-umbrella": "asset_018",
  "utility-overshirt": "asset_024",
  "heavyweight-tee": "asset_027",
  "merino-crew-sweater": "asset_036",
  "tapered-cotton-trouser": "asset_026",
  "everyday-sneakers": "asset_040",
  "poplin-dress-shirt": "asset_031",
  "leather-wallet": "asset_010",
  "slim-wristwatch": "asset_020",
  "leather-belt": "asset_009",
  "wool-city-scarf": "asset_019",
  "entry-key-tray": "asset_008",
  "yoga-mat": "asset_077",
  "foam-roller": "asset_068",
  "compact-dumbbells": "asset_066",
  "everyday-sports-bottle": "asset_072",
  "ceramic-planter": "asset_096",
  "balcony-lantern": "asset_161",
  "woven-doormat": "asset_105",
  "scented-room-candle": "asset_088",
  "grooming-kit": "asset_082",
  "glass-perfume": "asset_084",
  "bath-towel-set": "asset_078",
  "reed-diffuser": "asset_115",
};

const byId = Object.fromEntries(libraryProducts().map((p) => [p.id, p]));

mkdirSync(DEST, { recursive: true });

const used = new Set();
let copied = 0;
for (const [slug, assetId] of Object.entries(ASSET_MAP)) {
  if (used.has(assetId)) {
    throw new Error(`Duplicate asset ${assetId} for ${slug}`);
  }
  used.add(assetId);
  const asset = byId[assetId];
  if (!asset) throw new Error(`Missing library asset ${assetId} for ${slug}`);
  const src = absolutePath(asset);
  if (!existsSync(src)) throw new Error(`File missing: ${src}`);
  const dest = join(DEST, `${slug}.jpg`);
  copyFileSync(src, dest);
  copied += 1;
  console.log(`copied ${assetId} -> /products/${slug}.jpg (${asset.productType})`);
}

console.log(`\nCopied ${copied} unique product images.`);
