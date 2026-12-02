# Ubaid Portfolio

A responsive React + Vite portfolio with reusable components, project cards, skills, process steps, testimonials, and contact information.

## Component structure

```text
src/
├── components/
│   ├── assets/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Home.jsx
│   ├── HowItWorks.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ServiceCard.jsx
│   └── Testimonials.jsx
├── layout/
│   └── RootLayout.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Run locally

1. Install Node.js.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

- Replace the placeholder contact details in `src/components/pages/Contact.jsx`.
- Replace the social links in `src/components/Footer.jsx` with your own profiles.
- Replace or update `public/UBAID_Azmi.pdf` if your latest CV is different.
- Update project descriptions and links in `src/components/data/projects.js` when live project URLs are available.
