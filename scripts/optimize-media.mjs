import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const brandDir = path.join(root, 'public', 'media', 'brand')
const productsDir = path.join(root, 'public', 'media', 'products')
const assetsDir = path.join(root, 'src', 'assets')

await fs.mkdir(assetsDir, { recursive: true })

async function writePointer(name, payload) {
  await fs.writeFile(
    path.join(assetsDir, `${name}.asset.json`),
    JSON.stringify(payload, null, 2) + '\n',
    'utf8',
  )
}

// 1. Optimize Logo (auto-trim uneven white margin, transparent circle mask, WebP + favicon)
const logoInput = path.join(brandDir, 'amrutha-logo.jpg')
const logoWebp = path.join(brandDir, 'amrutha-logo.webp')
const logoCleanJpg = path.join(brandDir, 'amrutha-logo-clean.jpg')
const rawLogo = await sharp(logoInput).raw().toBuffer({ resolveWithObject: true })
let minX = rawLogo.info.width,
  minY = rawLogo.info.height,
  maxX = 0,
  maxY = 0
for (let y = 0; y < rawLogo.info.height; y++) {
  for (let x = 0; x < rawLogo.info.width; x++) {
    const idx = (y * rawLogo.info.width + x) * rawLogo.info.channels
    if (
      rawLogo.data[idx] < 238 ||
      rawLogo.data[idx + 1] < 238 ||
      rawLogo.data[idx + 2] < 238
    ) {
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
}
const cx = (minX + maxX) / 2
const cy = (minY + maxY) / 2
const insetR = (Math.min(maxX - minX, maxY - minY) / 2) * 0.968
const cropSize = Math.round(insetR * 2)
const cropRect = {
  left: Math.max(0, Math.round(cx - insetR)),
  top: Math.max(0, Math.round(cy - insetR)),
  width: cropSize,
  height: cropSize,
}
const circleMask = (sz) =>
  Buffer.from(
    `<svg width="${sz}" height="${sz}" xmlns="http://www.w3.org/2000/svg"><circle cx="${sz / 2}" cy="${sz / 2}" r="${sz / 2}" fill="#fff"/></svg>`,
  )

const logoInfo = await sharp(logoInput)
  .extract(cropRect)
  .resize(512, 512)
  .ensureAlpha()
  .composite([{ input: circleMask(512), blend: 'dest-in' }])
  .webp({ quality: 92, alphaQuality: 95 })
  .toFile(logoWebp)

await sharp(logoInput).extract(cropRect).resize(512, 512).jpeg({ quality: 90 }).toFile(logoCleanJpg)

// Favicon 192px & 64px (transparent circle corners)
await sharp(logoInput)
  .extract(cropRect)
  .resize(192, 192)
  .ensureAlpha()
  .composite([{ input: circleMask(192), blend: 'dest-in' }])
  .png()
  .toFile(path.join(root, 'public', 'icon-192.png'))
await sharp(logoInput)
  .extract(cropRect)
  .resize(64, 64)
  .ensureAlpha()
  .composite([{ input: circleMask(64), blend: 'dest-in' }])
  .png()
  .toFile(path.join(root, 'public', 'favicon.png'))

await writePointer('amrutha-logo', {
  url: '/media/brand/amrutha-logo.webp',
  fallbackUrl: '/media/brand/amrutha-logo-clean.jpg',
  alt: 'Amrutha Nature Foods emblem featuring a traditional Indian farmhouse framed by coconut palms and sunlit paddy fields',
  width: logoInfo.width,
  height: logoInfo.height,
  mimeType: 'image/webp',
})

// 2. Hero poster fallback (Deep Green editorial canvas with user's actual circular logo centered — zero invented food imagery)
// If the owner later extracts a video frame via ffmpeg to public/media/brand/hero-poster.webp, skip overwriting it if marker absent.
const heroPosterPath = path.join(brandDir, 'hero-poster.webp')
const emblemBuf = await sharp(logoInput)
  .resize(360, 360, { fit: 'contain' })
  .toBuffer()

await sharp({
  create: {
    width: 1600,
    height: 900,
    channels: 4,
    background: { r: 3, g: 56, b: 32, alpha: 1 }, // Deep Green #033820
  },
})
  .composite([{ input: emblemBuf, gravity: 'center' }])
  .webp({ quality: 85 })
  .toFile(heroPosterPath)

// OG share card (1200x630 Deep Green + user's actual logo)
await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: { r: 6, g: 75, b: 46, alpha: 1 }, // Forest Green #064B2E
  },
})
  .composite([
    {
      input: await sharp(logoInput).resize(340, 340, { fit: 'contain' }).toBuffer(),
      gravity: 'center',
    },
  ])
  .jpeg({ quality: 86 })
  .toFile(path.join(brandDir, 'og-amrutha.jpg'))

await writePointer('hero-poster', {
  url: '/media/brand/hero-poster.webp',
  alt: 'Amrutha Nature Foods — Experience the Pure Goodness of Nature',
  width: 1600,
  height: 900,
  mimeType: 'image/webp',
})

// 3. Hero video pointer
const videoStat = await fs.stat(path.join(brandDir, 'hero-video-no-text.mp4'))
await writePointer('hero-video', {
  url: '/media/brand/hero-video-no-text.mp4',
  poster: '/media/brand/hero-poster.webp',
  alt: 'Amrutha Nature Foods background film showcasing natural ingredients',
  mimeType: 'video/mp4',
  bytes: videoStat.size,
})

// 4. Optimize all product photos to WebP (900x900)
const productFiles = (await fs.readdir(productsDir)).filter((f) => f.endsWith('.jpg')).sort()
for (const file of productFiles) {
  const slug = path.basename(file, '.jpg')
  const srcPath = path.join(productsDir, file)
  const outPath = path.join(productsDir, `${slug}.webp`)
  const info = await sharp(srcPath)
    .resize(900, 900, { fit: 'cover' })
    .webp({ quality: 84 })
    .toFile(outPath)

  const displayName = slug
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ')

  await writePointer(`product-${slug}`, {
    url: `/media/products/${slug}.webp`,
    fallbackUrl: `/media/products/${file}`,
    alt: `Amrutha Nature Foods ${displayName} in a wooden bowl with fresh whole ingredients`,
    width: info.width,
    height: info.height,
    mimeType: 'image/webp',
  })
}

console.log(`Optimized logo, hero poster, OG image, and ${productFiles.length} product images to WebP.`)
