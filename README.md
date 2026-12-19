# Nandhakumar Chinnasami — Portfolio

Personal portfolio website of **Nandhakumar Chinnasami**, Full Stack Developer (MERN, React, TypeScript, Next.js) based in Tamil Nadu, India.

## Overview

- **Routes**:
  - `/` — Main editorial portfolio featuring an interactive Three.js hero, philosophy orbit, capabilities, interactive project case studies, dual-lens (Client & Developer) Engineering Lab, process breakdown, filterable toolbox, and Web3Forms contact workflow.
  - `/about` — Full career profile covering work experience at Siddha AI, full-stack internship at SAN Technovation, education, and languages.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Typography**: Tailwind CSS v4, Space Grotesk, Manrope, DM Mono
- **Motion & 3D**: GSAP (`ScrollTrigger`, `ScrambleTextPlugin`), Framer Motion, Three.js
- **Contact Delivery**: Web3Forms (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables by copying `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Add your Web3Forms key to `.env.local`:

   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript typecheck

## Author

**Nandhakumar Chinnasami**

- GitHub: [github.com/nandhakumar-official](https://github.com/nandhakumar-official)
- LinkedIn: [linkedin.com/in/nandhakumar-chinnasami](https://www.linkedin.com/in/nandhakumar-chinnasami/)
- Email: `nandhakumarchinnasami@gmail.com`
