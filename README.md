<div align="center">

# ◆ CYBERNEXUS

### The Complete Cybersecurity Learning Universe

> **Understand the system. Discover the weakness. Engineer the defense.**

[![Modules](https://img.shields.io/badge/Modules-39-00e5ff?style=for-the-badge)](#-curriculum)
[![Lessons](https://img.shields.io/badge/Lessons-990-00e5ff?style=for-the-badge)](#-curriculum)
[![Labs](https://img.shields.io/badge/Interactive_Labs-17-34d399?style=for-the-badge)](#-cybernexus-lab)
[![Case Studies](https://img.shields.io/badge/Case_Studies-10-f87171?style=for-the-badge)](#-case-studies)
[![Deployment](https://img.shields.io/badge/GitHub_Pages-main%2Fdocs-38bdf8?style=for-the-badge)](#-deployment)

A premium, dark-futuristic cybersecurity university in the browser — from your first bit
to enterprise security architecture. **39 modules · 13 parts · 7 professional tracks ·
17 working labs · 10 case studies · mastery assessments.**

</div>

---

## ✨ What you get

| Area | Implementation |
|---|---|
| **Curriculum** | All **39 modules / 990 lessons** from [`SPEC.md`](SPEC.md), each following the 10-section lesson structure (Big Picture → Intuition → Deep Dive → Visual → Real World → Lab → Misconceptions → Knowledge Check → Mastery Challenge → Further Exploration) |
| **CyberNexus Lab** | **17 interactive browser labs** — packet journey, DNS, TCP & TLS handshakes, subnet calculator, firewall simulator, SHA-256 avalanche + password entropy, Caesar/XOR, Diffie–Hellman, RSA, binary/CPU visualizer, SQLi & XSS prevention, SOC log triage, file-integrity verifier, STRIDE threat modeling, incident-response simulation |
| **Visualizations** | Network journey diagram, packet-anatomy inspector (OSI layers), OS internals map, cryptography flow, clickable attack-surface map, incident lifecycle |
| **Assessments** | Per-module mastery quizzes (39 × 3, ≥80% checkpoint) + 20-question mixed exam, instant explanations, persistent scores |
| **Progress LMS** | Dashboard, XP, mastery levels (Introduced → Expert), 10 achievement badges, bookmarks, per-lesson notes, active-day streaks, recommendations — all in `localStorage`, no account needed |
| **Case studies** | WannaCry, NotPetya, SolarWinds, Equifax, Target, Colonial Pipeline, Stuxnet, Heartbleed, Log4Shell, MOVEit — root cause → detection gaps → engineering lessons |
| **Tracks** | Penetration Tester · Red Team · Blue Team · Security Researcher · Cloud Security · AppSec · Architect |
| **Knowledge Library** | Searchable 45-term glossary in plain English |

## 🎓 The journey (5 levels)

1. **Explorer** — absolute beginner, zero assumed knowledge
2. **Practitioner** — intermediate, programming/OS/networking fluency
3. **Specialist** — deep expertise in one domain
4. **Engineer** — professional investigations, architecture, assessments
5. **Architect** — enterprise strategy, research, leadership

## 🚀 Run it

No build step, no dependencies — it's a static site in [`docs/`](docs/).

```bash
# option A: any static server
python3 -m http.server 8765 --directory docs
# → http://localhost:8765

# option B: just open the file
open docs/index.html
```

## 🌐 Deployment (GitHub Pages)

This repo deploys from **`main` / `docs`** — no `gh-pages` branch, no CI files.

1. Push `main` to GitHub
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` `/docs`**
3. Your university is live. Progress stays private in each visitor's browser.

## 🧱 Structure

```text
Cybernexus/
├── SPEC.md                  # The original product specification (source of truth)
├── build.py                 # Generator: SPEC.md → data.js + content/
├── content/                 # Scalable content tree (spec §12): per-module
│                            #   module-overview.md, lessons/, assessments/,
│                            #   practical-labs/, resources.md  (990 lesson files)
└── docs/                    # ← the web app (GitHub Pages root)
    ├── index.html
    └── assets/
        ├── css/style.css    # Dark-futuristic research-lab design system
        └── js/
            ├── data.js      # GENERATED curriculum/quiz/tracks/cases/glossary
            ├── labs.js      # 17 interactive labs (pure client-side math/crypto)
            ├── viz.js       # Visualizations
            └── app.js       # Router, lessons, quizzes, progress engine
```

### Regenerating content

Edit [`SPEC.md`](SPEC.md) (add a topic/module) or the teaching content in
[`build.py`](build.py), then:

```bash
python3 build.py   # regenerates docs/assets/js/data.js + content/
```

Lesson metadata follows the spec's schema (`id`, `title`, `difficulty`,
`estimatedMinutes`, `prerequisites`, `learningObjectives`, `status`).

## 🧪 Labs — real math, real crypto, zero risk

- **Subnet calculator** — exact CIDR math (hand-verified in tests)
- **Diffie–Hellman & RSA** — real modular exponentiation (`BigInt`), toy-size parameters you can verify by hand
- **SHA-256** — via Web Crypto, with avalanche measurement
- **SQLi/XSS labs** — simulate *query construction* and *output encoding*; payloads are never executed against anything
- **SOC triage & IR sim** — scored defensive exercises on fictional data

> **Ethics first (SPEC §6/§16):** every practical is a browser simulation or assumes
> systems you own / are explicitly authorized to test. Defensive, legal, responsible — always.

## ✅ Verified

- JS syntax-checked (`node --check` on all bundles)
- Data integrity tests: 39 modules · 13 parts · 990 lessons · 39 quiz banks · 17 labs
- Lab math unit-tested (subnetting, DH agreement, Caesar round-trip, entropy)
- All 12 routes smoke-tested in a real browser — zero console errors
- Responsive + accessible (skip link, ARIA progress bars, semantic landmarks)

## 🗺️ Roadmap status (SPEC §14)

- [x] Phase 1 — Foundation: design system, navigation, homepage, curriculum architecture
- [x] Phase 2 — Learning engine: module/lesson pages, prerequisites, bookmarks, notes
- [x] Phase 3 — Core curriculum: computing, OS, Linux, programming, networking, security fundamentals
- [x] Phase 4 — Advanced curriculum: crypto, web/AppSec, ethical hacking, network/system security, malware, forensics, cloud, advanced engineering, governance
- [x] Phase 5 — Interactive labs (17) + visualizations
- [x] Phase 6 — Assessments, mastery levels, badges, progress tracking
- [x] Phase 7 — Professional tracks A–G
- [x] Phase 8 — Quality: syntax tests, browser route smoke tests, responsive/a11y pass

## 📜 License

MIT — see [LICENSE](LICENSE). Learn freely, build defensively.
