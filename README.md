<div align="center">
  <img src="./.github/readme/hero-banner.svg" alt="Sahaj Portfolio Banner" width="100%" />
  <br /><br />
  <img src="./.github/readme/typing-line.svg" alt="Animated Highlights" width="100%" />
  <br /><br />
  <p>
    <img src="https://img.shields.io/badge/React-18.3-14161a?style=for-the-badge&logo=react&logoColor=61dafb" alt="React" />
    <img src="https://img.shields.io/badge/Vite-6.0-14161a?style=for-the-badge&logo=vite&logoColor=ffd62e" alt="Vite" />
    <img src="https://img.shields.io/badge/Framer_Motion-11.15-14161a?style=for-the-badge&logo=framer&logoColor=ff6898" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Lucide_Icons-React-14161a?style=for-the-badge" alt="Lucide Icons" />
  </p>
</div>

---

# What Is This Project?
<sub>A compact, interactive personal portfolio website designed &amp; built for <strong>Sahaj</strong> (B.E. CSE student, product designer, and frontend builder).</sub>

- **Purpose**: Showcases selected product/AI design work, code experiments, education timeline, technical toolkit, and personal hobbies inside one fast single-page React app.
- **Look & Feel**: Editorial typography mixed with tactile hand-drawn hover doodles, monochrome page transitions, and a cream dot-grid interactive scrapbook aesthetic.
- **Responsive Experience**: Full desktop sticky navbar + a mobile hamburger navigation drawer making **Home**, **Work**, **Sidequests**, **About Me**, **Contact**, and **S-AI** accessible on any screen size.

---

## Core Pages & Interactive Features

### 1. Home Hero & Transitions
<sub>Animated entry experience and monochrome visual effects.</sub>

- **First-Load Preloader**: Clean white intro animating **Sahaj** letter-by-letter with a progress bar zoom reveal.
- **3D Risograph Unboxing**: One-time isometric cobalt-blue box opening to reveal clickable **Building in Code**, **Designing AI Products**, and **Storytelling + Play** cards.
- **Pixel Theme Switch (`Dark Mode ↔ White Mode`)**: Top-to-bottom pixel wipe overlay powered by the canvas `<PixelTransition />` component.
- **Navigation Effects**: Zoom-in page transitions, 5-tile staggered loader on **About**, progressive bottom scroll blur veil, scroll-blur reveals, and a curved moving SVG highlight strip.

### 2. Work & Sidequests
<sub>Real video prototypes, system specs, and experiments.</sub>

- **Work Gallery**: Video project demos (*AI agent in the taskbar*, *Quick view shortcuts*, *Desktop home experience*) plus a **9-screen Design System Case Study modal**.
- **Neo-Brutalist Testimonials**: Interactive overlapping 3-card feedback cluster (*What They Say?*).
- **Sidequests**: Playful masonry grid of creative web toys and prototypes.

### 3. About Me, Education & Toolkit
<sub>Background, story, academic journey, and organized skills.</sub>

- **Featured Build Story**: Highlights bringing **Sonu Diesel Bhatti** (`sonu-disel-bathi.vercel.app`) online end-to-end.
- **Toolkit (Inline SVG Logos)**: Clean white pill tags organized by **Frontend** (`React`, `TypeScript`, `HTML5 / CSS3`, `Tailwind`, `Vite`), **Backend** (`Supabase`, `Java`, `SQL`, `JDBC`, `Firebase`, `Redis`), **AI & Automation** (`n8n`, `Make`, `OpenAI / Claude API`, `AI Agent Orchestration`), and **Other** (`Figma`, `Linux / CLI`, `Vercel`, `Netlify`, `Railway`, `GitHub`, `Python`, `C`, `C++`).
- **Education Timeline**:
  - **Chitkara University** — *B.E. in Computer Science & Engineering* (`2025 – 2029`)
  - **Kendriya Vidyalaya No. 1, A.F.S. Sirsa** — *Class XII, Senior Secondary* (`2024 – 2025`)
  - **Kendriya Vidyalaya No. 1, A.F.S. Sirsa** — *Class X, Secondary School* (`2023 – 2024`)

