# Prof. Dr. Islam Amer — Medical Platform & Portfolio

Arabic (RTL) static medical platform for **Prof. Dr. Islam Amer** (Oral & Maxillofacial Surgery, Head & Neck Oncology, Sohag University), featuring multi-clinic scheduling, free consultation calculator, radiology upload ticket builder, and WhatsApp integration.

## Stack
- Static `index.html` with precompiled Tailwind CSS v3.4.19 (`assets/css/site.css`)
- Build tooling in `_build/` (`input.css`, `tailwind.config.js`, `package.json`)
- Chart.js 4.4.1 & Font Awesome 6.5.1 via CDN

## Rebuilding CSS
```bash
cd _build
npm install
npm run build
```

## Known Media Gaps
The following local media assets referenced in `index.html` are currently missing from disk (handled gracefully at runtime via `onerror` / `videoThumbFallback` fallbacks):
- `assets/images/press/press-balyana-rescue.jpg`
- `assets/images/press/press-parotid-harmonic.jpg`
- `assets/images/gallery/jaw-before.jpg`, `jaw-after.jpg`
- `assets/images/gallery/cleft-before.jpg`, `cleft-after.jpg`
- `assets/images/gallery/thyroid-surgery.jpg`
- `assets/videos/harmonic-thumb.jpg`, `assets/videos/trauma-thumb.jpg` (`assets/videos/` is empty, and `VIDEOS.harmonic.youtube` / `VIDEOS.trauma.youtube` are currently empty strings)
