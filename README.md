# Aniket Kumar Singh — Personal Website (`zeista01.github.io`)

Personal research and engineering portfolio for **Aniket Kumar Singh** (Robotics & Safety-Critical Control).

## Structure
- `index.html` — Semantic single-page portfolio with Obsidian Dark / Gallery Ivory Light themes, interactive exhibits, Side Projects, Technical Dossier modal, and full-screen 4K plate lightbox.
- `css/` — Modular stylesheets (`tokens.css`, `base.css`, `sections.css`, `modal.css`).
- `js/` — Vanilla ES modules:
  - `data.js` — Verified project dossiers, benchmarks, equations, GeoShield paper results, and VBOC research deck metadata.
  - `main.js` — Theme switcher, hero showcase, scoped exhibits, VBOC slide deck, project filters, dossier modal, and universal zoom lightbox.
- `media/video/` — H.264 MP4 simulation/hardware clips + JPG poster frames.
- `media/gif/` — Lossless closed-loop rollout GIFs.
- `media/img/` — 4K official paper figures, hardware photographs, and simulator captures.
- `media/ongoing/` — High-DPI Co-Design paper figures, curated 2.5K VBOC slides & PPT figures, and 4K LaTeX/TikZ architecture plate.
- `papers/` — Official IEEE IROS 2026 AIM-Ctrl workshop poster PDF.
- `cv/` — Downloadable CV PDF.

## Local Preview
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080/`.
