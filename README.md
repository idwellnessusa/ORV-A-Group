# ORVÉA Group — Production Website

A world-class luxury website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
# Install dependencies
npm install

# Copy env template and configure email
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Smooth scroll navigation** — Desktop and mobile, with active section indicator
- **Working contact form** — Validation, loading/success/error states, luxury animations
- **Email delivery** — Resend (primary) → Nodemailer SMTP (fallback) → mailto (client fallback)
- **Cinematic design** — Film grain, parallax, ambient lights, scan lines, editorial typography
- **Fully responsive** — Mobile-first, tested at all breakpoints
- **Production-ready** — SEO metadata, accessibility, clean architecture

## Email Configuration

You need **one** of these configured in `.env.local`:

### Option 1: Resend (Recommended for Vercel)

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain (`orveagroup.com`)
3. Create an API key
4. Add to `.env.local`:

```
RESEND_API_KEY=re_xxxxxxxxx
RESEND_FROM_EMAIL="ORVÉA Group <hello@orveagroup.com>"
```

### Option 2: Nodemailer SMTP

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### No email configured?

The form still works — inquiries are logged to the server console, and the client opens a `mailto:` link as fallback.

## Project Structure

```
src/
├── app/
│   ├── api/contact/route.ts   # Email API endpoint
│   ├── globals.css             # Brand CSS variables + base styles
│   ├── layout.tsx              # Root layout + SEO metadata
│   └── page.tsx                # Main page (assembles all sections)
├── components/
│   ├── Nav.tsx                 # Fixed nav + mobile menu + active section
│   ├── Hero.tsx                # Cinematic hero with parallax
│   ├── About.tsx               # Philosophy + metrics
│   ├── Editorial.tsx           # Full-screen editorial statements
│   ├── Services.tsx            # 12 service cards with hover effects
│   ├── Process.tsx             # 6-step timeline
│   ├── Work.tsx                # Case studies
│   ├── WhyAndTestimonials.tsx  # Differentiators + client quotes
│   ├── Contact.tsx             # Luxury consultation form
│   ├── Footer.tsx              # Navigation + contact links
│   ├── RevealText.tsx          # Scroll-reveal animation wrapper
│   ├── Stagger.tsx             # Staggered animation wrapper
│   └── Grain.tsx               # Film grain texture overlay
└── lib/
    ├── hooks.ts                # useOnScreen, useActiveSection, scrollToSection
    └── constants.ts            # Contact info constants
```

## Deploy to Vercel

```bash
npm run build   # Verify build succeeds
```

Then push to GitHub and import in [vercel.com](https://vercel.com). Add your `RESEND_API_KEY` in Vercel → Settings → Environment Variables.

## Brand Tokens

| Token       | Value     |
|-------------|-----------|
| Black       | `#12100e` |
| Deep        | `#0a0908` |
| Ivory       | `#f5f0eb` |
| Gold/Beige  | `#c6b7a4` |
| Muted       | `#7d7268` |
| Serif       | Cormorant Garamond |
| Sans        | Outfit    |

## Contact

- **Email:** hello@orveagroup.com
- **Phone:** 888-616-4031
- **Instagram:** [@ORVEA_Group](https://instagram.com/ORVEA_Group)
