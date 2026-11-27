# Digital Portfolio: Vanessa Alea Khoo

React + Vite + Tailwind v4 + shadcn/ui + motion.dev + anime.js

    npm install && npm run dev
    npm run build        # deploy dist/ to Vercel / Netlify / GitHub Pages

## Structure
    src/
      pages/                 page composition (HomePage)
      components/
        sections/            one file per page section
        artifacts/           card UI for writing and video artifacts
        media/               VideoThumbnail, VideoModal
        layout/  common/  ui/
      hooks/                 useDisclosure, useCountUp, useLetterReveal, useEscapeKey, useScrollLock, useTilt
      data/                  all content (edit here only)
      lib/                   utils, Google Drive helpers
    public/artifacts/        PDF artifacts

Google Drive videos must be shared as "Anyone with the link" so thumbnails and playback work.
