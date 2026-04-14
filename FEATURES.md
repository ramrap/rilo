# Rilo — Open Source AI Workforce Platform

**Tagline:** Hire AI employees. Manage them like a real team.

Rilo is an open-source platform for building, running, and managing an AI workforce. Instead of scattered chatbots and one-off scripts, you get persistent AI Employees with identity, tools, schedules, memory, and measurable output — all coordinated through a shared workspace.

---

## 1. Core Concepts

### 1.1 AI Employees (Agents)
- Persistent agents with a **role, title, avatar, and category** (Growth, Engineering, Sales, Ops, Support, Internal)
- Each agent has:
  - **Identity** — name, bio, legal entity (for contracts), job description
  - **Communication layer** — dedicated email address and phone number (SMS/voice)
  - **Model configuration** — choose provider (Anthropic, OpenAI, Google, Groq, local/Ollama) and model
  - **Tools** — configurable per-agent (Gmail, LinkedIn, GitHub, Instantly, Slack, Notion, Stripe, custom MCP servers)
  - **Skills** — tagged capabilities surfaced in search/assignment
  - **Schedule** — cron-based recurring jobs, event triggers, or on-demand
  - **Memory** — long-term vector store + short-term conversation buffer
  - **Learnings** — self-improvement journal (what worked, what failed)
  - **Budget** — per-agent spend cap in tokens/USD

### 1.2 Humans
- Invite teammates with roles: Owner, Admin, Manager, Member, Viewer
- Humans and agents appear side-by-side in teams and projects
- Humans can be assigned tasks, tagged in reviews, and CC'd on agent threads

### 1.3 Projects
- Container for collaborative work across humans + agents
- Each project has:
  - Descriptive dashboard (progress, active tasks, recent activity, spend)
  - Kanban board (Backlog / In Progress / Review / Done)
  - Channel (shared chat stream)
  - Files (everything agents produce lives here)
  - Team (members, human + agent)
  - Docs & specs

### 1.4 Teams
- Group agents + humans by department (Marketing, Engineering, Sales, Ops)
- Team-level shared drive and knowledge base
- Team-level OKRs/goals

### 1.5 Orchestrator
- Central coordination layer that routes tasks to the right agent
- Supports hub-and-spoke, sequential, and parallel topologies
- Handles retries, timeouts, human-in-the-loop approvals

---

## 2. Workspace UI

### 2.1 Sidebar Navigation
- Company switcher (multi-tenant)
- Primary nav: Dashboard, Projects, Tasks, Drive, Channels, Apps, Store
- **Team section** grouped by category with agent counts, expandable
- **Getting Started checklist** widget for onboarding
- Trial counter + Subscribe link (for hosted version)
- User profile + credits/spend at bottom

### 2.2 Dashboard
- **Daily report** — plain-language summary of what the workforce did across all tools
- Agent status donut (working / waiting / idle / offline)
- Active projects, pending reviews, spend today
- Terminal-style log stream with level filtering
- Upcoming scheduled jobs

### 2.3 Employees Page
- **Grid of agent cards** (avatar, title, category, status, current task, tool icons)
- Filter by category, status, tools, model
- Quick actions: Pause, Resume, Chat, Configure
- "Hire new employee" button → role templates or from scratch

### 2.4 Agent Detail Page
Tabs:
- **Profile** — identity, email, phone, legal entity, bio
- **Chat** — 1:1 conversation UI with message bubbles, file attachments, voice
- **Inbox** — emails/SMS received by the agent
- **Compute** — spend tracking (tokens, USD), model call history
- **Activity** — timeline of every action taken
- **Learnings** — self-improvement journal entries
- **Settings** — model, tools, schedule, budget, memory

### 2.5 Projects Page
- Card grid of projects with status, member avatars, progress
- Project workspace with sub-tabs: Dashboard, Kanban, Channel, Files, Team

### 2.6 Kanban Board
- **Clickable cards** → full task detail modal
- **Drag-and-drop** between columns
- Columns: Backlog, In Progress, Review, Done
- Assignee (human or agent), priority, due date, labels
- Subtasks, checklist, attachments, comments

### 2.7 Drive / Files
- Team-level drive (shared by department)
- Project-level files (scoped to project)
- Every file an agent creates is surfaced automatically
- Filterable by agent, type, date
- Preview for md/pdf/images/code

### 2.8 Channels
- Shared chat streams per project/team
- Mention agents (`@sophie`) to assign work
- Threaded replies, reactions, file sharing

### 2.9 Review Queue
- Floating pill showing pending reviews
- Human-in-the-loop approvals for outbound email, code pushes, purchases
- Approve / Reject / Edit inline

