const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

function isBackground(r, g, b, a) {
  if (a < 16) {
    return true;
  }

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max - min < 18 && min > 200;
}

async function trimLogo(file) {
  const ext = path.extname(file).toLowerCase();
  const { data, info } = await sharp(file).rotate().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (isBackground(data[i], data[i + 1], data[i + 2], data[i + 3])) {
        continue;
      }
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0) {
    return;
  }

  const pad = 4;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const cropWidth = Math.min(width - left, maxX - left + 1 + pad);
  const cropHeight = Math.min(height - top, maxY - top + 1 + pad);
  const cropped = await sharp(file)
    .rotate()
    .extract({ left, top, width: cropWidth, height: cropHeight })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < cropped.data.length; i += 4) {
    if (isBackground(cropped.data[i], cropped.data[i + 1], cropped.data[i + 2], cropped.data[i + 3])) {
      cropped.data[i + 3] = 0;
    }
  }

  const tmp = `${file}.tmp`;
  let output = sharp(cropped.data, {
    raw: {
      width: cropped.info.width,
      height: cropped.info.height,
      channels: 4,
    },
  }).resize({ width: 800, height: 400, fit: "inside", withoutEnlargement: true });

  if (ext === ".png") {
    output = output.png();
  } else if (ext === ".webp") {
    output = output.webp();
  } else {
    output = output.flatten({ background: "#ffffff" }).jpeg({ quality: 90 });
  }

  await output.toFile(tmp);
  fs.renameSync(tmp, file);
}

async function trimClientLogos(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }

  const files = fs.readdirSync(dir).filter((name) => /\.(png|jpe?g|webp)$/i.test(name) && !name.endsWith(".tmp"));

  for (const name of files) {
    await trimLogo(path.join(dir, name));
  }
}

module.exports = trimClientLogos;
