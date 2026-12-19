# Light-Mode & AI Assistant Image Asset Prompts

This document inventories every image asset in the Azercell web application and records the exact Nano Banana (`generate_image`) prompt used for each generated asset.

## Complete Image Inventory

| Asset | Dark File | Light File | Where Used | Action Taken |
| --- | --- | --- | --- | --- |
| Official Azercell logo | `/public/brand/azercell-mark.png` (from `/public/assets/aistudio/Azercell_logo_33200269.png`) | Same (crisp white tile in both modes) | Sidebar rail, Login/Signup headers, favicon, OG metadata | **Replaced globally.** See `/docs/desktop-redesign-image-prompts.md` for full brand asset breakdown. |
| Account header & Quick Actions flowing waves | `/src/assets/images/account_header_background_1797668458935.jpg` | `/src/assets/images/account_header_bg_light_1797672865152.jpg` | `AppHeader` (Home, Products, Payments, Benefits, More), `TariffDetails` header, and `HomePage` Quick Actions container | **Generated light counterpart** using dark asset as visual reference. Reused across Quick Actions with theme-specific CSS readability overlays. |
| Authentication connectivity sculpture | `/src/assets/images/auth_connectivity_art_1797667265345.jpg` | `/src/assets/images/auth_connectivity_light_1797672865937.jpg` | `AuthArtwork` (`/login` and `/signup`, desktop panel & mobile banner) | **Generated light counterpart** using dark asset as visual reference. |
| AI Assistant header banner | `/src/assets/images/assistant_header_dark_1797672866485.jpg` | `/src/assets/images/assistant_header_light_1797672866361.jpg` | `ChatInterface` top header banner (`/assistant`) | **Generated dedicated dark & light pair** matched to the Azercell violet/indigo wave visual language. |
| UI & social app icons | Lucide React SVG icons | Same (CSS variables) | Navigation, cards, buttons, forms, social app indicators | **Not regenerated.** Vector icons adapt cleanly via semantic CSS theme tokens (`--accent-text`, `--social-tiktok-color`, etc.). |

---

## Generated Asset Prompts

### 1. Homepage Account Header & Quick Actions — Light Mode

- **Source reference image:** `/src/assets/images/account_header_background_1797668458935.jpg`
- **Generated light image:** `/src/assets/images/account_header_bg_light_1797672865152.jpg`
- **Aspect ratio:** `16:9`
- **Where used:** `AppHeader`, `TariffDetails` header, and `HomePage` Quick Actions container (`SimKredit`, `Buy Internet`, `SIM Settings`).
- **Crop & composition instructions:** Positioned with `object-cover object-right sm:object-center` so rising wave curves stay concentrated on the right while leaving calm negative space on the left behind account details. In Quick Actions, paired with `--quick-scrim-1` and `--quick-scrim-2` lavender overlays so the three action labels remain crisp in Light Mode without competing with the pattern.
- **Exact prompt used:**

```text
Light-mode counterpart of the reference abstract telecommunications wave banner. Preserve the exact sweeping silk-like flowing curves, delicate fine parallel signal lines, and diagonal rising composition concentrated on the right side with open calm negative space on the left side. Transform the entire palette to airy luxury light tones: soft lavender (#EDE5F8), pale periwinkle (#E6E8FB), crisp off-white pearl (#F7F5FA), and delicate translucent violet and indigo ribbons (#8955D8, #A78BFA, #6E7BE8) with subtle satin luminosity and controlled highlights. Refined depth and smooth atmospheric layering suitable as a calm banner background behind dark #211A2B typography. Minimalist modern telecommunications brand aesthetic. Strictly no text, no letters, no numbers, no logos, no icons, no particles, no watermarks, no robots, no neon cyberpunk colors.
```

---

### 2. Authentication Connectivity Sculpture — Light Mode

- **Source reference image:** `/src/assets/images/auth_connectivity_art_1797667265345.jpg`
- **Generated light image:** `/src/assets/images/auth_connectivity_light_1797672865937.jpg`
- **Aspect ratio:** `3:4`
- **Where used:** `AuthArtwork` on `/login` and `/signup` (desktop brand panel and mobile compact banner).
- **Crop & composition instructions:** Rendered with `object-cover object-center` inside `AuthArtwork` with top/bottom gradient scrims (`--auth-scrim-v`, `--auth-scrim-h`) ensuring dark `#211A2B` overlay text remains readable against the frosted glass studio composition.
- **Exact prompt used:**

