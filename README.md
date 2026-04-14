# Rilo — AI Workforce Platform

**Hire AI employees. Manage them like a real team.**

Rilo is an open-source platform for building, running, and managing an AI workforce. Instead of scattered chatbots and one-off scripts, you get persistent AI Employees with identity, tools, schedules, memory, and measurable output — all coordinated through a shared workspace.

## Live Demo

Open `dist/index.html` in your browser after building, or visit the hosted demo (link in repo description).

## Quick Start

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Features

See [FEATURES.md](./FEATURES.md) for the full feature list.

Highlights:
- **AI Employees** as first-class entities with identity, email, phone, skills, tools, schedule, memory, and learnings
- **Projects** with Kanban (drag-and-drop), Channel chat, Files, Team
- **1:1 Chat** with every agent
- **BYO API Keys** — Anthropic, OpenAI, Google, Groq, Ollama, custom endpoints
- **MCP Server** support for tool integrations
- **Per-agent email + phone number** (inbound/outbound)
- **Team-level + project-level shared drive**
- **Human-in-the-loop** review queue for sensitive actions
- **Terminal-style logs**, spend tracking, audit log
- **Swiss International design system** — black/white/red, clean and dense

## Design System

Swiss International Typographic Style:
- Inter typeface, weight 900 for headers, 0 radius
- Black/white base, single accent red (#FF3000)
- Thick borders, numbered section labels (01 / 02 / 03)
- Grid and dot patterns for texture

## Tech Stack

- React 18 + Vite 5
- lucide-react icons
- Single-file prototype (`src/App.jsx`) — no backend, all in-memory

## License

Apache 2.0
