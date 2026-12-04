export const PROFILE_DATA = {
  "user": {
    "name": "Shiva",
    "login": "shiva4040",
    "followers": 2,
    "publicRepos": 16,
    "totalContributions": 553,
    "commits": 93,
    "prs": 2,
    "issues": 0,
    "privateContributions": 450
  },
  "weeks": [
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      3,
      3,
      2,
      2
    ],
    [
      2,
      4,
      2,
      2,
      2,
      1,
      2
    ],
    [
      3,
      2,
      1,
      1,
      1,
      1,
      2
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      3,
      2,
      5,
      1,
      1,
      2
    ],
    [
      2,
      2,
      2,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      4,
      3,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      6,
      7,
      1,
      22,
      4,
      1
    ],
    [
      1,
      1,
      1,
      1,
      4,
      21,
      1
    ],
    [
      1,
      1,
      1,
      3,
      2,
      1,
      1
    ],
    [
      1,
      4,
      1,
      4,
      3,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      3,
      4,
      3
    ],
    [
      5,
      1,
      2,
      1,
      1,
      1,
      2
    ],
    [
      1,
      1,
      1,
      2,
      1,
      1,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    [
      2,
      1,
      1,
      13,
      18,
      5,
      1
    ],
    [
      1,
      1,
      1,
      1,
      1,
      4,
      1
    ],
    [
      1,
      1,
      0,
      23,
      3,
      0
    ]
  ],
  "repos": [
    {
      "name": "finAI",
      "description": "FinAI - AI-Powered Financial Management System frontend with React, Vite, Tailwind CSS, Recharts",
      "url": "https://github.com/shiva4040/finAI",
      "stars": 0,
      "forks": 0,
      "language": "JavaScript",
      "languages": [
        "JavaScript",
        "Python",
        "Kotlin",
        "Swift",
        "CSS",
        "HTML"
      ],
      "readme": "# FinAI \u2014 AI-Powered Financial Management System\n\n![FinAI Banner](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80)\n\n> **Modern Financial Platform \u00d7 AI Intelligence \u00d7 Premium Glass UI \u00d7 Minimal Swiss Design**\n\nFinAI is a high-performance, enterprise-grade financial management system and treasury command center. Built with React, Vite, Tailwind CSS, Lucide React, and Recharts, it offers real-time ledger accounting, receivable aging, CRM client management, vendor tracking, financial reporting, and an autonomous AI copilot.\n\n---\n\n## Key Features\n\n- **Executive Financial Command Center**: Real-time cash flow velocity, income vs. expense tracking, categorical burn breakdown, and predictive runway metrics.\n- **Dynamic Invoicing System**: Itemized billing with automated GST/tax, discounts, subtotal, and balance-due calculations. Includes live PDF print/download previews.\n- **Full Ledger Accounting & CSV Ingestion**: Categorized transactions (UPI, Bank Transfer, Stripe, Wire, Cards) with advanced multi-field filtering, sorting, sanitized CSV export, and batch CSV import with automatic delimiter/encoding detection.\n- **Dedicated Independent Creation Windows**: 8 purpose-built, viewport-centered creation dialogs (`AddIncomeModal`, `AddExpenseModal`, `AddCategoryModal`, `CreateInvoiceModal`, etc.) rendered via `createPortal` with 0.00px center offset.\n- **Persistent Database Notifications & High-Contrast Alerts**: Real-time notifications for income, expenses, invoices, payments, and CSV imports with bulk clear-all and solid, opaque obsidian toast alerts.\n- **Client CRM & Vendor Registry**: Dedicated counterparty profiles, billing history, payment reconciliation, and receivable aging.\n- **FinAI Autonomous Copilot**: Conversational intelligence querying live ledger data, answering runway, expense anomaly, and collection queries with rich Markdown rendering and tool badges.\n- **Omnisearch (`\u2318K` / `Ctrl+K`)**: Rapid indexed search across transactions, invoices, customers, and vendors.\n- **Bimodal Glassmorphism**: Designed with intentional contrast for both **Deep Obsidian Glass** (Dark) and **Opal Swiss Glass** (Light).\n\n---\n\n## Tech Stack\n\n### Frontend\n* **Framework**: React 19 + Vite 8\n* **Styling**: Tailwind CSS 3.4 (with customized glassmorphism surface tokens and animations)\n* **Icons**: Lucide React\n* **Data Visualization**: Recharts\n* **Routing**: React Router v7\n* **Utilities**: clsx, tailwind-merge, custom financial formatters\n\n### Backend\n* **Framework**: Python 3.11+ / FastAPI / Uvicorn\n* **Database**: PostgreSQL 16 / SQLAlchemy 2.0 (Async) / Alembic Migrations\n* **Validation**: Pydantic v2 & Pydantic-Settings\n* **Security**: Argon2 password hashing, JWT access & refresh token rotation & revocation\n* **Financial Accuracy**: Python `Decimal` and PostgreSQL `NUMERIC(18,2)` with custom money engine\n* **AI Engine**: OpenAI GPT-4o-mini tool calling with user-scoped SQL queries & deterministic fallback\n* **Export Engines**: ReportLab (PDF), sanitized CSV with formula injection neutralization\n* **Testing**: Pytest & Pytest-Asyncio (43/43 tests passing including 11 CSV acceptance scenarios)\n\n---\n\n## Project Structure\n\n```\nfinAI/\n\u251c\u2500\u2500 backend/                # Production FastAPI Backend\n\u2502   \u251c\u2500\u2500 app/\n\u2502   \u2502   \u251c\u2500\u2500 main.py         # App entry point, CORS, exception handlers, probes\n\u2502   \u2502   \u251c\u2500\u2500 core/           # Config, security, logging, exceptions, dependencies\n\u2502   \u2502   \u251c\u2500\u2500 db/             # SQLAlchemy async engine, session, DeclarativeBase\n\u2502   \u2502   \u251c\u2500\u2500 models/         # 14 SQLAlchemy ORM models with strict user ownership\n\u2502   \u2502   \u251c\u2500\u2500 schemas/        # Pydantic v2 schemas for all financial entities\n\u2502   \u2502   \u251c\u2500\u2500 api/v1/         # Versioned endpoints (Auth, Users, Income, Expenses,\n\u2502   \u2502   \u2502                   # Transactions, Invoices, Payments, Reports, AI, etc.)\n\u2502   \u2502   \u251c\u2500\u2500 repositories/   # Isolated DB query repositories\n\u2502   \u2502   \u251c\u2500\u2500 services/       # Business logic, financial calculations, state transitions\n\u2502   \u2502   \u251c\u2500\u2500 ai/             # OpenAI function calling tools, prompts, intent safety\n\u2502   \u2502   \u2514\u2500\u2500 utils/          # Decimal math, PDF & CSV generators\n\u2502   \u251c\u2500\u2500 migrations/         # Alembic database migrations\n\u2502   \u251c\u2500\u2500 tests/              # Unit & integration test suites\n\u2502   \u251c\u2500\u2500 docker-compose.yml  # Docker configuration (PostgreSQL 16 + Backend)\n\u2502   \u251c\u2500\u2500 Dockerfile          # Backend container specification\n\u2502   \u251c\u2500\u2500 requirements.txt    # Python dependencies\n\u2502   \u2514\u2500\u2500 alembic.ini         # Migration configuration\n\u2502\n\u251c\u2500\u2500 public/                 # Static assets & SVG Favicon\n\u251c\u2500\u2500 src/\n\u2502   \u251c\u2500\u2500 api/                # Centralized API service & HTTP client\n\u2502   \u251c\u2500\u2500 components/         # GlassCard, StatCard, Badge, Button, Input, Modal, Modals\n\u2502   \u251c\u2500\u2500 context/            # AuthContext, ThemeContext, FinanceContext, ToastContext\n\u2502   \u251c\u2500\u2500 pages/              # Dashboard, Transactions, Income, Expenses, Invoices,\n\u2502   \u2502                       # Customers, Vendors, Reports, AI Assistant, Settings, etc.\n\u2502   \u251c\u2500",
      "accent": "#22d3ee",
      "secondary": "#3b82f6",
      "bg": "rgba(6, 182, 212, 0.08)",
      "glyph": "\u25c8",
      "theme": "Cyber Cyan"
    },
    {
      "name": "previewmacos",
      "description": "A fast, native desktop PDF and image viewer for Linux and Windows. Annotate, sign, redact, crop, reorder pages, merge, split, encrypt and export. Python, PyQt6, PyMuPDF.",
      "url": "https://github.com/shiva4040/previewmacos",
      "stars": 0,
      "forks": 0,
      "language": "Python",
      "languages": [
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "Shell"
      ],
      "readme": "<p align=\"center\">\n  <img src=\"preview/assets/icon.png\" width=\"128\" height=\"128\" alt=\"Preview macOS App Icon\" />\n</p>\n\n<h1 align=\"center\">Preview (macOS Edition)</h1>\n\n<p align=\"center\">\n  <strong>A pixel-faithful, high-performance reconstruction of Apple's macOS Preview app for Linux and Windows.</strong>\n</p>\n\n<p align=\"center\">\n  <a href=\"https://github.com/shivamprasad1001/previewmacos/releases\"><img src=\"https://img.shields.io/github/v/release/shivamprasad1001/previewmacos?color=007AFF&style=for-the-badge&logo=apple\" alt=\"Latest Release\" /></a>\n  <a href=\"https://github.com/shivamprasad1001/previewmacos/actions\"><img src=\"https://img.shields.io/badge/CI%2FCD-Passing-34C759?style=for-the-badge&logo=githubactions&logoColor=white\" alt=\"Build Status\" /></a>\n  <a href=\"https://python.org\"><img src=\"https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white\" alt=\"Python Version\" /></a>\n  <a href=\"https://riverbankcomputing.com/software/pyqt\"><img src=\"https://img.shields.io/badge/GUI-PyQt6-41CD52?style=for-the-badge&logo=qt&logoColor=white\" alt=\"PyQt6\" /></a>\n  <a href=\"LICENSE\"><img src=\"https://img.shields.io/badge/License-MIT-blue?style=for-the-badge\" alt=\"MIT License\" /></a>\n  <a href=\"https://trivilabs.in\"><img src=\"https://img.shields.io/badge/Powered%20by-TriviLabs.in-FF9500?style=for-the-badge\" alt=\"Powered by TriviLabs\" /></a>\n</p>\n\n<p align=\"center\">\n  <a href=\"#-quick-download\"><strong>Quick Download</strong></a> \u2022\n  <a href=\"#-features\"><strong>Features</strong></a> \u2022\n  <a href=\"#-visual-tour\"><strong>Visual Tour</strong></a> \u2022\n  <a href=\"#-feature-comparison\"><strong>Comparison</strong></a> \u2022\n  <a href=\"#-installation\"><strong>Installation</strong></a> \u2022\n  <a href=\"#-keyboard-shortcuts\"><strong>Shortcuts</strong></a> \u2022\n  <a href=\"#-architecture\"><strong>Architecture</strong></a>\n</p>\n\n---\n\n## \ud83d\udce5 Quick Download\n\nGet the official multiplatform installer for your operating system:\n\n| Platform | Package | Download Link |\n| :--- | :--- | :--- |\n| **Ubuntu / Debian / Kali / Mint** | `.deb` Package | [**Download preview-app_1.7.2_amd64.deb**](https://github.com/shivamprasad1001/previewmacos/releases/download/v1.7.2/preview-app_1.7.2_amd64.deb) |\n| **Windows 10 / 11** | Setup Installer | [**Download Preview-Setup-v1.7.2.exe**](https://github.com/shivamprasad1001/previewmacos/releases/download/v1.7.2/Preview-Setup-v1.7.2.exe) |\n| **All Platforms (Source)** | Python 3.10+ | [**GitHub Source Repository**](https://github.com/shivamprasad1001/previewmacos) |\n\n---\n\n## \ud83d\udcf8 Hero Showcase\n\n<p align=\"center\">\n  <img src=\"docs/screenshots/preview_main_dark.png\" width=\"96%\" alt=\"macOS Preview on Linux in Dark Mode\" />\n  <br />\n  <em>macOS Sequoia Dark Mode with Unified Traffic Light Controls, Thumbnail Sidebar, and Document HUD</em>\n</p>\n\n---\n\n## \u2728 Features\n\n### \ud83d\udcc4 Universal Document & Image Engine\n- **Crisp Multi-Page PDF Engine**: High-DPI anti-aliased vector rendering powered by `PyMuPDF`. Smooth page navigation, rotation, and sub-pixel text rendering.\n- **Universal Image Format Support**: Lightning-fast loading for PNG, JPEG, WebP, GIF, BMP, TIFF, and ICO formats via Pillow.\n- **Dynamic Retina Scaling**: Crystal-clear scaling from 10% to 1000% zoom with automatic aspect ratio preservation and continuous document panning.\n- **Collapsible Sidebar**: Authentic macOS thumbnail drawer with badge counters, page reordering, duplication, rotation, and deletion.\n- **PDF Text Search**: Live search bar with instant jump-to-result navigation across document pages.\n\n### \ud83d\udd8c\ufe0f Apple Markup & Annotation Suite\nToggle the secondary markup toolbar with `Ctrl + Shift + A`:\n- **Redaction Tool (Blackout Marker)**: Solid blackout tool for securely sanitizing private data (credit card numbers, passwords, identifiers) prior to exporting.\n- **Apple Pencil Stylus**: Freehand pen tool with customizable stroke widths and calibrated macOS color palettes.\n- **Highlighter Pen**: Semi-translucent highlighter for text and diagram highlighting.\n- **Vector Shapes**: Rectangle, Rounded Rectangle, Oval/Circle, Line, and Directional Arrow with sharp arrowheads.\n- **Text Box Annotator**: Add formatted typography overlays directly onto pages and pictures.\n- **macOS Sticky Notes**: Signature yellow Post-it notes with folded corners and expandable comments.\n- **Digital Signatures**: Interactive trackpad/mouse signature capture pad with permanent signature library and stamp placement.\n- **Marquee Selection & Instant Crop (`Ctrl + K`)**: Drag-to-select marquee box with 8-handle anchor resizing and lossless image cropping.\n\n### \ud83d\udd0d Precision Productivity Tools\n- **Interactive Magnifier / Loupe Tool (`~` or `` ` ``)**: Real-time circular magnifying glass with authentic Apple glass rim, crosshair reticle, and soft drop shadow.\n- **Fullscreen Slideshow Mode (`F11`)**: Distraction-free presentation mode with dark borderless background, keyboard navigation, and floating glass control HUD.\n- **Live Text Extraction (`Ctrl + Shift + C",
      "accent": "#ec4899",
      "secondary": "#8b5cf6",
      "bg": "rgba(236, 72, 153, 0.08)",
      "glyph": "\u2726",
      "theme": "Plasma Magenta"
    },
    {
      "name": "AXION",
      "description": "AXION \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/AXION",
      "stars": 0,
      "forks": 0,
      "language": "Python",
      "languages": [
        "Python",
        "TypeScript",
        "JavaScript",
        "CSS",
        "HTML"
      ],
      "readme": "# AXION Documentation Index\n\nAll project specifications, architectural records, research reports, and benchmark designs are organized in this directory.\n\n---\n\n## \ud83c\udfdb\ufe0f Architecture & System Design\n- [SYSTEM_ARCHITECTURE.md](file:///d:/Shiva/code/AXION/docs/SYSTEM_ARCHITECTURE.md) \u2014 Comprehensive technical architecture, cognitive pipelines, and transfer engine specification.\n- [AXION_FINAL_ARCHITECTURE.md](file:///d:/Shiva/code/AXION/docs/AXION_FINAL_ARCHITECTURE.md) \u2014 Eight-stage pipeline specification and stage definitions.\n- [PRODUCT_SPECIFICATION.md](file:///d:/Shiva/code/AXION/docs/PRODUCT_SPECIFICATION.md) \u2014 Functional and non-functional requirements, 11 research workspaces.\n- [DATABASE_DESIGN.md](file:///d:/Shiva/code/AXION/docs/DATABASE_DESIGN.md) \u2014 Relational schemas, pgvector indices, and graph storage.\n- [ARCHITECTURE_DECISION_RECORDS.md](file:///d:/Shiva/code/AXION/docs/ARCHITECTURE_DECISION_RECORDS.md) \u2014 Technical ADRs for backend, memory, and UI stacks.\n- [AXION_PROJECT_UNDERSTANDING.md](file:///d:/Shiva/code/AXION/docs/AXION_PROJECT_UNDERSTANDING.md) \u2014 High-level research vision and component breakdown.\n\n---\n\n## \ud83d\udd2c Research & Knowledge Engineering\n- [RESEARCH_PLAN.md](file:///d:/Shiva/code/AXION/docs/RESEARCH_PLAN.md) \u2014 Scientific research questions, transfer algorithms, and formalisms.\n- [MEMORY_TRANSFER_EXPERIMENT_DESIGN.md](file:///d:/Shiva/code/AXION/docs/MEMORY_TRANSFER_EXPERIMENT_DESIGN.md) \u2014 Cross-domain memory transfer and seed verification protocols.\n- [KNOWLEDGE_SOURCE_INTEGRATION_PLAN.md](file:///d:/Shiva/code/AXION/docs/KNOWLEDGE_SOURCE_INTEGRATION_PLAN.md) \u2014 Multi-source connector architecture and ingestion policies.\n- [SOURCE_CONNECTOR_REGISTRY.md](file:///d:/Shiva/code/AXION/docs/SOURCE_CONNECTOR_REGISTRY.md) \u2014 Registry of scientific data providers and APIs.\n- [SOURCE_ACCESS_AND_LICENSING.md](file:///d:/Shiva/code/AXION/docs/SOURCE_ACCESS_AND_LICENSING.md) \u2014 Fair use guidelines and licensing constraints.\n- [INFORMATION_ACQUISITION_IMPLEMENTATION_REPORT.md](file:///d:/Shiva/code/AXION/docs/INFORMATION_ACQUISITION_IMPLEMENTATION_REPORT.md) \u2014 Ingestion pipeline and document processing results.\n\n---\n\n## \ud83d\udcca Benchmarks & Evaluations\n- [BENCHMARK_DESIGN.md](file:///d:/Shiva/code/AXION/docs/BENCHMARK_DESIGN.md) \u2014 Evaluation methodology, metrics, and ground-truth DAGs.\n- [BENCHMARK_DATASET_SCHEMA.md](file:///d:/Shiva/code/AXION/docs/BENCHMARK_DATASET_SCHEMA.md) \u2014 Formal schema for benchmark problems.\n- [BENCHMARK_GENERATION_PLAN.md](file:///d:/Shiva/code/AXION/docs/BENCHMARK_GENERATION_PLAN.md) \u2014 Synthetic universe and parametric generator design.\n- [EVALUATION_METRICS_AND_STATISTICS.md](file:///d:/Shiva/code/AXION/docs/EVALUATION_METRICS_AND_STATISTICS.md) \u2014 Statistical tests, McNemar, Wilcoxon, and Cohen's $d$.\n- [REAL_DOCUMENT_EVALUATION_PLAN.md](file:///d:/Shiva/code/AXION/docs/REAL_DOCUMENT_EVALUATION_PLAN.md) \u2014 Evaluation on open-access research papers.\n- [REAL_WORLD_END_TO_END_EVALUATION.md](file:///d:/Shiva/code/AXION/docs/REAL_WORLD_END_TO_END_EVALUATION.md) \u2014 End-to-end audit on real scientific queries.\n\n---\n\n## \ud83d\ude80 Roadmaps & Phase Reports\n- [DEVELOPMENT_ROADMAP.md](file:///d:/Shiva/code/AXION/docs/DEVELOPMENT_ROADMAP.md) \u2014 Multi-phase milestones and deliverables.\n- [AXION_PHASE_ROADMAP.md](file:///d:/Shiva/code/AXION/docs/AXION_PHASE_ROADMAP.md) \u2014 Phase 0 to Phase 5 release roadmap.\n- [RISK_REGISTER.md](file:///d:/Shiva/code/AXION/docs/RISK_REGISTER.md) \u2014 Risk assessment and mitigation tracking.\n- [AXION_RUNTIME_ERROR_AUDIT.md](file:///d:/Shiva/code/AXION/docs/AXION_RUNTIME_ERROR_AUDIT.md) \u2014 Runtime error logs and fixes.\n- **Phase 0:**\n  - [PHASE_0_ACCEPTANCE_TESTS.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_ACCEPTANCE_TESTS.md)\n  - [PHASE_0_BENCHMARK_DESIGN.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_BENCHMARK_DESIGN.md)\n  - [PHASE_0_COMPLETION_REPORT.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_COMPLETION_REPORT.md)\n  - [PHASE_0_FINAL_APPROVAL_REPORT.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_FINAL_APPROVAL_REPORT.md)\n  - [PHASE_0_INDEPENDENT_AUDIT.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_INDEPENDENT_AUDIT.md)\n  - [PHASE_0_INDEPENDENT_REVIEW.md](file:///d:/Shiva/code/AXION/docs/PHASE_0_INDEPENDENT_REVIEW.md)\n- **Phase 1:**\n  - [PHASE_1_IMPLEMENTATION_CONTRACT.md](file:///d:/Shiva/code/AXION/docs/PHASE_1_IMPLEMENTATION_CONTRACT.md)\n  - [PHASE_1_PROGRESS.md](file:///d:/Shiva/code/AXION/docs/PHASE_1_PROGRESS.md)\n  - [PHASE_1_VERIFICATION_REPORT.md](file:///d:/Shiva/code/AXION/docs/PHASE_1_VERIFICATION_REPORT.md)\n  - [PHASE_1_FOLLOWUP_VERIFICATION.md](file:///d:/Shiva/code/AXION/docs/PHASE_1_FOLLOWUP_VERIFICATION.md)\n- **Phase 2:**\n  - [PHASE_2_PROGRESS.md](file:///d:/Shiva/code/AXION/docs/PHASE_2_PROGRESS.md)\n  - [PHASE_2_VERIFICATION_REPORT.md](file:///d:/Shiva/code/AXION/docs/PHASE_2_VERIFICATION_REPORT.md)\n- **Phase 3:**\n  - [PHASE_3_PROGRESS.md](file:///d:/Shiva/code/AXION/docs/PHASE_3_PROGRESS.md)\n  - [PHASE_3_RESEARCH_REPORT.md](file:///d:/Shiva/code/AXION/docs/PHASE_3_",
      "accent": "#10b981",
      "secondary": "#2dd4bf",
      "bg": "rgba(16, 185, 129, 0.08)",
      "glyph": "\u2b21",
      "theme": "Emerald Fusion"
    },
    {
      "name": "Facelock",
      "description": "Facelock \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/Facelock",
      "stars": 0,
      "forks": 0,
      "language": "Python",
      "languages": [
        "Python",
        "Shell",
        "Batchfile"
      ],
      "readme": "# FaceLock \ud83d\udee1\ufe0f\n\n> **Native, macOS-styled facial recognition security application for your laptop on Windows and Linux.**\n\n---\n\n### \u26a0\ufe0f Product Positioning & Security Model (Important)\n**FaceLock is a convenience and privacy layer on top of your operating system's lock screen \u2014 it is NOT a replacement for Windows Hello, BitLocker, or your operating system password.**\n\n- **Purpose**: FaceLock is designed to protect your physical privacy when you step away from your desk or when an unauthorized person approaches your laptop, by triggering an automatic OS lock (`LockWorkStation` on Windows / `loginctl lock-session` on Linux).\n- **Not Certified Biometric Auth**: A standard RGB webcam cannot provide certified anti-spoofing guarantees against high-resolution photographs or video replay without dedicated 3D structured light or infrared hardware. Always secure your machine with a strong password/PIN.\n- **Anti-Tamper Protections**: FaceLock stores biometric templates encrypted via Windows DPAPI / OS Keyring, cryptographically signs `config.json` with HMAC-SHA256, decays stranger strikes over time, and runs an independent security watchdog to defend against forced process termination.\n\n---\n\n## \ud83d\ude80 Installation & Setup\n\nFaceLock includes automated native installers for both **Windows** and **Linux**.\n\n### \ud83e\ude9f Windows Installation (1-Click)\n\n1. **Clone or Download** this repository:\n   ```cmd\n   git clone https://github.com/your-username/facelock.git\n   cd facelock\n   ```\n2. **Double-click `install.bat`** (or run from Command Prompt / PowerShell):\n   ```cmd\n   install.bat\n   ```\n   *The installer will:*\n   - Check your Python 3.10+ installation.\n   - Automatically configure an isolated virtual environment (`.env`).\n   - Install dependencies (PySide6, OpenCV, Cryptography).\n   - Pre-download the on-device neural network models (**YuNet** and **SFace**).\n   - Create a **Desktop Shortcut** (`FaceLock.lnk`) and a **Start Menu Shortcut** with the high-resolution app icon.\n   - Register the `facelock` command.\n\n3. **Launching**:\n   - Double-click the **FaceLock** icon on your Desktop or Start Menu.\n   - Or run `run.bat` (interactive with console log) or `run_silent.bat` (silent background tray mode).\n\n4. **Uninstalling**:\n   - Run `uninstall.bat` to cleanly remove all shortcuts, processes, and optionally wipe biometric embeddings.\n\n---\n\n### \ud83d\udc27 Linux Installation (1-Click)\n\nSupported distributions: Ubuntu, Debian, Fedora, Arch Linux, Pop!_OS, openSUSE, Linux Mint.\n\n1. **Clone or Download** this repository:\n   ```bash\n   git clone https://github.com/your-username/facelock.git\n   cd facelock\n   ```\n2. **Run the Linux installer**:\n   ```bash\n   chmod +x install.sh\n   ./install.sh\n   ```\n   *The installer will:*\n   - Verify Python 3.10+ and camera device permissions (`/dev/video*`).\n   - Create an isolated virtual environment (`.env`).\n   - Install required dependencies.\n   - Pre-download the YuNet and SFace neural network models to `~/.facelock/models/`.\n   - Install the executable launcher to `~/.local/bin/facelock`.\n   - Install high-resolution application icons to `~/.local/share/icons/hicolor/` and `~/.local/share/pixmaps/`.\n   - Install the **FreeDesktop / XDG desktop application entry** (`facelock.desktop`) so FaceLock appears in your GNOME / KDE / XFCE Application Menu.\n   - Optionally add a desktop launcher on `~/Desktop/`.\n\n3. **Launching**:\n   - Click **FaceLock** in your Application Menu / Dash.\n   - Or run in terminal: `facelock` or `./run.sh`.\n\n4. **Uninstalling**:\n   ```bash\n   chmod +x uninstall.sh\n   ./uninstall.sh\n   ```\n   Cleanly removes launchers, desktop entries, and icon assets.\n\n---\n\n### \ud83d\udc0d Standard Python Package Installation (Cross-Platform)\n\nYou can also install FaceLock directly into your current Python environment using `pip`:\n\n```bash\npip install .\n# Or editable mode for development:\npip install -e .\n```\nThen launch simply with:\n```bash\nfacelock\n```\n\n---\n\n## \ud83d\udce6 Building Standalone Executables (Windows & Linux)\n\nTo compile FaceLock into a completely standalone, redistributable binary without requiring users to have Python installed:\n\n```bash\npython scripts/build_executable.py\n```\n- **Windows output**: `dist/FaceLock/FaceLock.exe`\n- **Linux output**: `dist/FaceLock/FaceLock`\n\nAutomated CI/CD release builds for both platforms are also configured in [`.github/workflows/build_releases.yml`](.github/workflows/build_releases.yml).\n\n---\n\n## \u2728 Key Features\n\n- **macOS Ventura/Sonoma Native Aesthetic**:\n  - Frameless rounded window (`radius 12px`) with soft drop shadows and 1px hairline borders.\n  - Windows 11 **Mica / Acrylic** translucent backdrop via DWM attributes (`ctypes.windll.dwmapi`) with solid fallback on Linux.\n  - Interactive **traffic-light window buttons** (red/yellow/green) with hover symbols.\n  - Custom sliding pill toggles (`MacToggle`), inset grouped settings cards (`MacCard`), segmented presets, and pill buttons.\n  - Automatic system light/dark theme tracking with contrast ratios $\\ge 4.5:1$ (WCAG AA).",
      "accent": "#f59e0b",
      "secondary": "#ef4444",
      "bg": "rgba(245, 158, 11, 0.08)",
      "glyph": "\u26a1",
      "theme": "Solar Flare"
    },
    {
      "name": "Task-scheduling",
      "description": "Android Touchless Task Scheduling & Automation App for Samsung Galaxy Tab A9",
      "url": "https://github.com/shiva4040/Task-scheduling",
      "stars": 0,
      "forks": 0,
      "language": "Kotlin",
      "languages": [
        "Kotlin"
      ],
      "readme": "# Task Scheduling \u2014 Version 1.0\n\n> **Offline Voice Assistance & Recorded Device Automation for Android**\n\n**Task Scheduling** is a native Kotlin Android application built with Jetpack Compose that empowers users to automate device actions and schedule complex multi-step mobile workflows through physical coordinate recording, accessibility automation, and 100% on-device offline voice recognition.\n\n---\n\n## \ud83d\ude80 Key Features\n\n* **Abstract Luminous Glass Orb Assistant:**\n  * Floating, draggable interactive overlay that pulses with context-aware luminous breathing, listening, thinking, speaking, and error states.\n  * Collapsible into a minimal floating bubble that stays accessible over any app.\n* **Floating Multi-Action Workflow Recorder:**\n  * Record real-world user touch gestures directly on the device: Tap, Long Press, Swipe / Scroll, Node Clicks, Text Input, and Wait delays.\n  * Live floating control bar: Pause/Resume, Step Counter, Undo Last Action, and Done/Save.\n  * Real-time coordinate translation mapped to physical device display profiles.\n* **Clean Create Workflow & Task Builder:**\n  * Streamlined creation interface: Workflow Name, Optional Description, Recording Panel, and Step Review.\n  * Reorder steps, edit parameters, duplicate, or manually add steps without clutter.\n* **Native AccessibilityService Automation:**\n  * Accurate, low-latency execution of recorded gestures using `AccessibilityService.dispatchGesture`.\n  * Visual touch indicators, animated coordinate ripples, and real-time execution progress.\n* **100% Offline Speech Recognition:**\n  * Embedded **Whisper.cpp** (`ggml-tiny-q5_1.bin`) via high-performance native JNI.\n  * Streaming **Sherpa-ONNX** Zipformer (int8) & **Vosk** fallback engines for instant offline transcription.\n  * Complete voice bot diagnostic suite and wake-word / voice command integration.\n* **Glassmorphic UI Design System:**\n  * Material 3 dynamic theming supporting **Light Mode**, **Dark Mode**, and **System Default**.\n  * Restrained indigo, cyan, and glass accents with responsive layouts for phones and tablets.\n* **Robust Local Persistence:**\n  * Atomic JSON file storage with automatic backup and crash-resilient persistence for tasks, custom workflows, and bot preferences.\n\n---\n\n## \ud83d\udcf1 System Requirements\n\n| Requirement | Specification |\n| :--- | :--- |\n| **Operating System** | Android 8.0 (API Level 26) or higher |\n| **Target SDK** | Android 15 (API Level 35) |\n| **CPU Architecture** | `arm64-v8a` (required for native Whisper and Sherpa-ONNX inference) |\n| **Hardware Permissions** | Microphone (Audio Record), System Alert Window (Overlay), Accessibility Service |\n| **Internet Access** | **None required.** Operates entirely offline without cloud dependencies. |\n\n---\n\n## \ud83d\udce5 Download & Installation\n\n### Option 1: Direct APK Download (GitHub Releases)\n\n1. Navigate to the official [Task Scheduling Releases Page](https://github.com/shiva4040/Task-scheduling/releases/tag/v1.0.0).\n2. Download the `app-debug.apk` asset.\n3. On your Android device, open the downloaded file.\n4. If prompted, allow installation of unknown apps from your browser or file manager.\n5. Tap **Install** to complete the setup.\n\n### Option 2: Install via ADB\n\nEnsure your device has USB Debugging enabled, then run:\n\n```bash\nadb install -r app-debug.apk\n```\n\n---\n\n## \u2699\ufe0f Initial Setup & Required Permissions\n\nTo record and automate tasks across applications, **Task Scheduling** requires two system permissions:\n\n1. **Accessibility Service:**\n   * Go to **Settings &rarr; Accessibility &rarr; Installed Apps / Downloaded Services**.\n   * Locate **Task Scheduling** and toggle it **ON**.\n   * *Purpose:* Allows the app to dispatch recorded tap and swipe gestures.\n2. **Display Over Other Apps (Overlay):**\n   * Go to **Settings &rarr; Apps &rarr; Special App Access &rarr; Display over other apps**.\n   * Locate **Task Scheduling** and grant permission.\n   * *Purpose:* Enables the floating luminous orb and floating recorder panel.\n3. **Microphone Permission:**\n   * Granted when prompted within the app.\n   * *Purpose:* Required for local offline voice command processing.\n\n---\n\n## \ud83d\udee0\ufe0f Building from Source\n\n### Prerequisites\n* **Android Studio** Ladybug (2024.2) or newer.\n* **JDK 17** configured as the Gradle JVM.\n* **Android SDK** with Platform API 35 and NDK support.\n\n### Build Steps\n\n1. Clone the repository:\n   ```bash\n   git clone https://github.com/shiva4040/Task-scheduling.git\n   cd Task-scheduling\n   ```\n2. Build the debug APK:\n   ```bash\n   ./gradlew assembleDebug\n   ```\n3. Run all unit tests:\n   ```bash\n   ./gradlew testDebugUnitTest\n   ```\n4. Install directly to a connected device:\n   ```bash\n   ./gradlew installDebug\n   ```\n\nThe compiled APK will be located at:\n`app/build/outputs/apk/debug/app-debug.apk`\n\n---\n\n## \ud83d\udd12 Privacy & Security\n\n* **Zero Telemetry:** The app contains no tracking libraries, analytics SDKs, or third-party advertising modules.\n* **Local Audio Processing:** Voice input is processed exclusively on-device v",
      "accent": "#a855f7",
      "secondary": "#6366f1",
      "bg": "rgba(168, 85, 247, 0.08)",
      "glyph": "\u2756",
      "theme": "Quantum Violet"
    },
    {
      "name": "shiva4040",
      "description": "shiva4040 \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/shiva4040",
      "stars": 0,
      "forks": 0,
      "language": "JavaScript",
      "languages": [
        "JavaScript",
        "CSS",
        "HTML"
      ],
      "readme": "",
      "accent": "#38bdf8",
      "secondary": "#f472b6",
      "bg": "rgba(56, 189, 248, 0.08)",
      "glyph": "\u2727",
      "theme": "Aurora Prism"
    },
    {
      "name": "shivamprasad1001",
      "description": "Hi, I\u2019m Shivam Prasad \u2014 an AI Developer & B.Tech (Final Year) student passionate about building intelligent systems, automation tools, and real-time web apps. ",
      "url": "https://github.com/shivamprasad1001/shivamprasad1001",
      "stars": 0,
      "forks": 0,
      "language": "TypeScript",
      "languages": [
        "TypeScript",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "readme": "",
      "accent": "#22d3ee",
      "secondary": "#3b82f6",
      "bg": "rgba(6, 182, 212, 0.08)",
      "glyph": "\u25c8",
      "theme": "Cyber Cyan"
    },
    {
      "name": "shubham1001-git",
      "description": "shubham1001-git \u2014 Built by @shiva4040",
      "url": "https://github.com/shubham1001-git/shubham1001-git",
      "stars": 0,
      "forks": 1,
      "language": "TypeScript",
      "languages": [
        "TypeScript",
        "CSS",
        "JavaScript",
        "HTML"
      ],
      "readme": "",
      "accent": "#ec4899",
      "secondary": "#8b5cf6",
      "bg": "rgba(236, 72, 153, 0.08)",
      "glyph": "\u2726",
      "theme": "Plasma Magenta"
    },
    {
      "name": "MNIST-From-Scratch-NumPy",
      "description": "Building a Digit Recognizer using only Math and NumPy (No PyTorch)",
      "url": "https://github.com/shiva4040/MNIST-From-Scratch-NumPy",
      "stars": 0,
      "forks": 0,
      "language": "Multi-Stack",
      "languages": [],
      "readme": "",
      "accent": "#f59e0b",
      "secondary": "#ef4444",
      "bg": "rgba(245, 158, 11, 0.08)",
      "glyph": "\u26a1",
      "theme": "Solar Flare"
    },
    {
      "name": "Calculator",
      "description": "Calculator \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/Calculator",
      "stars": 0,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "readme": "# Simple Web Calculator \n\nA clean and minimal **web-based calculator** built using HTML, CSS, and JavaScript. It supports basic arithmetic operations with a neat, light-themed design.\n\n## Features\n\n- Perform basic operations: `+`, `-`, `*`, `/`\n- Input validation (e.g., handles division by zero)\n- Simple, modern light UI\n- Responsive layout for mobile and desktop\n\n## Files Included\n\n- `index.html` \u2013 Structure of the calculator\n- `style.css` \u2013 Light mode styling and layout\n- `main.js` \u2013 Calculator logic in JavaScript\n\n## How to Run\n\n1. Open `index.html` in any browser.\n2. Enter two numbers, select an operator, and press **Calculate**.\n3. The result will appear instantly below the button.\n\n## Tech Used\n\n- HTML5\n- CSS3 (light mode only)\n- Vanilla JavaScript\n\n---\n\n\nFeel free to expand this project by adding dark mode, animation effects, or calculation history!\n",
      "accent": "#a855f7",
      "secondary": "#6366f1",
      "bg": "rgba(168, 85, 247, 0.08)",
      "glyph": "\u2756",
      "theme": "Quantum Violet"
    },
    {
      "name": "password_manager_system-1",
      "description": "password_manager_system-1 \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/password_manager_system-1",
      "stars": 0,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML",
        "Python",
        "CSS",
        "JavaScript",
        "Batchfile"
      ],
      "readme": "",
      "accent": "#38bdf8",
      "secondary": "#f472b6",
      "bg": "rgba(56, 189, 248, 0.08)",
      "glyph": "\u2727",
      "theme": "Aurora Prism"
    },
    {
      "name": "shiva19196.github.io",
      "description": "Here you can find my project",
      "url": "https://github.com/shiva4040/shiva19196.github.io",
      "stars": 0,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML"
      ],
      "readme": "# My_Project\nHere you can find my project\n",
      "accent": "#22d3ee",
      "secondary": "#3b82f6",
      "bg": "rgba(6, 182, 212, 0.08)",
      "glyph": "\u25c8",
      "theme": "Cyber Cyan"
    },
    {
      "name": "AI-Career-Guidance-System",
      "description": "AI-Career-Guidance-System \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/AI-Career-Guidance-System",
      "stars": 0,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML",
        "CSS"
      ],
      "readme": "# AI-Career-Guidance-System\n--------\nhttps://shivamprasad1001.github.io/AI-Career-Guidance-System/\n",
      "accent": "#ec4899",
      "secondary": "#8b5cf6",
      "bg": "rgba(236, 72, 153, 0.08)",
      "glyph": "\u2726",
      "theme": "Plasma Magenta"
    },
    {
      "name": "password_manager_system",
      "description": "password_manager_system \u2014 Built by @shiva4040",
      "url": "https://github.com/shiva4040/password_manager_system",
      "stars": 1,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML",
        "Python",
        "CSS",
        "Batchfile"
      ],
      "readme": "# \ud83d\udd10 Password Manager  \nA simple and secure **Password Manager** built with **Flask** and **HTML/CSS/JavaScript**. It allows users to store, retrieve, and manage passwords for different websites/apps securely.  \n\n![Password Manager UI](https://github.com/shivamprasad1001/Password-Maneger-System/blob/main/demo1.png)  \n\n---\n\n## \ud83d\ude80 Features  \n\u2705 **Offline Mode** \u2013 Works without an internet connection.  \n\u2705 **Store & Retrieve Passwords** \u2013 Securely save credentials for different accounts.  \n\u2705 **Admin Authentication** \u2013 Protect sensitive actions (edit/delete) with authentication.  \n\u2705 **Copy to Clipboard** \u2013 Easily copy usernames & passwords with a single click.  \n\u2705 **Responsive Design** \u2013 Works on both desktop & mobile.  \n\n---\n\n## \ud83d\udee0\ufe0f Technologies Used  \n- **Backend:** Flask (Python)  \n- **Frontend:** HTML, CSS, JavaScript  \n- **Database:** SQLite (Can be extended to MySQL/PostgreSQL)  \n\n---\n\n## \ud83c\udfae Installation & Setup  \n\n### 1\ufe0f\u20e3 Clone the Repository  \n```sh\ngit clone https://github.com/shivamprasad1001/password_manager_system\ncd password_manager_system\n```\n2\ufe0f\u20e3 Create a Virtual Environment\n```sh\npython -m venv venv\n\n```\n```sh\nvenv\\Scripts\\activate\n\n```\n3\ufe0f\u20e3 Install Dependencies\n```sh\npip install -r requirements.txt\n\n```\n4\ufe0f\u20e3 Configure MySQL (If using MySQL instead of SQLite)\n\u26a0\ufe0f Warning: Before running the app, update the MySQL username & password in app.py (Line 14).\nModify this section:\n```sh\n\napp.config['MYSQL_USER'] = \"your_mysql_username\",  # CHANGE THIS\napp.config['MYSQL_PASSWORD'] = \"your_mysql_password\",  # CHANGE THIS\n\n```\n5\ufe0f\u20e3 Run the Flask App\n\n```sh\npython app.py\n\n```\n6\ufe0f\u20e3 Open in Browser\n\n```sh\nhttp://127.0.0.1:5000\n```\n# \ud83d\udd10 Usage\n1\ufe0f\u20e3 Add New Password \u2013 Enter website/app name, username, and password.   \n2\ufe0f\u20e3 Copy Passwords \u2013 Click \ud83d\udccb \"Copy\" to quickly copy credentials.   \n3\ufe0f\u20e3 Edit or Delete \u2013 Requires admin authentication for modifications.   \n\n# \u26a1 Security Considerations\n\ud83d\udd39 Use environment variables instead of storing raw passwords.   \n\ud83d\udd39 Implement encryption (e.g., bcrypt) before saving passwords.    \n\ud83d\udd39 Enable HTTPS if deploying online.    \n\n# \ud83d\udcdc License\nThis project is licensed under the MIT License. Feel free to use and modify it!\n\n# \ud83e\udd1d Contributing\nGot ideas or improvements? Contributions are welcome!\n\n\ud83d\udccc Fork this repo \u2192 Make changes \u2192 Submit a PR\n\n",
      "accent": "#10b981",
      "secondary": "#2dd4bf",
      "bg": "rgba(16, 185, 129, 0.08)",
      "glyph": "\u2b21",
      "theme": "Emerald Fusion"
    },
    {
      "name": "MoodifyAI",
      "description": "An AI-powered music recommendation system that detects emotions from facial expressions and suggests songs tailored to the user's mood.",
      "url": "https://github.com/shiva4040/MoodifyAI",
      "stars": 0,
      "forks": 0,
      "language": "HTML",
      "languages": [
        "HTML",
        "Python"
      ],
      "readme": "\n # **MoodifyAI**\nAn AI-powered music recommendation system that detects emotions from facial expressions and suggests songs tailored to the user's mood.\n\n---\n\n## **Features**\n- Detects emotions from facial expressions using a pre-trained deep learning model.\n- Recommends songs based on the detected emotion by integrating with Spotify.\n- Provides a user-friendly web interface for interaction.\n\n---\n\n## **Technologies Used**\n- **Backend:** Python, Flask, TensorFlow/Keras\n- **Frontend:** HTML, CSS, JavaScript\n- **Spotify Integration:** Spotify Web API\n- **Model:** Pre-trained emotion detection model (`facial_EmotionClassifer.h5`)\n\n---\n\n## **How It Works**\n1. **Emotion Detection:**  \n   The system uses a deep learning model to analyze facial expressions and classify them into emotions such as happy, sad, angry, neutral, etc.\n   \n2. **Spotify API Integration:**  \n   Based on the detected emotion, the app queries Spotify's API for songs that match the mood and displays the results.\n\n3. **User Interface:**  \n   Users interact with the system via a web interface where they can capture or upload images to detect emotions and get music recommendations.\n\n---\n\n## **Getting Started**\n\n### Prerequisites\n- Python 3.x\n- Spotify Developer Account\n- Flask (`pip install flask`)\n- TensorFlow/Keras\n- Other dependencies listed in `requirements.txt`.\n\n---\n\n### **Steps to Set Up the Project**\n\n#### **1. Clone the Repository**\n```bash\ngit clone https://github.com/shivamprasad1001/MoodifyAI.git\ncd MoodifyAI\n```\n\n#### **2. Install Dependencies**\n```bash\npip install -r requirements.txt\n```\n\n#### **3. Get Spotify API Credentials**\n- Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).\n- Log in or create an account.\n- Create a new application and note down the **Client ID** and **Client Secret**.\n- Add a redirect URI for authentication (e.g., `http://localhost:5000/callback`).\n\n#### **4. Set Up Environment Variables**\nCreate a `.env` file in the root directory and add:\n```env\nSPOTIFY_CLIENT_ID=your_client_id_here\nSPOTIFY_CLIENT_SECRET=your_client_secret_here\nSPOTIFY_REDIRECT_URI=http://localhost:5000/callback\n```\n\n#### **5. Run the Application**\n```bash\npython app.py\n```\nOpen your browser and go to `http://localhost:5000`.\n\n---\n\n## **How to Use the Spotify API**\n\n#### **Query Songs Based on Emotion**\nThe app uses the Spotify Web API to fetch songs:\n```python\nimport spotipy\nfrom spotipy.oauth2 import SpotifyClientCredentials\n\n# Authenticate with Spotify\nsp = spotipy.Spotify(auth_manager=SpotifyClientCredentials(\n    client_id=\"your_client_id\",\n    client_secret=\"your_client_secret\"\n))\n\n# Fetch songs based on genre or mood\nresults = sp.search(q=\"genre:pop\", type=\"track\", limit=10)\nfor track in results['tracks']['items']:\n    print(f\"{track['name']} by {track['artists'][0]['name']}\")\n```\n\n---\n\n## **Contributing**\n1. Fork the repository.\n2. Create a new branch:\n   ```bash\n   git checkout -b feature/your-feature-name\n   ```\n3. Commit your changes:\n   ```bash\n   git commit -m \"Add some feature\"\n   ```\n4. Push to the branch:\n   ```bash\n   git push origin feature/your-feature-name\n   ```\n5. Open a pull request.\n\n---\n\n## **License**\nThis project is licensed under the MIT License. See `LICENSE` for details.\n\n---\n\n## **Acknowledgments**\n- [Spotify API Documentation](https://developer.spotify.com/documentation/web-api/)\n- TensorFlow/Keras for the emotion detection model.\n\n---\n",
      "accent": "#f59e0b",
      "secondary": "#ef4444",
      "bg": "rgba(245, 158, 11, 0.08)",
      "glyph": "\u26a1",
      "theme": "Solar Flare"
    }
  ]
};
