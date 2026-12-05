#!/usr/bin/env python3
"""Generate multi-page GitHub Markdown pages (repos, slides, research) and custom animated SVGs."""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PAGES_DIR = REPO_ROOT / "pages"
REPOS_PAGES_DIR = PAGES_DIR / "repos"
SLIDES_PAGES_DIR = PAGES_DIR / "slides"
PAGE_ASSETS_DIR = REPO_ROOT / "assets" / "pages"

PROFILE_JSON = Path(r"C:\Users\PC\.gemini\antigravity\brain\dbf9101d-8d89-439e-9731-2ed126b2da86\scratch\gh_profile.json")
READMES_JSON = Path(r"C:\Users\PC\.gemini\antigravity\brain\dbf9101d-8d89-439e-9731-2ed126b2da86\scratch\repo_readmes.json")

PALETTES = [
    ("#06b6d4", "#3b82f6", "#041424", "CYBER CYAN"),
    ("#ec4899", "#8b5cf6", "#1a0624", "PLASMA MAGENTA"),
    ("#10b981", "#2dd4bf", "#031b16", "EMERALD FUSION"),
    ("#f59e0b", "#ef4444", "#210e04", "SOLAR FLARE"),
    ("#a855f7", "#6366f1", "#100826", "QUANTUM VIOLET"),
    ("#38bdf8", "#f472b6", "#071426", "AURORA PRISM"),
]


def make_banner_svg(title: str, subtitle: str, tag: str, c1: str, c2: str, bg: str) -> str:
    """Create a heavy-animated fluid plasma header SVG for a subpage."""
    t_esc = html.escape(title)
    clean_sub = subtitle if len(subtitle) <= 78 else subtitle[:75].rsplit(" ", 1)[0] + "..."
    s_esc = html.escape(clean_sub)
    tag_esc = html.escape(tag)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 220" width="960" height="220" role="img" aria-label="{t_esc}">
  <defs>
    <linearGradient id="pBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#03050e"/>
      <stop offset="55%" stop-color="{bg}"/>
      <stop offset="100%" stop-color="#040814"/>
    </linearGradient>
    <linearGradient id="pBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{c1}"/>
      <stop offset="100%" stop-color="{c2}"/>
    </linearGradient>
    <clipPath id="pClip"><rect x="10" y="8" width="940" height="204" rx="22"/></clipPath>
  </defs>
  <rect width="960" height="220" rx="24" fill="#020308"/>
  <g clip-path="url(#pClip)">
    <rect x="10" y="8" width="940" height="204" fill="url(#pBg)"/>
    <circle cx="800" cy="110" r="140" fill="{c1}" fill-opacity="0.18">
      <animate attributeName="r" values="120;155;120" dur="5.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="220" cy="180" r="110" fill="{c2}" fill-opacity="0.16">
      <animate attributeName="cx" values="180;280;180" dur="7s" repeatCount="indefinite"/>
    </circle>
    <path fill="{c1}" fill-opacity="0.22">
      <animate attributeName="d" dur="6s" repeatCount="indefinite"
        values="M 10 165 C 220 120, 460 205, 720 148 C 840 125, 900 170, 950 142 L 950 212 L 10 212 Z;
                M 10 145 C 220 198, 460 125, 720 176 C 840 198, 900 132, 950 164 L 950 212 L 10 212 Z;
                M 10 165 C 220 120, 460 205, 720 148 C 840 125, 900 170, 950 142 L 950 212 L 10 212 Z"/>
    </path>
    <path fill="{c2}" fill-opacity="0.18">
      <animate attributeName="d" dur="8s" repeatCount="indefinite"
        values="M 10 178 C 260 205, 510 132, 760 182 C 860 198, 910 150, 950 174 L 950 212 L 10 212 Z;
                M 10 156 C 260 132, 510 198, 760 154 C 860 132, 910 185, 950 150 L 950 212 L 10 212 Z;
                M 10 178 C 260 205, 510 132, 760 182 C 860 198, 910 150, 950 174 L 950 212 L 10 212 Z"/>
    </path>
    <!-- Animated 3D Diamond Core on Right -->
    <g transform="translate(830, 110)">
      <circle r="48" fill="none" stroke="{c1}" stroke-opacity="0.45" stroke-dasharray="6 5">
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite"/>
      </circle>
      <polygon points="0,-30 28,0 0,30 -28,0" fill="{c1}" fill-opacity="0.45" stroke="{c2}" stroke-width="1.8">
        <animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="2.6s" repeatCount="indefinite"/>
      </polygon>
    </g>
    <rect x="44" y="34" width="240" height="28" rx="14" fill="#070c1a" fill-opacity="0.85" stroke="{c1}" stroke-opacity="0.55"/>
    <text x="60" y="52" fill="{c1}" font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="1.2">{tag_esc}</text>
    <text x="44" y="114" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="38" font-weight="900">{t_esc}</text>
    <text x="44" y="148" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="15">{s_esc}</text>
  </g>
  <rect x="10" y="8" width="940" height="204" rx="22" fill="none" stroke="url(#pBorder)" stroke-width="1.8"/>