### 4. Interactive "My Hobbies" Folder Scrapbook
<sub>Triggered from the 3D folder button on the About page — 6 colorful folder tabs opening real interactive tools.</sub>

- **Drawing Studio**: Functional HTML5 `<canvas>` (mouse & touch) with pencil, eraser, shapes (*line, rectangle, circle, triangle, star*), color palette, brush size slider, undo stack, clear, and PNG export.
- **Gaming Gallery**: Clickable emblem cards for **PUBG / BGMI**, **Free Fire**, **Roblox**, **Clash of Clans**, **Brawl Stars**, **Call of Duty**, and **GTA V**.
- **Listening Music**: Real `<audio>` player for **Saiyaara** and **Barbaad** featuring iTunes Search 30s official preview loading, local audio upload, seek bar, Spotify/YT links, and optional `.lrc` sync.
- **Philosophy**: Thinker cards with custom ink portraits, teachings, and expandable notes for **Osho**, **J. Krishnamurti**, **Friedrich Nietzsche**, **Marcus Aurelius**, **Socrates**, and **Alan Watts**.
- **Psychology**: Topic chips with plain-language explanations and real-life examples covering human behaviour, emotional intelligence, cognitive biases, body language, decision making, and recognizing manipulation ethically.
- **Sports**: Visual gallery featuring **Badminton** *(My Favourite Sport)*, **Cricket**, **Volleyball**, and **Football**.

### 5. S-AI (`Ask Sahaj`) Sidebar
<sub>Frontend portfolio assistant drawer.</sub>

- **Instant Q&A**: Right-hand slide-over chat interface answering questions about Sahaj’s work, product strategy, stack, education, hobbies, and contact links with quick navigation chips.

---

## Project Structure
<sub>Cleanly separated components and media folders — zero unused assets.</sub>

```text
├── .github/readme/             # Animated SVG banners & wave footer for README
├── public/assets/
│   ├── about/                  # Portrait photo
│   ├── brand/                  # Navbar S logo
│   ├── education/              # School & university official logos
│   ├── hero/                   # Hero cards, glow & squiggle underline
│   ├── nav/                    # Active link highlight strokes
│   └── work/
│       ├── case-study-design-system/  # 9 Design System walkthrough screens
│       ├── icons/              # Work section title icons
│       └── videos/             # Project demo WebMs & poster
└── src/
    ├── App.jsx                 # Page routing, theme state & transition overlays
    ├── data/portfolioData.js   # Asset manifest, projects, education & toolkit data
    ├── styles/portfolio.css    # Complete light/dark responsive stylesheet
    └── components/
        ├── hobbies/            # 6 interactive hobby experiences & data
        ├── HobbiesModal.jsx    # 3D folder grid modal controller
        ├── PixelTransition.jsx # React Bits canvas pixel transition engine
        └── ...                 # Navbar, HomeHero, WorkPage, AboutPage, SahajAISidebar, Footer
```

---

## Run Locally
<sub>Requires Node.js 18+</sub>

- **Install packages**: `npm install`
- **Start dev server**: `npm run dev`
- **Build for production**: `npm run build`
- **Preview build**: `npm run preview`

---

## Connect

- **Email**: `sahajsingh81844@gmail.com`
- **GitHub**: [github.com/SAHAJCSE](https://github.com/SAHAJCSE)
- **LinkedIn**: [linkedin.com/in/sahaj-☆-91a1b8419](https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/)
- **Instagram**: [@sahaj_pvt.67](https://www.instagram.com/sahaj_pvt.67/)

<br />
<div align="center">
  <img src="./.github/readme/wave-footer.svg" alt="Footer Wave" width="100%" />
</div>
