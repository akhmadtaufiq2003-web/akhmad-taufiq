# Akhmad Taufiq · Professional Minimalist Academic Website v1.1

Astro v6 + Markdown content collections + GitHub Pages. Designed for an accurate, professional personal academic portfolio.

## Jalankan di Windows (PowerShell VS Code)

1. Extract ZIP and open the `akhmad-taufiq-professional-minimalist-v1.1` folder in VS Code.
2. Ensure Node.js **24 LTS** is installed and available (`node -v`).
3. Run:

```powershell
npm.cmd install
npm.cmd run dev
```

4. Open the local URL shown in the terminal, normally `http://localhost:4321/akhmad-taufiq/`.
5. Before publishing, check the production build:

```powershell
npm.cmd run build
```

## Foto profesional

The selected, AI-edited portrait is at `public/images/akhmad-taufiq-profile.webp`.
To change it later, replace the file with a new `.webp` image using the same name.
The hero layout and mobile cropping are controlled by `src/styles/global.css` (`.hero-photo-frame img`).
The photo is a rendered edit of an existing photo, not an unedited studio photograph.

## Update konten

- Home: `src/pages/index.astro`
- About: `src/pages/about.astro`
- Research: `src/pages/research.astro`
- Contact: `src/pages/contact.astro`
- New Markdown articles: `src/content/writing/*.md`
- New research notes: `src/content/notes/*.md`
- Drafts are **not** published. Set `draft: false` after checking scientific accuracy and authorship.
- Published Markdown entries automatically appear in their section pages.

## GitHub Pages

The site is configured for `https://akhmadtaufiq2003-web.github.io/akhmad-taufiq/`.
The repository name must be `akhmad-taufiq` or update the `base` option in `astro.config.mjs`.
Create a GitHub repository, push the project to `main`, and set **Settings → Pages → Build and deployment → Source: GitHub Actions**.
A workflow is included at `.github/workflows/deploy.yml`.
Do not publish academic claims or professional contact details without verification.

## What's changed in v1.1

- Replaced the `AT` portrait placeholder with the selected edited professional headshot.
- Adjusted the hero's name scale, university affiliation, portrait proportions, and phone layout.
- Kept a white/navy professional minimal design and distinct Research, Projects, Writing, and Notes sections.
- Preserved easy Markdown authoring without publishing demo content.

**Note:** The original v1.0 ZIP backing bytes were unavailable in this chat session. This is a carefully reconstructed standalone v1.1 project based on the approved interface and screenshots, not a byte-for-byte patch of v1.0. Keep a backup of any changes you made locally before replacing a project folder.