### 2.10 Apps / Store
- Marketplace of agent templates (SDR, Content Writer, QA Engineer, Recruiter, …)
- MCP server marketplace
- Skill packs and prompt libraries

---

## 3. Integrations & Tools

### 3.1 Model Providers (BYO API Keys)
Anthropic, OpenAI, Google Gemini, Groq, Mistral, DeepSeek, xAI, Ollama (local), vLLM, LM Studio, custom OpenAI-compatible endpoints

### 3.2 MCP (Model Context Protocol)
- Install MCP servers from the marketplace or custom URLs
- Per-agent tool permissions
- OAuth + API key credentials stored encrypted

### 3.3 First-party Connectors
Communication: Gmail, Outlook, SMTP, Twilio, Instantly, Slack, Discord, Teams
Work: GitHub, GitLab, Linear, Jira, Notion, Asana, Trello, ClickUp
Sales/CRM: Salesforce, HubSpot, Pipedrive, Apollo, Clay, LinkedIn Sales Nav
Data: Postgres, MySQL, Snowflake, BigQuery, Airtable, Google Sheets
Files: Google Drive, Dropbox, Box, S3, local filesystem
Commerce: Stripe, Shopify, QuickBooks, Xero
Web: Browserbase, Playwright, Firecrawl, web search

### 3.4 Communication Infra
- Per-agent email via forwarding domain or custom SMTP
- Per-agent phone number via Twilio/Vonage (SMS + voice)
- Inbound routing → agent inbox → auto-triage

---

## 4. Agent Runtime

- Event loop with tool-use, reflection, and planning phases
- Retry + exponential backoff on tool failures
- Streaming output to UI
- Parallel tool calls
- Cost & latency tracking per step
- Checkpoint/resume for long-running tasks
- Sandboxed code execution (Docker/Firecracker)

---

## 5. Knowledge & Memory

- Vector store (pgvector default, Pinecone/Weaviate/Qdrant supported)
- Per-agent, per-team, per-project memory scopes
- RAG over uploaded docs, drive files, web pages
- Auto-summarization of long conversations
- Shared knowledge graph across the workforce

---

## 6. Scheduling & Triggers

- Cron-style recurring schedules
- Event triggers: email received, webhook, file uploaded, Slack mention, form submitted, cron
- Chained workflows (agent A finishes → agent B starts)
- Conditional routing based on output

---

## 7. Observability

- Terminal-style log stream with level filtering (debug/info/warn/error)
- Per-agent activity timeline
- Token & USD spend dashboards (by agent, team, project, day)
- Tool call traces with inputs/outputs
- Latency percentiles
- Error rate alerts

---

## 8. Governance & Safety

- Human-in-the-loop approval gates on sensitive actions (send email, push code, spend money)
- Role-based access control (RBAC)
- Per-agent budget caps with hard stops
- Audit log of every action (who/what/when/why)
- PII redaction in logs
- Tool allowlists / blocklists
- SSO (Google, Microsoft, SAML, OIDC)
- 2FA / MFA

---

## 9. Settings

- **Account** — profile, password, 2FA
- **Company** — name, logo, domain, legal entity
- **Billing** — plan, usage, invoices (hosted version)
- **API Keys** — model provider keys, webhook secrets
- **Model Providers** — add/remove, set defaults per task type
- **MCP Servers** — install, configure, permission
- **Team Members** — invite, roles, remove
- **Integrations** — OAuth connections, credentials
- **Notifications** — email, Slack, in-app preferences
- **Security** — SSO, session management, IP allowlist, audit log
- **Webhooks** — outbound event subscriptions
- **Data** — export, retention, deletion

---

## 10. Developer Platform

- REST + GraphQL APIs for every resource
- Webhooks for every event
- SDKs: TypeScript, Python, Go
- CLI (`rilo`) for agent scaffolding + deploys
- Plugin system for custom tools, triggers, UI widgets
- Self-hostable via Docker Compose, Kubernetes Helm chart, or managed cloud
- Open source under Apache 2.0

---

## 11. Deployment

- **Cloud** (managed, hosted by Rilo)
- **Self-hosted** via Docker Compose (single VM)
- **Kubernetes** via Helm chart (production clusters)
- **Local dev** via `rilo dev` CLI (single binary)
- BYO database (Postgres), BYO object store (S3-compatible)

---

## 12. Stretch / Roadmap

- Voice-first agent interaction (always-on)
- Multi-agent debate for high-stakes decisions
- Fine-tuning pipeline on workforce output
- Marketplace revenue share for template creators
- Mobile apps (iOS, Android)
- Browser extension for in-context agent summoning
- Agent-to-agent messaging protocol (cross-org)
