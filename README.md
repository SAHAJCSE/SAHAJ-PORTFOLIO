# Sahaj — Interactive Portfolio

A playful, editorial, interactive developer & product design portfolio built with **React**, **Vite**, **Framer Motion**, and **Lucide React**.

---

## Highlights & Features

- **Intro Preloader & Isometric Unboxing**: Clean first-load wordmark preloader (`IntroPreloader`) followed by a one-time 3D isometric cobalt-blue risograph unboxing hero (`HomeHero`) with hoverable story cards.
- **Theme Switching with Pixel Transition**: Monochrome top-to-bottom pixel wipe transition between **White Mode** and **Dark Mode** powered by the `<PixelTransition />` canvas component (`PixelThemeOverlay`).
- **Page Transitions & Scroll Effects**: Zoom-in transitions for navigation (`WipeOverlay`), 5-tile loader for **About** (`TileLoaderOverlay`), scroll-linked blur reveals (`ScrollBlurReveal`), progressive bottom viewport blur (`BottomScrollBlur`), and a circular SVG highlight strip (`CurvedMarquee`).
- **Work Showcase & Case Studies**: Video project demos, an interactive 9-screen Design System case-study modal, and an overlapping 3-card neo-brutalist testimonial section (`WorkPage`).
- **About Me & Toolkit**: Personal introduction featuring **Sonu Diesel Bhatti**, categorized tech **Toolkit** (**Frontend**, **Backend**, **AI & Automation**, **Other**) with inline SVG logos (`TechLogo`), and an interactive **Hobbies** folder card.
- **Interactive 3D Folder Hobbies Scrapbook (`HobbiesModal`)**:
  - **Drawing Studio**: Mouse & touch HTML5 `<canvas>` with pencil, eraser, shapes (line, rectangle, circle, triangle, star), color palette, brush sizing, undo history, clear, and PNG download.
  - **Gaming Gallery**: Stylized game cards linking to official pages (**PUBG / BGMI**, **Free Fire**, **Roblox**, **Clash of Clans**, **Brawl Stars**, **Call of Duty**, **GTA V**).
  - **Listening Music**: Real `<audio>` playback with official iTunes Search API 30s previews when available, local audio file upload, seek bar, prev/next controls, Spotify & YouTube Music links, and optional `.lrc` synced lyrics.
  - **Philosophy**: Profiles with illustrated ink portraits, core ideas, teachings, and expandable notes (**Osho**, **J. Krishnamurti**, **Friedrich Nietzsche**, **Marcus Aurelius**, **Socrates**, **Alan Watts**).
  - **Psychology**: Interactive topic explorer covering human behaviour, emotional intelligence, cognitive biases, body language, decision making, and ethical manipulation awareness.
  - **Sports**: Visual gallery featuring **Badminton**, **Cricket**, **Volleyball**, and **Football**.
- **S-AI (`Ask Sahaj`) Drawer**: Frontend portfolio assistant sidebar (`SahajAISidebar`) answering questions about projects, stack, hobbies, and contact info.
- **Responsive Desktop & Mobile Navigation**: Sticky navbar with interactive hover doodles on desktop and a slide-down hamburger drawer (`Navbar`) giving mobile access to **Home**, **Work**, **Sidequests**, **About Me**, **Contact**, **S-AI**, and theme switching.

---

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Custom CSS (`src/styles/portfolio.css`, `src/components/PixelTransition.css`)

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── assets/
│       ├── about/                        # Portrait image
│       ├── brand/                        # Brand logo & home emblem
│       ├── decor/                        # Decorative SVGs
│       ├── footer/                       # Footer vector & cutout assets
│       ├── hero/                         # Hero cards, glow & squiggle SVGs
│       ├── nav/                          # Navbar highlight overlays
│       └── work/
│           ├── case-study-design-system/ # 9 numbered case-study screens
│           ├── icons/                    # Section title SVG icons
│           └── videos/                   # Project demo videos & poster
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js              # Portfolio projects, toolkit & asset manifest
    ├── styles/
    │   └── portfolio.css                 # Responsive light/dark styling
    └── components/
        ├── Navbar.jsx
        ├── HomeHero.jsx
        ├── WorkPage.jsx
        ├── SidequestsPage.jsx
        ├── AboutPage.jsx
        ├── HobbiesModal.jsx
        ├── SahajAISidebar.jsx
        ├── PixelTransition.jsx
        ├── PixelThemeOverlay.jsx
        ├── WipeOverlay.jsx
        ├── TileLoaderOverlay.jsx
        ├── IntroPreloader.jsx
        ├── BottomScrollBlur.jsx
        ├── ScrollBlurReveal.jsx
        ├── CurvedMarquee.jsx
        ├── DoodleWrapper.jsx
        ├── TechLogo.jsx
        ├── Footer.jsx
        └── hobbies/
            ├── hobbiesData.js
            ├── DrawingStudioModal.jsx
            ├── GamingGalleryModal.jsx
            ├── MusicPlayerModal.jsx
            ├── PhilosophyModal.jsx
            ├── PsychologyModal.jsx
            └── SportsGalleryModal.jsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Contact

- **Email**: `sahajsingh81844@gmail.com`
- **GitHub**: [github.com/SAHAJCSE](https://github.com/SAHAJCSE)
- **LinkedIn**: [linkedin.com/in/sahaj-☆-91a1b8419](https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/)
- **Instagram**: [@sahaj_pvt.67](https://www.instagram.com/sahaj_pvt.67/)
