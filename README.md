# NxtWatch (Next.js)

A video streaming app (YouTube-style) built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Zustand**, and **shadcn/ui**. Migrated from the React (CRA) version [NxtWatch_V2](https://github.com/Aman-Ashtval/NxtWatch_V2).

## Features

- **Authentication** – JWT-based login (CCBP API). Unauthenticated users are redirected to `/login`.
- **Protected routes** – Middleware restricts access to all app routes until signed in.
- **Responsive layout** – Header, sidebar (desktop), and mobile sheet menu.
- **Dark / Light theme** – Toggle via header; uses `next-themes` and Tailwind `dark:`.
- **Pages** – Home (with banner & search), Trending, Gaming, Saved Videos, Video Detail.
- **Saved videos** – Persisted in Zustand (localStorage); save/unsave from video detail page.

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Zustand** (saved videos store)
- **shadcn/ui** (Button, Input, Sheet, Dropdown, Checkbox)
- **next-themes** (theme toggle)
- **react-player** (video playback)
- **date-fns** (relative time)
- **js-cookie** (JWT cookie)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/login` until you sign in.

### Login (CCBP API)

The app uses the CCBP login API. Use the same credentials as in your original NxtWatch (e.g. from your CCBP course). If you don’t have credentials, you’ll need to mock the API or use a different auth backend.

## Project structure

```
src/
├── app/
│   ├── (main)/           # Authenticated layout group
│   │   ├── layout.tsx    # Header + LeftBar + main
│   │   ├── page.tsx      # Home
│   │   ├── trending/
│   │   ├── gaming/
│   │   ├── saved-videos/
│   │   └── videos/[id]/
│   ├── login/page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── layout/           # Header, LeftBar, MainLayout
│   ├── ui/               # shadcn components
│   ├── video/            # VideoCard, TrendingCard
│   ├── home/
│   ├── trending/
│   ├── gaming/
│   ├── saved-videos/
│   └── video-detail/
├── lib/
│   ├── api.ts            # CCBP API URLs + auth helpers
│   └── utils.ts          # cn()
├── stores/
│   └── use-app-store.ts  # Zustand saved videos
└── types/
    └── video.ts          # VideoItemType, ApiVideo, mapper
```

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm run start` – Start production server
- `npm run lint` – Run ESLint
