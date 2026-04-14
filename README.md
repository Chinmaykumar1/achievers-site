# Achievers Institute — Official Website

> **"Where Discipline Meets Excellence"**
>
> An elite coaching institute for IIT-JEE, NEET, CUET & Classes 9–12.
> Founded by an IIT Engineer and an Indian Army Officer.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| shadcn/ui | UI components |
| React Hook Form + Zod | Form validation |
| canvas-confetti | Success animation |
| Lucide React | Icons |
| Google Fonts (Poppins + Playfair Display) | Typography |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — Hero, Stats, Why Achievers, Courses, Super 30, Founders, Testimonials |
| `/courses` | Detailed course cards for JEE, NEET, CUET, Foundation 9–12 |
| `/our-story` | Founding vision, founders' bios, timeline, values |
| `/contact` | Contact form, address, phone, email |
| `/careers` | Open positions, expandable job cards, apply flow |
| `/register` | ⭐ Scholarship Test registration form with confetti success modal |
| `/api/register` | POST endpoint — stores registrations in memory, returns ID |

---

## Key Components

```
components/
├── Navbar.tsx           # Sticky navbar — transparent → solid navy on scroll
├── Footer.tsx           # 4-column footer with social links
├── SectionHeading.tsx   # Animated heading with gold underline
├── CTABanner.tsx        # Reusable CTA banner with date badge
├── CourseCard.tsx       # Hover-lift course cards
├── FeatureCard.tsx      # Glass-effect feature cards (for dark sections)
├── FounderCard.tsx      # Founder profile cards with image
├── TestimonialCard.tsx  # Star rating testimonial cards
├── StatsStrip.tsx       # Animated number counters
├── SuperThirtyGrid.tsx  # 30-avatar grid visualization
├── RegistrationForm.tsx # Full form with React Hook Form + Zod validation
└── SuccessModal.tsx     # Confetti success modal with Registration ID
```

---

## Registration API

The `/api/register` route stores submissions in an in-memory array (demo).

**To go live**, replace with one of:
- **Google Sheets** via [sheets.googleapis.com](https://developers.google.com/sheets)
- **Firebase Firestore** — `npm install firebase`
- **Supabase** — `npm install @supabase/supabase-js`
- **Resend** (email confirmation) — `npm install resend`

---

## Design System

```
Colors:
  Navy:  #0A1F44 (primary)
  Gold:  #F5B700 (accent)
  White: #ffffff
  Gray:  #f8fafc (bg), #6b7280 (text)

Fonts:
  Headings: Playfair Display (serif)
  Body:     Poppins (sans-serif)

Radius: rounded-2xl (1rem), rounded-3xl (1.5rem)
```

---

## Production Build

```bash
npm run build
npm run start
```

---

## Deploy to Vercel (Free)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Click Deploy

Your site will be live at `https://achievers-site.vercel.app` (or custom domain).

---

## License

© 2026 Achievers Institute. All rights reserved.
