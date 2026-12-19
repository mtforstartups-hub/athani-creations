import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_IMAGES_DIR = path.join(ROOT, "brand files", "Products", "Images");
const SOURCE_LOGO_PATH = path.join(ROOT, "brand files", "logo.jpeg");

const OUT_PRODUCTS_DIR = path.join(ROOT, "public", "images", "products");
const OUT_BRAND_DIR = path.join(ROOT, "public", "images", "brand");
const OUT_ICON_PATH = path.join(ROOT, "app", "icon.png");
const OLD_FAVICON_PATH = path.join(ROOT, "app", "favicon.ico");

const PRODUCT_SLUG_MAP: Record<string, string> = {
  "03-Rishikesh": "rishikesh",
  "04-Pushkar": "pushkar",
  "05-Munnar": "munnar",
  "06-Mysore-Bath-Bar": "mysore-bath-bar",
  "07-Malabar-Bath-Bar": "malabar-bath-bar",
  "08-Kashmir-Bath-Bar": "kashmir-bath-bar",
  "09-Nilgiri-Bath-Bar": "nilgiri-bath-bar",
  "11-Braj": "braj",
  "12-Udaipur-Dawn": "udaipur-dawn",
  "13-Chandni": "chandni",
  "14-Panna": "panna",
  "15-Vrindavan-Bloom": "vrindavan-bloom",
  "16-Hampi": "hampi",
  "18-Kannauj": "kannauj",
  "19-Mysore": "mysore",
  "20-Awadh": "awadh",
  "21-Malabar": "malabar",
  "22-Kashi": "kashi",
  "23-Coorg": "coorg-amber-jar",
  "25-Udaipur": "udaipur",
  "26-Coorg": "coorg-clear-jar",
  "27-Nilgiri": "nilgiri",
  "29-Jaipur-Sunset": "jaipur-sunset",
  "30-Malabar-Spice": "malabar-spice",
  "31-Banaras-Festive": "banaras-festive",
};

async function optimizeAssets() {
  await fs.mkdir(OUT_PRODUCTS_DIR, { recursive: true });
  await fs.mkdir(OUT_BRAND_DIR, { recursive: true });

  let totalBytes = 0;
  let fileCount = 0;

  for (const [sourcePrefix, slug] of Object.entries(PRODUCT_SLUG_MAP)) {
    const jpgPath = path.join(SOURCE_IMAGES_DIR, `${sourcePrefix}.jpg`);
    const altPngPath = path.join(SOURCE_IMAGES_DIR, `${sourcePrefix}-02.png`);

    const bannerOut = path.join(OUT_PRODUCTS_DIR, `${slug}-banner.webp`);
    const cardOut = path.join(OUT_PRODUCTS_DIR, `${slug}-card.webp`);
    const altOut = path.join(OUT_PRODUCTS_DIR, `${slug}-alt.webp`);

    // 1. Banner (16:9 widescreen, 1600x900)
    const bannerInfo = await sharp(jpgPath)
      .resize(1600, 900, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(bannerOut);
    totalBytes += bannerInfo.size;
    fileCount += 1;

    // 2. Smart right-focused square crop for cards (900x900)
    const meta = await sharp(jpgPath).metadata();
    const imgWidth = meta.width ?? 2720;
    const imgHeight = meta.height ?? 1530;
    const cropSize = Math.min(imgHeight, imgWidth);
    const left = Math.max(0, Math.min(1160, imgWidth - cropSize));
    const top = Math.max(0, Math.floor((imgHeight - cropSize) / 2));

    const cardInfo = await sharp(jpgPath)
      .extract({ left, top, width: cropSize, height: cropSize })
      .resize(900, 900)
      .webp({ quality: 80 })
      .toFile(cardOut);
    totalBytes += cardInfo.size;
    fileCount += 1;

    // 3. Alternate angle close-up (1000x1000)
    const altInfo = await sharp(altPngPath)
      .resize(1000, 1000, { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(altOut);
    totalBytes += altInfo.size;
    fileCount += 1;
  }

  // Brand emblem (640x640, WebP q90)
  const logoOut = path.join(OUT_BRAND_DIR, "logo-emblem.webp");
  const logoInfo = await sharp(SOURCE_LOGO_PATH)
    .resize(640, 640, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 1 } })
    .webp({ quality: 90 })
    .toFile(logoOut);
  totalBytes += logoInfo.size;
  fileCount += 1;

  // Favicon from full uncropped brand logo (256x256 PNG)
  const iconInfo = await sharp(SOURCE_LOGO_PATH)
    .resize(256, 256, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 1 },
    })
    .png()
    .toFile(OUT_ICON_PATH);
  totalBytes += iconInfo.size;
  fileCount += 1;

  // Remove boilerplate favicon.ico if present
  try {
    await fs.unlink(OLD_FAVICON_PATH);
    console.log("Removed boilerplate app/favicon.ico");
  } catch {
    // Already removed
  }

  const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(`Optimized ${fileCount} files totaling ${totalMB} MB`);
  console.log(`  - Products: ${Object.keys(PRODUCT_SLUG_MAP).length * 3} WebP files in public/images/products/`);
  console.log(`  - Brand emblem: public/images/brand/logo-emblem.webp (${(logoInfo.size / 1024).toFixed(1)} KB)`);
  console.log(`  - Favicon: app/icon.png (${(iconInfo.size / 1024).toFixed(1)} KB)`);
}

optimizeAssets().catch((err) => {
  console.error("Asset optimization failed:", err);
  process.exit(1);
});
