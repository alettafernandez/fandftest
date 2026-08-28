# Design QA (Home.pdf / Figma)

Compare the homepage against reference art at **1281px** viewport width.

## Debug overlay

1. Run `npm run dev`
2. Open `http://localhost:5173/?debug=1&frame=0`
3. Change `frame` from `0`–`10` to switch section references:

| frame | Section |
|-------|---------|
| 0 | Hero |
| 1 | About |
| 2 | Curated |
| 3 | Why / Features |
| 4 | Plan Your Visit |
| 5 | Tickets |
| 6 | Blogs |
| 7 | Testimonials |
| 8 | FAQ |
| 9 | Explore CTA |
| 10 | Footer |
| 11 | Full page (`home-pdf.png`) |

Replace placeholders in `public/images/reference/pdf-sections/` with exports from Figma or Home.pdf for accurate pixel diff.

## Hero media

Hero videos live in `public/videos/` (landscape 1920×1080) and are generated from `src/assets/`:

| File | Source |
|------|--------|
| `hero-slide-1.mp4` | `hero-video-1.mov` |
| `hero-slide-2.mp4` | `hero-video-2.mp4` |
| `hero-slide-3.mp4` | `plan-your-visit-placeholder.mp4` |

Regenerate: `npm run setup:hero-videos`
