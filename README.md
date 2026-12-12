# Uzhavar Uravu | உழவர் உறவு

**Tamil Nadu Integrated Farmers Network & Agricultural Intelligence Platform**

- **Live Web App (GitHub Pages)**: https://kiru6006.github.io/farmer-connect/
- **Stack**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React + Recharts (360px Mobile-First Bilingual PWA) · Python 3.12 FastAPI + PostgreSQL 16 + PostGIS + Redis
- **Design System**: Aligned with `mla-portfolio` — Deep Crimson/Rose (`#881337` / `rose-900`), Slate (`slate-50`/`slate-900`), Amber (`amber-100`/`amber-900`), Emerald (`emerald-700`), Teal (`teal-700`), and `Noto Sans Tamil` + `Inter`

## Documentation Map (`docs/` & BRDs)

| File | Purpose |
|---|---|
| [farmer-brd.md](./farmer-brd.md) | 12-Domain Integrated Farmers Ecosystem BRD & FRS |
| [Farmer-BRD-v1.0.md](./Farmer-BRD-v1.0.md) | Release-Gated Pilot BRD v1.0 (R0–R5, DPDP, Guardrails, Antigravity Build Kit) |
| [docs/01-implementation-plan-and-ai-sdlc.md](./docs/01-implementation-plan-and-ai-sdlc.md) | Master Implementation Plan, ADRs, Tech Stack/Theme Lock & AI-SDLC |
| [docs/02-high-level-design.md](./docs/02-high-level-design.md) | High-Level Design (C4 Context/Container, Trust Graph, Deterministic Rules, AI Gateway, DPDP Security) |
| [docs/03-low-level-design.md](./docs/03-low-level-design.md) | Low-Level Design (PostgreSQL/PostGIS DDL, State Machines, REST/WS Contracts, React 19 Architecture) |
| [docs/DOC-25-FARMER-LEGAL-CONNECT.md](./docs/DOC-25-FARMER-LEGAL-CONNECT.md) | Farmer Legal Services & Compensation Connect Specification (உழவர் சட்ட உதவி மையம்) |
| [docs/DOC-26-UZHAVAR-EXCHANGE.md](./docs/DOC-26-UZHAVAR-EXCHANGE.md) | Uzhavar Exchange & Agricultural Expert Network Specification (உழவர் பரிமாற்றம்) |
| [docs/IMPLEMENTATION_STATUS.md](./docs/IMPLEMENTATION_STATUS.md) | Release Tracker (R0–R5, Employment v3.1, Legal DOC-25, Exchange DOC-26), Legal Checklist & External Data Dependencies |

## Quick Start

```bash
# Frontend (React 19 Bilingual PWA)
cd apps/web && npm install && npm run dev

# Backend (FastAPI Modular Monolith — R1..R5)
cd apps/api && pip install -e ".[dev]" && uvicorn src.main:app --reload

# Full Local Stack (PostgreSQL + PostGIS + Redis + MinIO + API)
docker compose -f infra/docker-compose.yml up -d

# Verification (Pytest + AI-SDLC Eval Harness + Vitest + Vite Build)
cd apps/api && pytest -q
python3 evals/run_ai_eval.py
cd apps/web && npm test && npm run build
```

## GitHub Pages Deployment

Pushing to `main` automatically runs [.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml) to test, build, and deploy `apps/web/dist` to GitHub Pages.
