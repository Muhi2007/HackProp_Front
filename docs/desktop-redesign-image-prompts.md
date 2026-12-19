# Desktop Redesign Image Prompts & Asset Log

This document records the package promotional card artwork generated for the desktop redesign (`>= 1025px`) and the global Azercell logo replacement.

## Package Card Artwork Inventory

| File | Dimensions | Variant | Where Used |
| --- | --- | --- | --- |
| `/public/images/package-art-violet.webp` | 1200×760 | Violet-to-Indigo | Home & Products promo package cards (`DigiMax 10GB`), Benefits promo card |
| `/public/images/package-art-indigo.webp` | 1200×760 | Indigo-to-Royal Blue | Home & Products promo package cards (`DigiMax 25GB`), Benefits promo card |
| `/public/images/package-art-magenta.webp` | 1200×760 | Magenta-to-Violet | Products promo package cards (`Premium+ 60GB`), Benefits promo card |

> Note: Source images were generated at `3:2` aspect ratio (`generate_image`, Nano Banana) with smooth matching violet/indigo/magenta gradient backgrounds so no jagged cutouts or CSS color-inversion filters are needed, then cropped and encoded to `1200×760` WebP in `public/images/`.

### Exact Prompts

#### 1. `public/images/package-art-violet.webp`
Source artifact: `/src/assets/images/package_art_violet_1797675140291.jpg`

```text
Abstract premium 3D telecom promo card artwork on a smooth rich deep violet-to-indigo gradient background (#6E28D9 on the left transitioning smoothly into #4F2BC2 and #3D3FD1 on the right). A large glossy translucent violet sphere with soft specular highlight and subtle inner lavender glow, partially cropped at the top-right corner. A smooth quarter-circle arc in pale lavender with soft satin finish anchored to the bottom-right corner. A faint translucent soft circle partially visible on the far bottom-left edge. Soft depth, gentle studio lighting, refined gradients, elegant and minimal. Shapes concentrated on the right 45% of the canvas, the left 55% smooth and uncluttered for crisp white typography. No text, no logos, no letters, no watermark, no robots, no faces, no particles.
```

#### 2. `public/images/package-art-indigo.webp`
Source artifact: `/src/assets/images/package_art_indigo_1797675142531.jpg`

```text
Abstract premium 3D telecom promo card artwork on a smooth rich deep indigo-to-royal-blue gradient background (#4338CA on the left transitioning smoothly into #3B49DF and #2B59D4 on the right). A large glossy translucent indigo-blue sphere with soft specular highlight and subtle inner periwinkle glow, partially cropped at the top-right corner. A smooth quarter-circle arc in soft periwinkle with soft satin finish anchored to the bottom-right corner. A faint translucent soft circle partially visible on the far bottom-left edge. Soft depth, gentle studio lighting, refined gradients, elegant and minimal. Shapes concentrated on the right 45% of the canvas, the left 55% smooth and uncluttered for crisp white typography. No text, no logos, no letters, no watermark, no robots, no faces, no particles.
```

#### 3. `public/images/package-art-magenta.webp`
Source artifact: `/src/assets/images/package_art_magenta_1797675141422.jpg`

```text
Abstract premium 3D telecom promo card artwork on a smooth rich vibrant magenta-purple-to-violet gradient background (#9333EA on the left transitioning smoothly into #A21CAF and #6D28D9 on the right). A large glossy translucent magenta-purple sphere with soft specular highlight and subtle inner soft-lilac glow, partially cropped at the top-right corner. A smooth quarter-circle arc in soft lilac with soft satin finish anchored to the bottom-right corner. A faint translucent soft circle partially visible on the far bottom-left edge. Soft depth, gentle studio lighting, refined gradients, elegant and minimal. Shapes concentrated on the right 45% of the canvas, the left 55% smooth and uncluttered for crisp white typography. No text, no logos, no letters, no watermark, no robots, no faces, no particles.
```

## Global Logo Replacement Assets

Source supplied attachment: `/public/assets/aistudio/Azercell_logo_33200269.png` (6144×6144 transparent RGBA PNG, deep purple ribbon mark).

| File | Dimensions | Purpose |
| --- | --- | --- |
| `/public/brand/azercell-mark-source.png` | 6144×6144 | Untouched backup copy of supplied source PNG |
| `/public/brand/azercell-mark.png` | 256×256 | Trimmed, padded transparent mark rendered by the reusable `Logo` / `AzercellLogo` component |
| `/public/brand/favicon-32.png` | 32×32 | Browser favicon (`index.html`) |
| `/public/brand/favicon.png` | 64×64 | High-DPI browser favicon (`index.html`) |
| `/public/brand/apple-touch-icon.png` | 180×180 | Apple touch icon (`index.html`) |

Dark/light theme handling uses a crisp subtle white/pearl rounded tile (`bg-white` on dark mode, soft light tile on light mode) so the official purple mark retains exact brand colors and high contrast without distortion or CSS inversion filters.
