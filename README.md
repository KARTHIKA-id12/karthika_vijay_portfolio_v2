# Karthika V — Portfolio Website

A premium futuristic developer portfolio built with React.js, Tailwind CSS, and Framer Motion.

---

## ✨ Features

- 🚀 Animated loader / page transitions
- 🌌 Particle canvas background
- 🖱️ Custom cursor with glow ring
- 🔭 Scroll-triggered reveal animations
- 💎 Glassmorphism cards throughout
- 🎨 Aurora animated backgrounds
- ✍️ Typewriter role animation
- 🔍 Project filter by category
- 📬 Animated contact form
- 📱 Fully responsive (mobile-first)
- ⚡ Vite + React — blazing fast builds
- 🚢 Vercel deployment-ready

---

## 📁 Folder Structure

```
karthika-portfolio/
│
├── public/
│   ├── favicon.svg          ← Add your favicon here
│   └── resume.pdf           ← ⚠️ PLACE YOUR RESUME HERE
│
├── src/
│   ├── components/
│   │   ├── sections/        ← All page sections
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── CodingProfiles.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   ├── ui/              ← Reusable UI components
│   │   │   ├── CustomCursor.jsx
│   │   │   └── SectionWrapper.jsx
│   │   │
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   │
│   ├── data/
│   │   └── portfolio.js     ← ⚠️ ALL YOUR CONTENT IS HERE
│   │
│   ├── hooks/
│   │   └── useScrollAnimation.js
│   │
│   ├── App.jsx              ← Root component
│   ├── main.jsx             ← Entry point
│   └── index.css            ← Global styles + Tailwind
│
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json              ← Vercel SPA routing
└── .gitignore
```

---

## 🔧 Customization Guide

### 1. Update Your Content
All portfolio data lives in **one file**: `src/data/portfolio.js`

Edit these exports:
| Export | What to Update |
|---|---|
| `personalInfo` | Name, tagline, email, social links |
| `stats` | Your stats (LeetCode, CodeChef, etc.) |
| `about` | Your bio paragraphs |
| `skills` | Programming languages & tools |
| `projects` | Project details & tech stacks |
| `achievements` | Awards and badges |
| `certifications` | Course completions |
| `experience` | Internship / work history |
| `codingProfiles` | Platform links & descriptions |

### 2. Add Your Resume
Place your resume PDF at: `public/resume.pdf`
The Download Resume button in the Hero section links directly to it.

### 3. Add Your Photo (Optional)
In `src/components/sections/About.jsx`, replace the `GraduationCap` icon inside the avatar div with:
```jsx
<img src="/profile.jpg" alt="Karthika V" className="w-full h-full object-cover" />
```
Then place `profile.jpg` in the `public/` folder.

### 4. Add Project Screenshots (Optional)
In `src/components/sections/Projects.jsx`, you can replace the gradient header with:
```jsx
<img src={`/projects/${project.id}.jpg`} alt={project.title} className="w-full h-full object-cover" />
```
Place images in `public/projects/1.jpg`, `public/projects/2.jpg`, etc.

### 5. Update Colors / Theme
Open `src/index.css` — all CSS variables and utility classes are defined there.
Key gradient palette: violet → cyan → pink.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Navigate into the project folder
cd karthika-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output is in the /dist folder
```

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Settings:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click Deploy ✅

---

## 📦 Tech Stack

| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Animations & transitions |
| Lucide React | Icon library |

---

## 🎨 Design Highlights

- **Font**: Sora (display) + DM Sans (body) + JetBrains Mono (code)
- **Theme**: Deep dark (#050508) with violet/cyan/pink accents
- **Effects**: Glassmorphism, particle canvas, animated borders, aurora gradients
- **Cursor**: Custom glowing cursor with trailing ring (desktop only)

---

Made with ❤️ for Karthika V
