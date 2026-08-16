# Nagini's Mehendi & Makeup — Premium 3D Website

A luxury, interactive 3D business website for **Nagini's Mehendi and Makeup** — a premier bridal mehendi, makeup and hairstyling studio in Bengaluru, India.

Built entirely with **React + Three.js + SVG + CSS animations** — zero photographs, zero stock images, zero AI-generated images.

---

## Project

**Nagini's Mehendi & Makeup — Premium 3D Website**

A cinematic, image-free, interactive 3D bridal beauty website featuring:
- Procedural 3D mandala sculptures (Three.js / React Three Fiber)
- Six unique SVG mehendi pattern families
- Framer Motion scroll animations and hover effects
- Custom gold cursor with smooth lerp tracking
- Glassmorphism sticky navbar
- Fully responsive mobile layout

---

## Requirements

- **Node.js** v18+ (recommended: v20 LTS)
- **npm** v9+

---

## Installation

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

Opens at **http://localhost:5173/**

---

## Production Build

```bash
npm run build
```

Output goes to `dist/`. Build exits with code 0 (no errors).

---

## Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
naginis-mehendi/
├── index.html                    # HTML entry point (Google Fonts loaded here)
├── vite.config.js                # Vite configuration
├── postcss.config.js             # PostCSS (empty override)
├── package.json                  # Dependencies and scripts
├── package-lock.json             # Lockfile
├── README.md                     # This file
│
├── public/                       # Static public assets (none — all code-generated)
│
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root component — assembles all sections
    │
    ├── styles/
    │   └── globals.css           # 🎨 Design tokens, reset, animations, utilities
    │
    ├── data/
    │   └── index.js              # 📋 All business info, services, reviews, nav links
    │
    ├── components/
    │   ├── CustomCursor.jsx      # Gold dot + lerp ring cursor (desktop only)
    │   ├── Navbar.jsx            # Sticky nav with glassmorphism on scroll
    │   └── Footer.jsx            # Premium dark footer
    │
    ├── sections/
    │   ├── HeroSection.jsx       # Full-screen 3D mandala + hero text
    │   ├── AboutSection.jsx      # Self-drawing SVG vine + dual mandala
    │   ├── ServicesSection.jsx   # Six 3D hover service cards
    │   ├── MehendiSection.jsx    # Six procedural SVG pattern showcase
    │   ├── MakeupSection.jsx     # 3D mirror sculpture + editorial layout
    │   ├── HairstylesSection.jsx # 3D hair curve sculpture
    │   ├── GallerySection.jsx    # 8-card interactive 3D gallery
    │   ├── SignatureSection.jsx  # Mouse-interactive giant mandala sculpture
    │   ├── ReviewsSection.jsx    # Glass cards — genuine reviews only
    │   ├── ContactSection.jsx    # 3D location pin + call CTA
    │   └── CTASection.jsx        # Final CTA with animated mandala background
    │
    ├── three/
    │   └── Scenes.jsx            # 🔮 All React Three Fiber 3D scene components
    │
    └── patterns/
        └── MehendiPatterns.jsx   # 🌸 Six procedural SVG pattern generators
```

---

## How to Modify Business Information

Edit **`src/data/index.js`**:

```js
export const BUSINESS = {
  name:           "Nagini's",
  fullName:       "Nagini's Mehendi and Makeup",
  tagline:        "Where Tradition Meets Timeless Beauty",
  address:        "31, 9th Cross Rd, ...",
  phone:          "096634 26581",
  phoneLink:      "tel:09663426581",
  rating:         "5.0",
  reviewCount:    6,
  directionsUrl:  "https://www.google.com/maps/dir/...",
};
```

To update reviews, edit the `REVIEWS` array in the same file.  
To update services, edit the `SERVICES` array.

---

## How to Modify Colors

Edit **`src/styles/globals.css`** — Design Tokens section at the top:

```css
:root {
  --burgundy:    #6B0F1A;
  --maroon:      #800020;
  --wine:        #722F37;
  --ivory:       #F5F0E8;
  --champagne:   #F7E7CE;
  --gold:        #C9A84C;      /* ← primary accent */
  --gold-light:  #E8C97A;
  --gold-dim:    #8B6914;
  --warm-beige:  #D4B896;
  --dark-brown:  #2C1810;
  --near-black:  #0D0608;
  --black:       #080305;
}
```

---

## How to Modify Text

- **Hero headline** → `src/sections/HeroSection.jsx`
- **About copy** → `src/sections/AboutSection.jsx`
- **Service descriptions** → `src/data/index.js` (`SERVICES` array)
- **Footer tagline** → `src/components/Footer.jsx`
- **CTA headline** → `src/sections/CTASection.jsx`

---

## Where Components Are Located

| Type | Location |
|------|----------|
| Page sections | `src/sections/` |
| Reusable UI components | `src/components/` |
| Three.js / R3F 3D scenes | `src/three/Scenes.jsx` |
| SVG mehendi patterns | `src/patterns/MehendiPatterns.jsx` |
| Data / content | `src/data/index.js` |
| Global styles | `src/styles/globals.css` |

---

## Tech Stack

| Library | Purpose |
|---------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool |
| Three.js | 3D WebGL engine |
| @react-three/fiber | React renderer for Three.js |
| @react-three/drei | Three.js helpers |
| Framer Motion | Scroll + hover animations |
| Lucide React | Icons |
| Vanilla CSS | Styling (no Tailwind) |

---

## ✅ Zero-Image Verification

This project contains **zero photographic assets**.

All visuals are generated programmatically:

| Visual | Technology |
|--------|-----------|
| 3D Mandala | Three.js TorusGeometry + custom rings |
| Hair Sculpture | Three.js TubeGeometry + CatmullRomCurve3 |
| Mirror Sculpture | Three.js TorusGeometry + CircleGeometry |
| Location Pin | Three.js SphereGeometry + ConeGeometry |
| Mehendi Patterns | Procedural SVG (React components) |
| Particles | Three.js BufferGeometry + PointsMaterial |
| Gradients | CSS radial/linear gradients |
| Animations | Framer Motion + CSS keyframes |

```bash
# Verify no images in source code:
grep -r ".png\|.jpg\|.webp\|<img\|unsplash\|pexels" src/
# Returns: (no matches)
```

---

## Business Details

| Field | Value |
|-------|-------|
| Name | Nagini's Mehendi and Makeup |
| Category | Mehndi Designer |
| Address | 31, 9th Cross Rd, Chowdeshwari Nagar, Muniswara Nagar, Hegganahalli, Bengaluru, Karnataka 560058 |
| Phone | 096634 26581 |
| Rating | 5.0 / 5 |
| Reviews | 6 (Google) |