```text
Light-mode counterpart of the reference abstract connectivity sculpture. Preserve the exact composition, centered translucent layered geometric ring sculpture, diagonal sweeping silk-glass energy ribbons flowing from lower-left to upper-right through the rings, generous negative space at the top and bottom, and subtle ground reflection. Transform the dark background into an airy, sophisticated studio environment of soft pearl off-white (#F6F3FA), pale lavender mist (#EAE2F6), and subtle periwinkle atmospheric fade. Render the geometric circular rings in frosted crystal clear glass with delicate lilac-gray refractions and clean specular edges. Render the flowing ribbons in elegant translucent violet, iris purple (#7138C8), soft orchid (#9D72E4), and periwinkle blue (#6372E8). High-resolution architectural glass rendering, refined studio lighting, serene premium telecom aesthetic suitable behind dark readable typography. Strictly no text, no letters, no numbers, no logos, no watermarks, no floating debris, no harsh glare.
```

---

### 3. AI Assistant Header Banner — Dark Mode

- **Source reference image:** None (new dedicated banner; styled to harmonize with `account_header_background_1797668458935.jpg`).
- **Generated dark image:** `/src/assets/images/assistant_header_dark_1797672866485.jpg`
- **Aspect ratio:** `16:9` (widest ratio supported by the image generation tool; cropped cleanly to a slim banner via `object-cover object-right`).
- **Where used:** `ChatInterface` top header banner only (`/assistant`). Conversation area and composer remain clean solid surfaces.
- **Crop & composition instructions:** Anchored with `object-cover object-right` and paired with `--assistant-scrim-1` / `--assistant-scrim-2` so flowing signal waves sit on the right while the assistant title and subtitle stay clear on the left across mobile and desktop widths.
- **Exact prompt used:**

```text
Wide minimalist abstract dark-mode header banner representing an intelligent telecommunications communication assistant. Deep velvety dark violet-indigo background (#140E24 fading smoothly into #211342 and #1A1B4B). On the right half, elegant flowing translucent communication ribbons and smooth layered acoustic-signal waves curve gracefully upward with fine delicate parallel frequency lines, softly illuminated in refined iris purple (#8039E8), amethyst (#A78BFA), and indigo (#5265E8). The left half remains calm, smooth, and uncluttered with generous dark negative space designed for crisp white header typography and status text. Calm, sophisticated, understated luxury telecom aesthetic. Strictly no robots, no human faces, no AI mascots, no brain icons, no sparkles, no text, no letters, no numbers, no logos, no watermarks, no excessive neon, no random floating objects.
```

---

### 4. AI Assistant Header Banner — Light Mode

- **Source reference image:** Mirrors composition and subject of `assistant_header_dark_1797672866485.jpg`.
- **Generated light image:** `/src/assets/images/assistant_header_light_1797672866361.jpg`
- **Aspect ratio:** `16:9`
- **Where used:** `ChatInterface` top header banner in Light Mode (`/assistant`).
- **Crop & composition instructions:** Anchored with `object-cover object-right` and paired with soft pearl/lavender readability scrims so the assistant title and demo subtitle (`#211A2B` / `#584F66`) remain effortlessly legible on both mobile and desktop.
- **Exact prompt used:**

```text
Wide minimalist abstract light-mode header banner representing an intelligent telecommunications communication assistant. Airy pearl off-white to pale lavender background (#F6F3FA fading smoothly into #EAE3F7 and #E5E8FA). On the right half, elegant flowing translucent communication ribbons and smooth layered acoustic-signal waves curve gracefully upward with fine delicate parallel frequency lines, softly shaded in refined soft violet (#8955D8), delicate lilac (#B499EC), and muted periwinkle indigo (#6B7AE6) with subtle translucent glass depth. The left half remains calm, smooth, and uncluttered with generous light negative space designed for crisp dark #211A2B header typography and status text. Calm, sophisticated, understated luxury telecom aesthetic. Strictly no robots, no human faces, no AI mascots, no brain icons, no sparkles, no text, no letters, no numbers, no logos, no watermarks, no excessive glow, no random floating objects.
```
