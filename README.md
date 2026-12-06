<div align="center">

# Shiva — Web Portfolio (`shiva404.in`)

**Applied AI & Full-Stack Engineer** · India · [shiva404.in](https://www.shiva404.in/)

[![Live Portfolio](https://img.shields.io/badge/Live-shiva404.in-0D1117?style=flat-square&logo=vercel&logoColor=white)](https://www.shiva404.in/)
[![GitHub](https://img.shields.io/badge/GitHub-shiva4040-0D1117?style=flat-square&logo=github&logoColor=white)](https://github.com/shiva4040)
[![Stack](https://img.shields.io/badge/React%2018-Vite%205-2563EB?style=flat-square&logo=react&logoColor=white)](./package.json)
[![Email](https://img.shields.io/badge/Email-shiva19503%40gmail.com-0D1117?style=flat-square&logo=gmail&logoColor=white)](mailto:shiva19503@gmail.com)

</div>

---

## ▸ Overview

Source repository for [**shiva404.in**](https://www.shiva404.in/)—a fast, responsive React + Vite personal engineering portfolio featuring custom interactive canvas visuals (`HeroWaveform`, `LossLandscapeCanvas`), live UTC telemetry (`useUtcClock`), scroll-spy navigation, and a structured showcase of AI systems, FinTech dashboards, Android automation, and browser extensions.

---

## ▸ Research & Engineering Tracks

- **Cognitive Pipelines & AI Automation** — Modular Python pipelines, structured transfer engines, and benchmarked reasoning workflows
- **AI-Powered Financial Interfaces** — Interactive React dashboards, CSV analytics, and integrated financial assistants
- **Real-Time Location & Touchless Automation** — 3-tier family safety platforms and touchless Android task scheduling
- **Browser 3D Glass UI & Offline Vaults** — Manifest V3 GitHub theme extensions and offline-ready Flask credential managers

---

## ▸ Featured Projects Showcased

| Project | Domain | Repository |
| :--- | :--- | :--- |
| **AXION** | Cognitive Pipeline & Automation Engine | [shiva4040/AXION](https://github.com/shiva4040/AXION) ([Demo](https://shiva4040.github.io/AXION/)) |
| **FinAIOS** | AI Financial Management System | [shiva4040/FinAIOS](https://github.com/shiva4040/FinAIOS) |
| **GitHub Plasma 3D Skin** | Manifest V3 Browser Extension & Theme Studio | [shiva4040/github-plasma-3d-skin](https://github.com/shiva4040/github-plasma-3d-skin) |
| **Loca** | Real-Time Family Safety & Location Platform | [shiva4040/Loca](https://github.com/shiva4040/Loca) |
| **Task Scheduling** | Touchless Task Scheduling & Android Automation | [shiva4040/Task-scheduling](https://github.com/shiva4040/Task-scheduling) |
| **Password Manager** | Offline Local Flask Credential Vault | [shiva4040/password_manager_system](https://github.com/shiva4040/password_manager_system) |

---

## ▸ Architecture

```text
shiva404-web/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles/
    │   └── index.css
    ├── hooks/
    │   ├── useScrollReveal.js
    │   ├── useScrollSpy.js
    │   └── useUtcClock.js
    └── components/
        ├── Header.jsx · MobileDrawer.jsx · Footer.jsx
        ├── Hero.jsx · HeroWaveform.jsx
        ├── About.jsx · Timeline.jsx
        ├── Research.jsx · Lab.jsx · LabSkeleton.jsx · LossLandscapeCanvas.jsx
        ├── Projects.jsx · Contact.jsx · CustomCursor.jsx
```

---

## ▸ Local Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build
npm run preview
```

---

## ▸ Deployment (Vercel)

Configured for zero-config **Vite** deployment on Vercel:
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
