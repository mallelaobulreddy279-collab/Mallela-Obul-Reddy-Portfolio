# Mallela Obul Reddy - Premium Developer Portfolio

A premium, recruiter-friendly portfolio built with **HTML5, CSS3 and vanilla JavaScript** - no frameworks, no build step.

## Features
Hero with your real photo (glow frame, 3D tilt, floating tech chips) - cinematic loader, animated particle background, letter-by-letter heading reveal, typing roles - About, Education timeline, Skills, Internship timeline with proof buttons, filterable Projects, Certificate gallery with full-screen lightbox/PDF viewer, Letter of Recommendation viewer, Achievements, Resume preview + download, Contact form (validation + mailto fallback) - dark/light theme, scroll progress bar, active nav, back-to-top, custom 404, SEO + social meta, reduced-motion support, keyboard/ARIA accessibility.

## Folder structure
```
index.html  style.css  script.js  404.html
config/portfolio-data.js     <- EDIT THIS to change content
assets/images/               profile.webp, favicon.png, og-image.jpg, project-covers/
assets/certificates/         edvyro/ swynex/ ewb/ aviza/
assets/internships/offer-letters/
assets/recommendations/      swynex-lor.pdf (add yours)
assets/resume/resume.pdf
pages/404.html  deployment/DEPLOYMENT_GUIDE.md  screenshots/
```

## Run locally
Double-click `index.html`, or for a local server: `python -m http.server 8000` then open http://localhost:8000

## Update content (only `config/portfolio-data.js`)
- **Profile info / social links / skills / education**: edit `person`, `links`, `skills`, `education`.
- **Profile photo**: replace `assets/images/profile.webp` (keep the name) or change `person.profileImage`.
- **Certificates**: put the image or PDF in `assets/certificates/<org>/`, then set `file: "assets/certificates/edvyro/certificate.pdf"` and optionally `verifyUrl`.
- **Internship proofs**: put files in `assets/certificates/` or `assets/internships/offer-letters/`, then set `offerLetter`, `certificate`, `logo`, `verifyUrl` in the internship entry.
- **Project screenshots**: save to `assets/images/project-covers/` and set `cover: "assets/images/project-covers/campus-mate.png"`.
- **GitHub / live links**: set `github` and `live` per project. `null` shows "Coming Soon".
- **Recommendation letter**: save as `assets/recommendations/swynex-lor.pdf`, set `recommendation.file`.
- **Resume**: replace `assets/resume/resume.pdf`.
- **Real email sending**: create a free Formspree form and paste its URL into `contactEndpoint`. Leave `""` for the mailto fallback.

Anything set to `null` shows a professional placeholder - nothing is invented.

## Deploy
See `deployment/DEPLOYMENT_GUIDE.md` (GitHub Pages, Vercel, Netlify).