</svg>
"""


def clean_readme_excerpt(raw: str, repo_name: str, desc: str) -> tuple[str, list[str]]:
    """Extract clean headings/bullets and summary from a repository's raw README."""
    if not raw.strip():
        summary = desc or f"Repository `{repo_name}` built by @shiva4040."
        return summary, ["Source code and implementation hosted directly on GitHub."]

    # Strip HTML tags and fenced code noise lightly while keeping readable text
    text = re.sub(r"<!--.*?-->", "", raw, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    lines = [ln.strip() for ln in text.splitlines()]

    paragraphs: list[str] = []
    bullets: list[str] = []
    in_code = False
    for ln in lines:
        if ln.startswith("```"):
            in_code = not in_code
            continue
        if in_code or not ln:
            continue
        if ln.startswith(("- ", "* ", "• ")):
            item = ln[2:].strip()
            if len(item) > 8 and not item.startswith("!["):
                bullets.append(item[:180])
        elif not ln.startswith(("#", "!", "[", "|", "---", "===")) and len(ln) > 30:
            paragraphs.append(ln)

    summary = " ".join(paragraphs[:3])[:620] if paragraphs else (desc or f"Repository `{repo_name}` by @shiva4040.")
    return summary, bullets[:10]


def main() -> int:
    user = json.loads(PROFILE_JSON.read_text(encoding="utf-8-sig"))["data"]["user"]
    readmes = json.loads(READMES_JSON.read_text(encoding="utf-8-sig"))

    REPOS_PAGES_DIR.mkdir(parents=True, exist_ok=True)
    SLIDES_PAGES_DIR.mkdir(parents=True, exist_ok=True)
    PAGE_ASSETS_DIR.mkdir(parents=True, exist_ok=True)

    # Deduplicate repos by name
    seen = set()
    repos = []
    for r in user["repositories"]["nodes"]:
        if r["name"] not in seen:
            seen.add(r["name"])
            repos.append(r)

    # 1. Generate dedicated Repo Pages & Banners
    repo_index_cards = []
    for idx, r in enumerate(repos):
        name = r["name"]
        desc = r.get("description") or "Engineering & AI prototype by @shiva4040"
        url = r["url"]
        lang = r["primaryLanguage"]["name"] if r.get("primaryLanguage") else "Multi-Stack"
        stars = r["stargazerCount"]
        c1, c2, bg, theme_name = PALETTES[idx % len(PALETTES)]

        banner_svg = make_banner_svg(name, desc, f"{theme_name} // {lang.upper()}", c1, c2, bg)
        (PAGE_ASSETS_DIR / f"repo-{name}.svg").write_text(banner_svg, encoding="utf-8")

        raw_readme = readmes.get(name, "")
        summary, bullets = clean_readme_excerpt(raw_readme, name, desc)
        langs_list = [e["node"]["name"] for e in r["languages"]["edges"]] or [lang]
        lang_badges = " ".join(f"`{l}`" for l in langs_list)

        prev_repo = repos[(idx - 1) % len(repos)]["name"]
        next_repo = repos[(idx + 1) % len(repos)]["name"]

        bullets_md = "\n".join(f"- {b}" for b in bullets) if bullets else f"- Explore full source code in [{name}]({url})."
        raw_excerpt = raw_readme[:2200].strip() if raw_readme.strip() else f"# {name}\n\n{summary}"

        page_md = f"""<div align="center">

<img src="../../assets/pages/repo-{name}.svg" alt="{name} Banner" width="100%" />

**Navigation:** [🏠 Profile Home](../../README.md) · [📦 All Repos](../repos.md) · [🎞️ Slides Deck](../slides.md) · [🔬 Research](../research.md) · [🌐 shiva404.in](https://shiva404.in/)

</div>

---

## 📦 Repository Overview · `{name}`

> **Theme:** `{theme_name}` &nbsp;|&nbsp; **Primary Language:** `{lang}` &nbsp;|&nbsp; **Stars:** `★ {stars}` &nbsp;|&nbsp; **Source:** [{url}]({url})

### ✨ What It Does
{summary}

### 🛠️ Tech Stack
{lang_badges}

### 🔹 Key Highlights from README
{bullets_md}

<details>
<summary><b>📄 View Full README Source Excerpt</b></summary>
<br/>

```markdown
{raw_excerpt}
```

</details>

---

<div align="center">

[◀ Prev: `{prev_repo}`](./{prev_repo}.md) &nbsp;·&nbsp; [📦 Back to Repo Hub](../repos.md) &nbsp;·&nbsp; [🚀 Open on GitHub]({url}) &nbsp;·&nbsp; [Next: `{next_repo}` ▶](./{next_repo}.md)

</div>
"""
        (REPOS_PAGES_DIR / f"{name}.md").write_text(page_md, encoding="utf-8")
        repo_index_cards.append(
            f"| [**{name}**](./repos/{name}.md) | `{lang}` | ★ {stars} | {desc[:90]} | [Open Page →](./repos/{name}.md) |"
        )

    # 2. Generate pages/repos.md
    (PAGE_ASSETS_DIR / "hub-repos.svg").write_text(
        make_banner_svg("Repository Universe", "Dedicated README-powered pages for every public system", "MULTI-PAGE // REPOSITORIES", "#06b6d4", "#ec4899", "#080c24"),
        encoding="utf-8",
    )
    repos_hub_md = f"""<div align="center">

<img src="../assets/pages/hub-repos.svg" alt="Repository Universe" width="100%" />

**Navigation:** [🏠 Profile Home](../README.md) · [🎞️ Slides Deck](./slides.md) · [🔬 Research Lab](./research.md) · [🌐 Portfolio](https://shiva404.in/)

</div>

---

## 🗂️ Every Repository · Dedicated Deep-Dive Pages

Click any **Open Page →** link below to read that repository's custom themed box, tech stack, and README explanation:

| Repository | Language | Stars | Summary | Dedicated Page |
| :--- | :--- | :---: | :--- | :--- |
{chr(10).join(repo_index_cards)}

---

<div align="center">
  <img src="../assets/v2-footer-ocean.svg" alt="Fluid Footer" width="100%" />
</div>
"""
    (PAGES_DIR / "repos.md").write_text(repos_hub_md, encoding="utf-8")

    # 2b. Generate dedicated Popular Repositories Multi-Page Hub (pages/popular-repos.md)
    popular_names = ["password_manager_system", "MoodifyAI", "AI-Career-Guidance-System", "FinAIOS", "previewmacos", "AXION", "Task-scheduling", "Facelock", "MNIST-From-Scratch-NumPy"]
    popular_rows = []
    for r in repos:
        if r["name"] in popular_names:
            rlang = r["primaryLanguage"]["name"] if r.get("primaryLanguage") else "Multi-Stack"
            rdesc = r.get("description") or f"{r['name']} — Built by @shiva4040"
            popular_rows.append(
                f"### [{r['name']}](./repos/{r['name']}.md) · `{rlang}` · `★ {r['stargazerCount']}`\n\n"
                f"> {rdesc}\n\n"
                f"[📄 Open Dedicated README Page →](./repos/{r['name']}.md) &nbsp;·&nbsp; [🚀 View Source on GitHub]({r['url']})\n\n---"
            )
    (PAGE_ASSETS_DIR / "hub-popular-repos.svg").write_text(
        make_banner_svg("Popular Repositories", "Dedicated multi-page cards for flagship systems", "POPULAR REPOS // MULTI-PAGE", "#f59e0b", "#ec4899", "#190a1c"),
        encoding="utf-8",
    )
    popular_md = f"""<div align="center">

<img src="../assets/pages/hub-popular-repos.svg" alt="Popular Repositories Multi-Page Hub" width="100%" />

**Navigation:** [🏠 Profile Home](../README.md) · [📦 All Repos ({len(repos)})](./repos.md) · [🎞️ Slides Deck](./slides.md) · [🔬 Research](./research.md)

</div>

---

## 🔥 Popular Repositories — Multi-Page Showcase

{chr(10).join(popular_rows)}

<div align="center">
  <img src="../assets/v2-footer-ocean.svg" alt="Fluid Footer" width="100%" />
</div>
"""
    (PAGES_DIR / "popular-repos.md").write_text(popular_md, encoding="utf-8")

    # 3. Generate 6 Dedicated Slide Pages + pages/slides.md
    slides_data = [
        ("01", "Vision & AI Identity", "Perception → Meaning → Action across human-centric AI", "SLIDE 01 / 06 · VISION", "#06b6d4", "#8b5cf6", "#050b22",
         "Shiva (`@shiva4040`) builds intelligent systems at the intersection of **Affective Computing**, **On-Device TinyML**, and **Interactive Web Engineering**.",
         ["553 contributions in the last 52 weeks across 367 active days", "188-day longest continuous engineering streak", "16 public repositories spanning Python, Kotlin, TypeScript & React"]),
        ("02", "Cross-Modal Affect Sensing", "MoodifyAI: facial expression → emotion embedding → music retrieval", "SLIDE 02 / 06 · AFFECTIVE AI", "#ec4899", "#f43f5e", "#1e0618",
         "Bridges computer vision emotion inference with personalized audio/music recommendation loops in real time.",
         ["Real-time facial landmark & emotion classification", "Mood-drift feedback loop for adaptive recommendations", "Dedicated deep-dive: [MoodifyAI Page](../repos/MoodifyAI.md)"]),
        ("03", "Native & On-Device Systems", "previewmacos, Facelock & Task-scheduling for low-latency execution", "SLIDE 03 / 06 · EDGE & NATIVE", "#10b981", "#22d3ee", "#031b1a",
         "High-speed local apps that run natively on desktop and mobile hardware without cloud dependency.",
         ["previewmacos: Fast PyQt6 + PyMuPDF PDF/image viewer with signing & redaction", "Task-scheduling: Touchless Android automation in Kotlin for Galaxy Tab A9", "Facelock: Real-time OpenCV biometric authentication"]),
        ("04", "FinTech & Full-Stack Fusion", "FinAIOS + shiva404.in interactive glassmorphic web engineering", "SLIDE 04 / 06 · FULL-STACK", "#f59e0b", "#fb7185", "#1f1005",
         "Modern React, Vite, Tailwind, and Recharts dashboards paired with fluid plasma UI/UX and interactive 3D visualizations.",
         ["FinAIOS: AI-powered financial management dashboard ([FinAIOS Page](../repos/FinAIOS.md))", "shiva404.in: Custom interactive AI research portfolio", "AXION: Modular intelligent automation ([AXION Page](../repos/AXION.md))"]),
        ("05", "First-Principles Deep Learning", "MNIST-From-Scratch-NumPy & Neuro-Symbolic Guidance", "SLIDE 05 / 06 · MATH & ML", "#a855f7", "#38bdf8", "#0e0724",
         "Implementing forward/backward propagation, gradient descent, and hybrid symbolic-neural reasoning from scratch.",
         ["Pure NumPy & linear algebra digit recognizer (zero PyTorch)", "Explainable career path reasoning ([AI-Career-Guidance-System](../repos/AI-Career-Guidance-System.md))", "Local security vault UX research ([password_manager_system](../repos/password_manager_system.md))"]),
        ("06", "Roadmap & Collaboration", "Open-source research, 3D visualization & live GitHub automation", "SLIDE 06 / 06 · ROADMAP", "#34d399", "#fbbf24", "#041614",
         "Open to AI/ML research collaborations, full-stack engineering, and human-centered interactive systems.",
         ["Automated daily 3D Contribution City & Repo Galaxy SVG pipeline", "GitSkins 3D Contribution City & Ramen Shop interactive previews", "Connect at [shiva404.in](https://shiva404.in/) or [github.com/shiva4040](https://github.com/shiva4040)"]),
    ]

    slide_cards_md = []
    for i, (num, title, sub, tag, c1, c2, bg, lead, bullets) in enumerate(slides_data):
        (PAGE_ASSETS_DIR / f"slide-{num}.svg").write_text(
            make_banner_svg(f"Slide {num}: {title}", sub, tag, c1, c2, bg),
            encoding="utf-8",
        )
        prev_s = slides_data[(i - 1) % len(slides_data)][0]
        next_s = slides_data[(i + 1) % len(slides_data)][0]
        b_md = "\n".join(f"- {b}" for b in bullets)
        slide_md = f"""<div align="center">

<img src="../../assets/pages/slide-{num}.svg" alt="Slide {num}" width="100%" />

**Deck Controls:** [◀ Prev Slide](./slide-{prev_s}.md) · [📑 All Slides](../slides.md) · [Next Slide ▶](./slide-{next_s}.md) · [🏠 Profile Home](../../README.md)

</div>

---

## 🎯 {title}

{lead}

### Key Takeaways
{b_md}

---

<div align="center">

[◀ Slide {prev_s}](./slide-{prev_s}.md) &nbsp;|&nbsp; **Slide {num} of 06** &nbsp;|&nbsp; [Slide {next_s} ▶](./slide-{next_s}.md)

</div>
"""
        (SLIDES_PAGES_DIR / f"slide-{num}.md").write_text(slide_md, encoding="utf-8")
        slide_cards_md.append(
            f"| **Slide {num}** | **{title}** | {sub} | [Launch Slide →](./slides/slide-{num}.md) |"
        )

    slides_index_md = f"""<div align="center">

<img src="../assets/v2-slides-portal.svg" alt="Slides Deck Portal" width="100%" />

**Navigation:** [🏠 Profile Home](../README.md) · [📦 All Repos](./repos.md) · [🔬 Research Lab](./research.md) · [🌐 shiva404.in](https://shiva404.in/)

</div>

---

## 🎞️ Interactive Presentation Deck (6 Slides)

Select any slide below to step through the visual presentation:

| Slide | Topic | Focus | Open |
| :---: | :--- | :--- | :--- |
{chr(10).join(slide_cards_md)}

---

<div align="center">
  <img src="../assets/v2-footer-ocean.svg" alt="Fluid Footer" width="100%" />
</div>
"""
    (PAGES_DIR / "slides.md").write_text(slides_index_md, encoding="utf-8")

    # 4. Generate pages/research.md
    research_md = """<div align="center">

<img src="../assets/v2-research-box.svg" alt="Neural Research Lab" width="100%" />

**Navigation:** [🏠 Profile Home](../README.md) · [📦 All Repos](./repos.md) · [🎞️ Slides Deck](./slides.md) · [🌐 shiva404.in](https://shiva404.in/)

</div>

---

## 🔬 Research Tracks & Experimental Pipeline

### 1. Cross-Modal Affect Sensing
Fusing facial expressions, audio signals, and user context into adaptive human-centric AI loops.
- Featured prototype: [**MoodifyAI**](./repos/MoodifyAI.md)

### 2. Real-Time On-Device Inference
Engineering compact neural and computer vision systems with low latency and zero cloud lock-in.
- Featured prototypes: [**previewmacos**](./repos/previewmacos.md) · [**Facelock**](./repos/Facelock.md) · [**Task-scheduling**](./repos/Task-scheduling.md)

### 3. Hybrid Symbolic-Neural & First-Principles ML
Transparent reasoning models and pure-math deep learning foundations.
- Featured prototypes: [**MNIST-From-Scratch-NumPy**](./repos/MNIST-From-Scratch-NumPy.md) · [**AI-Career-Guidance-System**](./repos/AI-Career-Guidance-System.md)

---

<div align="center">
  <img src="../assets/v2-footer-ocean.svg" alt="Fluid Footer" width="100%" />
</div>
"""
    (PAGES_DIR / "research.md").write_text(research_md, encoding="utf-8")
    print(f"Generated {len(repos)} repo pages, 6 slide pages, repos hub, slides hub, and research page.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
