# 360Vision.ai — Next.js Application

A production-ready Next.js 14 (App Router) conversion of the 360Vision.ai landing page with full Light/Dark theme support, React Hook Form validation, a services layer, and clean component architecture.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
360vision-nextjs/
├── app/
│   ├── layout.tsx          # Root layout — metadata + ThemeProvider
│   └── page.tsx            # Home page (assembles all sections)
├── components/
│   ├── Navbar.tsx / .module.css
│   ├── Hero.tsx / .module.css
│   ├── Stats.tsx / .module.css
│   ├── Solutions.tsx / .module.css
│   ├── Compare.tsx / .module.css
│   ├── HowItWorks.tsx / .module.css
│   ├── Industries.tsx / .module.css
│   ├── Features.tsx / .module.css
│   ├── CTABanner.tsx / .module.css
│   ├── FAQ.tsx / .module.css          ← accordion, client component
│   ├── Contact.tsx / .module.css      ← React Hook Form + validation
│   ├── Footer.tsx / .module.css
│   ├── ThemeToggle.tsx / .module.css  ← Light/Dark toggle switch
│   └── ScrollRevealInit.tsx           ← IntersectionObserver reveal
├── context/
│   └── ThemeContext.tsx    # Theme state (Context API + localStorage)
├── hooks/
│   ├── useLiveClock.ts     # Updates HUD time every second
│   ├── useNavScroll.ts     # Adds border to nav on scroll
│   └── useScrollReveal.ts  # IntersectionObserver for .reveal elements
├── services/
│   └── contactService.ts   # API abstraction for the contact form
├── styles/
│   └── globals.css         # CSS variables for both themes + global styles
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🎨 Theme System

| Feature | Implementation |
|---------|---------------|
| Toggle | `ThemeToggle` button in Navbar |
| Storage | `localStorage` key `theme` |
| Strategy | `dark` / `light` class on `<html>` |
| Default | Respects `prefers-color-scheme` system preference |
| Variables | All colors via CSS custom properties in `styles/globals.css` |

---

## 📋 Tech Stack

- **Next.js 14** — App Router, Server + Client Components
- **TypeScript** — strict mode
- **CSS Modules** — scoped styles per component
- **React Hook Form** — contact form validation
- **Context API** — theme management

---

## 🔌 Connecting a Real API

Open `services/contactService.ts` and replace the simulated response with your real endpoint:

```ts
const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
return res.json();
```

---

## 🏗️ Build for Production

```bash
npm run build
npm start
```

---

## 📦 Deploy

Works out-of-the-box with **Vercel**:

```bash
npx vercel
```
