# Shruti Sridhar | Portfolio

Personal portfolio website for Shruti Sridhar, AI/ML Engineer. Built with Next.js, Tailwind CSS, and Framer Motion. Pinterest-inspired masonry layout design.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Inter (Google Fonts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```

Static files are output to the `out/` directory.

## Deploy to GitHub Pages

1. Push this repository to GitHub.

2. Create a `.github/workflows/deploy.yml` file (included in this project).

3. In your GitHub repo settings, go to **Settings → Pages** and set the source to **GitHub Actions**.

4. Push to `main` branch; the site will automatically deploy.

### Manual Deploy

```bash
npm run build
```

Upload the contents of `out/` to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## Guestbook (real-time messages)

Visitors can leave messages on the home page; you see them in real time at **/messages**.

1. Create a free project at [Supabase](https://supabase.com).
2. Copy `.env.local.example` to `.env.local` and add your project URL and anon key (Settings → API).
3. In Supabase **SQL Editor**, run the script in `supabase-messages-table.sql` to create the `messages` table and enable Realtime.
4. Restart the dev server. The “Leave a message” section and `/messages` page will then work.

Without Supabase configured, the guestbook section shows setup instructions instead of the form.

## Customization

- **Resume:** Put your resume as `public/resume.pdf`. Ensure the file exists; the Download link won't work without it.
- **Images:** Add photos to these folders (images are wired in `src/data/pins.tsx`; missing files show the gradient fallback):
  - **Profile photo:** `public/avatar.jpg` — main header avatar
  - **Projects:** `public/projects/` — `codementor.png`, `askmydocs.png`, `law-order-gpt.png`, `rag-to-riches.png`, `pneumoscan.png`, `restaurant-analytics.png`, `marketing-campaign.png`, `vision-assist.png`, `neural-caption.png`, `ollama-chat.png`, `jarvis-voice.png`, `coral-reef-monitoring-system.png` (used for Design Patent card)
  - **Experience:** `public/experience/` — `ai-engineer.jpg`, `ml-intern.jpg`, `smartinternz.jpg`
  - **Skills:** `public/skills/` — `llms-nlp.png`, `ml-deep-learning.png`, `data-retrieval.png`, `mlops-systems.png`, `programming.png`, `computer-vision.png`, `fullstack-interfaces.png`, `cloud-infrastructure.png`, `data-analytics.png`, `responsible-ai.png`
  - **Education:** `public/education/` — `education.jpg`
  - **Resume card:** `public/resume/` — `resume.png`
- **Links:** Update GitHub and LinkedIn URLs in `src/app/page.tsx` and `src/components/Navbar.tsx`.
- **Content:** Edit card content directly in `src/app/page.tsx`.
- **Colors:** Modify the theme in `src/app/globals.css`.

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Tailwind theme & global styles
│   ├── layout.tsx        # Root layout, metadata, fonts
│   └── page.tsx          # Main page with all cards
├── components/
│   ├── Navbar.tsx         # Sticky navigation bar
│   ├── PinCard.tsx        # Animated Pinterest-style card
│   └── Tag.tsx            # Tech tag chip component
public/
├── favicon.svg           # Site favicon
└── resume.pdf            # Resume download (add your own)
```
