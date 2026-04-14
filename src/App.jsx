import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, FolderKanban, Users, ClipboardCheck, Settings,
  Search, Bell, ChevronDown, ChevronRight, Plus, MessageSquare,
  CheckCircle2, Clock, AlertCircle, Bot, ArrowRight, Grip,
  MoreHorizontal, Send, Eye, ThumbsUp, ThumbsDown, RotateCcw,
  Zap, TrendingUp, Target, PenTool, Megaphone, BarChart3,
  Globe, Hash, Activity, Filter, Star, Sparkles, Play, Pause,
  X, ChevronLeft, Wrench, Brain, Shield, Calendar, ChevronsUpDown,
  Layers, CircleDot, Square, Circle, Terminal, Monitor,
  UserCircle, Radio, Wifi, WifiOff, Mail, Phone, FileText,
  FolderOpen, HardDrive, Download, Upload, Link, ExternalLink,
  ArrowUpRight, Minus, BarChart2, PieChart, TrendingDown,
  Inbox, GitBranch, Database, Key, Image, File, Folder,
  ChevronUp
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   SWISS INTERNATIONAL DESIGN SYSTEM — TOKENS
   ═══════════════════════════════════════════════════════════ */
const T = {
  bg: "#FFFFFF",
  fg: "#000000",
  muted: "#F2F2F2",
  accent: "#FF3000",
  border: "#000000",
  gray: "#999999",
  lightGray: "#E5E5E5",
  white: "#FFFFFF",
  font: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  radius: 0,
};

/* ═══════════════════════════════════════════════════════════
   SAMPLE DATA
   ═══════════════════════════════════════════════════════════ */
const agents = [
  {
    id: 1, title: "Reddit Marketing Specialist", icon: "🎯", category: "Growth",
    model: "Claude Sonnet", provider: "Anthropic", status: "working",
    currentTask: "Post engagement in r/startups",
    skills: ["Community Engagement", "Trend Analysis", "Content Scheduling"],
    schedule: "Mon-Fri 9am-6pm",
    tools: [
      { name: "Reddit API", icon: "🔗", connected: true },
      { name: "Buffer", icon: "📅", connected: true },
      { name: "Notion", icon: "📝", connected: true },
    ],
    comms: { email: "reddit-agent@rilo.ai", phone: "+1 (555) 0101" },
  },
  {
    id: 2, title: "Google Ads Manager", icon: "📊", category: "Growth",
    model: "GPT-4o", provider: "OpenAI", status: "working",
    currentTask: "Optimize Q2 ad bids",
    skills: ["Bid Optimization", "A/B Testing", "Budget Management"],
    schedule: "Always On",
    tools: [
      { name: "Google Ads", icon: "📈", connected: true },
      { name: "Analytics", icon: "📉", connected: true },
      { name: "Sheets", icon: "📋", connected: false },
    ],
    comms: { email: "ads-agent@rilo.ai", phone: null },
  },
  {
    id: 3, title: "Content Writer", icon: "✍️", category: "Growth",
    model: "Claude Sonnet", provider: "Anthropic", status: "waiting",
    currentTask: "Awaiting review on newsletter",
    skills: ["Blog Writing", "Newsletter", "SEO Content"],
    schedule: "Mon-Fri 9am-6pm",
    tools: [
      { name: "Notion", icon: "📝", connected: true },
      { name: "WordPress", icon: "🌐", connected: true },
      { name: "Grammarly", icon: "✅", connected: true },
      { name: "Mailchimp", icon: "📧", connected: true },
    ],
    comms: { email: "writer-agent@rilo.ai", phone: null },
  },
  {
    id: 4, title: "SEO Specialist", icon: "🔍", category: "Growth",
    model: "GPT-4o", provider: "OpenAI", status: "idle",
    currentTask: null,
    skills: ["Keyword Research", "Technical SEO", "Link Building"],
    schedule: "Manual Only",
    tools: [
      { name: "Ahrefs", icon: "🔗", connected: true },
      { name: "Search Console", icon: "🔎", connected: true },
      { name: "Semrush", icon: "📊", connected: false },
    ],
    comms: { email: "seo-agent@rilo.ai", phone: null },
  },
  {
    id: 5, title: "Email Marketing Agent", icon: "📧", category: "Growth",
    model: "Claude Haiku", provider: "Anthropic", status: "working",
    currentTask: "Drip campaign sequencing",
    skills: ["Drip Campaigns", "A/B Testing", "List Management"],
    schedule: "Always On",
    tools: [
      { name: "Mailchimp", icon: "📧", connected: true },
      { name: "Instantly", icon: "⚡", connected: true },
      { name: "HubSpot", icon: "🟠", connected: true },
    ],
    comms: { email: "email-agent@rilo.ai", phone: "+1 (555) 0105" },
  },
  {
    id: 6, title: "Social Media Manager", icon: "📱", category: "Growth",
    model: "GPT-4o", provider: "OpenAI", status: "offline",
    currentTask: null,
    skills: ["Scheduling", "Analytics", "Engagement"],
    schedule: "Manual Only",
    tools: [
      { name: "LinkedIn", icon: "💼", connected: true },
      { name: "Twitter/X", icon: "🐦", connected: true },
      { name: "Buffer", icon: "📅", connected: false },
    ],
    comms: { email: "social-agent@rilo.ai", phone: "+1 (555) 0106" },
  },
  {
    id: 7, title: "Data Analyst", icon: "📉", category: "Engineering",
    model: "Claude Sonnet", provider: "Anthropic", status: "working",
    currentTask: "Compiling weekly KPI dashboard",
    skills: ["Analytics", "Reporting", "SQL", "Python"],
    schedule: "Mon-Fri 9am-6pm",
    tools: [
      { name: "BigQuery", icon: "🗄️", connected: true },
      { name: "Looker", icon: "👁️", connected: true },
      { name: "GitHub", icon: "🐙", connected: true },
    ],
    comms: { email: "data-agent@rilo.ai", phone: null },
  },
  {
    id: 8, title: "Customer Support Bot", icon: "💬", category: "Sales",
    model: "Claude Haiku", provider: "Anthropic", status: "offline",
    currentTask: null,
    skills: ["Ticket Triage", "FAQ", "Escalation"],
    schedule: "Manual Only",
    tools: [
      { name: "Intercom", icon: "💬", connected: true },
      { name: "Zendesk", icon: "🎫", connected: false },
      { name: "Gmail", icon: "📧", connected: true },
    ],
    comms: { email: "support-agent@rilo.ai", phone: "+1 (555) 0108" },
  },
];

const humanMembers = [
  { id: "h1", name: "Rahul", avatar: "R", role: "Owner" },
  { id: "h2", name: "Priya", avatar: "P", role: "Admin" },
  { id: "h3", name: "Dev", avatar: "D", role: "Member" },
];

const projects = [
  {
    id: 1, name: "Q2 GTM Campaign", icon: "→", status: "Active",
    agentIds: [1, 2, 3, 5], humanIds: ["h1", "h2"],
    tasksActive: 5, tasksReview: 2, tasksDone: 14,
    description: "Full go-to-market push for Q2 — ads, email, Reddit, and content.",
    files: [
      { name: "Q2-strategy.pdf", type: "pdf", size: "2.4 MB", agent: "Content Writer", date: "Apr 12" },
      { name: "ad-copy-v3.md", type: "md", size: "12 KB", agent: "Google Ads Manager", date: "Apr 13" },
      { name: "newsletter-draft.html", type: "html", size: "48 KB", agent: "Content Writer", date: "Apr 14" },
      { name: "reddit-analysis.csv", type: "csv", size: "156 KB", agent: "Reddit Marketing Specialist", date: "Apr 14" },
    ],
  },
  {
    id: 2, name: "Newsletter Automation", icon: "◆", status: "Active",
    agentIds: [3, 5], humanIds: ["h1"],
    tasksActive: 2, tasksReview: 1, tasksDone: 8,
    description: "Automated weekly newsletter pipeline — content curation to delivery.",
    files: [
      { name: "template-v2.html", type: "html", size: "32 KB", agent: "Content Writer", date: "Apr 11" },
      { name: "subscriber-segments.csv", type: "csv", size: "89 KB", agent: "Email Marketing Agent", date: "Apr 13" },
    ],
  },
  {
    id: 3, name: "Reddit Growth", icon: "●", status: "Active",
    agentIds: [1, 4], humanIds: ["h1", "h3"],
    tasksActive: 4, tasksReview: 0, tasksDone: 6,
    description: "Organic community presence across relevant subreddits.",
    files: [
      { name: "subreddit-map.json", type: "json", size: "8 KB", agent: "Reddit Marketing Specialist", date: "Apr 10" },
      { name: "keyword-targets.csv", type: "csv", size: "24 KB", agent: "SEO Specialist", date: "Apr 12" },
      { name: "post-schedule.md", type: "md", size: "6 KB", agent: "Reddit Marketing Specialist", date: "Apr 14" },
    ],
  },
  {
    id: 4, name: "SEO Overhaul", icon: "■", status: "Paused",
    agentIds: [4, 7], humanIds: ["h3"],
    tasksActive: 0, tasksReview: 0, tasksDone: 3,
    description: "Technical SEO audit and content optimization sprint.",
    files: [
      { name: "audit-report.pdf", type: "pdf", size: "1.8 MB", agent: "SEO Specialist", date: "Apr 8" },
    ],
  },
];

// Team-level shared docs
const teamDocs = [
  { name: "Brand Guidelines v2.pdf", type: "pdf", size: "4.2 MB", owner: "Rahul", date: "Apr 1", shared: true },
  { name: "Tone of Voice.md", type: "md", size: "18 KB", owner: "Content Writer", date: "Mar 28", shared: true },
  { name: "Q2 OKRs.md", type: "md", size: "8 KB", owner: "Rahul", date: "Apr 5", shared: true },
  { name: "Competitor Analysis.csv", type: "csv", size: "234 KB", owner: "Data Analyst", date: "Apr 10", shared: true },
  { name: "API Keys & Config.env", type: "env", size: "2 KB", owner: "Rahul", date: "Apr 2", shared: false },
  { name: "Weekly Standup Template.md", type: "md", size: "3 KB", owner: "Priya", date: "Mar 25", shared: true },
  { name: "Customer Personas.pdf", type: "pdf", size: "1.6 MB", owner: "Priya", date: "Apr 7", shared: true },
  { name: "Content Calendar Q2.csv", type: "csv", size: "67 KB", owner: "Content Writer", date: "Apr 12", shared: true },
];

const kanbanTasks = {
  backlog: [
    { id: 1, title: "Research r/SaaS trends", agent: "Reddit Marketing Specialist", agentIcon: "🎯", auto: false, priority: "medium", comments: 2 },
    { id: 2, title: "Draft email templates", agent: "Email Marketing Agent", agentIcon: "📧", auto: true, priority: "low", comments: 0 },
  ],
  inProgress: [
    { id: 3, title: "Optimize Q2 ad bids", agent: "Google Ads Manager", agentIcon: "📊", auto: false, priority: "high", comments: 3, elapsed: "2h" },
    { id: 4, title: "Keyword gap analysis", agent: "SEO Specialist", agentIcon: "🔍", auto: false, priority: "medium", comments: 1, elapsed: "45m" },
  ],
  review: [
    { id: 5, title: "Q2 Newsletter Draft", agent: "Content Writer", agentIcon: "✍️", auto: false, priority: "high", comments: 4, waiting: "45m" },
    { id: 6, title: "Reddit post for r/startups", agent: "Reddit Marketing Specialist", agentIcon: "🎯", auto: false, priority: "medium", comments: 2, waiting: "20m" },
  ],
  done: [
    { id: 7, title: "Post in r/startups thread", agent: "Reddit Marketing Specialist", agentIcon: "🎯", auto: false, priority: "medium", comments: 5 },
    { id: 8, title: "Weekly ad spend report", agent: "Google Ads Manager", agentIcon: "📊", auto: true, priority: "low", comments: 1 },
  ],
};

const channelMessages = [
  { id: 1, agent: "Reddit Marketing Specialist", icon: "🎯", time: "2m ago", type: "completion", text: 'Completed: "Post engagement response in r/startups" — got 12 upvotes in first hour.', taskId: 7 },
  { id: 2, agent: "Google Ads Manager", icon: "📊", time: "15m ago", type: "started", text: 'Started: "Optimize Q2 ad campaign bids" — Adjusting bids on 3 ad groups.', taskId: 3 },
  { id: 3, agent: "Orchestrator", icon: "⬤", time: "30m ago", type: "task_created", text: "Created 3 new tasks from weekly plan and assigned to Reddit Specialist (2) and Content Writer (1)." },
  { id: 4, agent: "Content Writer", icon: "✍️", time: "45m ago", type: "review", text: '"Q2 Newsletter Draft" — Draft is ready. Please review before publish.', taskId: 5 },
  { id: 5, agent: "SEO Specialist", icon: "🔍", time: "1h ago", type: "started", text: 'Started: "Keyword gap analysis" — Analyzing competitor keyword rankings.', taskId: 4 },
];

const reviewItems = [
  { id: 1, title: "Q2 Newsletter Draft", agent: "Content Writer", agentIcon: "✍️", waiting: "45m", preview: "Subject: AI Trends Q2 2026 — Dear subscribers, this month we cover the biggest shifts in AI automation..." },
  { id: 2, title: "Reddit Post Draft", agent: "Reddit Marketing Specialist", agentIcon: "🎯", waiting: "20m", preview: "Title: We built an open-source AI workforce platform — here's what we learned..." },
  { id: 3, title: "Ad Copy Variations", agent: "Google Ads Manager", agentIcon: "📊", waiting: "10m", preview: "Variation A: 'Automate your marketing team' — Variation B: 'Your AI team, managed like a real one'..." },
];

const terminalLogs = [
  { ts: "14:32:07", level: "INFO", source: "orchestrator/q2-gtm", msg: "Decomposed weekly plan → 3 new tasks created" },
  { ts: "14:32:08", level: "ASSIGN", source: "orchestrator/q2-gtm", msg: 'Task "Research r/SaaS trends" → Reddit Marketing Specialist' },
  { ts: "14:32:08", level: "ASSIGN", source: "orchestrator/q2-gtm", msg: 'Task "Draft email templates" → Email Marketing Agent' },
  { ts: "14:32:09", level: "ASSIGN", source: "orchestrator/q2-gtm", msg: 'Task "Write blog post on MCP" → Content Writer' },
  { ts: "14:32:15", level: "START", source: "reddit-specialist", msg: 'Picked up task: "Research r/SaaS trends"' },
  { ts: "14:32:16", level: "TOOL", source: "reddit-specialist", msg: "Calling Reddit API → GET /r/SaaS/hot?limit=25" },
  { ts: "14:32:18", level: "TOOL", source: "reddit-specialist", msg: "Calling Sentiment Analyzer → analyze(posts, context='SaaS')" },
  { ts: "14:33:01", level: "INFO", source: "google-ads-mgr", msg: 'Resumed task: "Optimize Q2 ad bids" — checking CTR data' },
  { ts: "14:33:02", level: "TOOL", source: "google-ads-mgr", msg: "Calling Google Ads API → GET /campaigns/q2/adgroups" },
  { ts: "14:33:05", level: "TOOL", source: "google-ads-mgr", msg: "Calling Google Ads API → PATCH /adgroups/1842/bids {cpc: 1.45}" },
  { ts: "14:33:06", level: "COST", source: "google-ads-mgr", msg: "API cost this session: $0.014 (model) + $0.00 (tools)" },
  { ts: "14:33:22", level: "DONE", source: "content-writer", msg: 'Completed: "Q2 Newsletter Draft" → moved to Review' },
  { ts: "14:33:22", level: "REVIEW", source: "content-writer", msg: "Awaiting human approval from Rahul or Priya" },
  { ts: "14:33:45", level: "SELF-TASK", source: "reddit-specialist", msg: 'Created sub-task: "Compile top 10 SaaS trends from data"' },
  { ts: "14:33:46", level: "GUARD", source: "system", msg: "reddit-specialist: 2/5 self-tasks used for parent task #1" },
  { ts: "14:34:10", level: "START", source: "email-agent", msg: 'Picked up task: "Draft email templates" — loading drip sequence config' },
  { ts: "14:34:12", level: "TOOL", source: "email-agent", msg: "Calling Mailchimp API → GET /templates?type=drip" },
  { ts: "14:34:30", level: "WARN", source: "seo-specialist", msg: "Agent idle — no tasks in backlog for Reddit Growth project" },
  { ts: "14:34:31", level: "INFO", source: "orchestrator/reddit-growth", msg: "Notified: SEO Specialist idle. Checking if new tasks can be generated." },
  { ts: "14:35:00", level: "HEARTBEAT", source: "system", msg: "Agents online: 4/8 | Working: 4 | Waiting: 1 | Idle: 1 | Offline: 2" },
  { ts: "14:35:01", level: "COST", source: "system", msg: "Running total today: $2.14 across 4 active agents" },
  { ts: "14:35:15", level: "TOOL", source: "reddit-specialist", msg: "Calling Content Scheduler → POST /schedule {subreddit: 'r/SaaS', time: '2026-04-15T09:00Z'}" },
  { ts: "14:35:22", level: "DONE", source: "reddit-specialist", msg: 'Completed: "Research r/SaaS trends" → moved to Review' },
  { ts: "14:35:23", level: "REVIEW", source: "reddit-specialist", msg: "Awaiting human approval from Rahul or Dev" },
  { ts: "14:35:30", level: "INFO", source: "orchestrator/q2-gtm", msg: "All current tasks distributed. Monitoring for completions before generating next batch." },
];

// Daily report data
const dailyReport = {
  date: "April 14, 2026",
  summary: "4 agents active across 3 projects. 6 tasks completed, 2 awaiting review, 5 in progress.",
  highlights: [
    { agent: "Reddit Marketing Specialist", action: "Completed 3 posts across r/startups and r/SaaS with 47 combined upvotes" },
    { agent: "Google Ads Manager", action: "Optimized bids on 3 ad groups, projected 12% CTR improvement" },
    { agent: "Content Writer", action: "Drafted Q2 newsletter, awaiting human review" },
    { agent: "Email Marketing Agent", action: "Sequenced 4 new drip campaign emails, A/B test scheduled" },
    { agent: "Data Analyst", action: "Compiled weekly KPI dashboard, revenue up 8% WoW" },
  ],
  costs: { total: "$2.14", model: "$1.87", tools: "$0.27" },
  toolCalls: 34,
  filesCreated: 4,
};

/* ═══════════════════════════════════════════════════════════
   CSS PATTERNS (injected via style tag)
   ═══════════════════════════════════════════════════════════ */
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; background: #FFFFFF; color: #000000; }

  .swiss-grid-pattern {
    background-image:
      linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
    background-size: 24px 24px;
  }

  .swiss-dots {
    background-image: radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px);
    background-size: 16px 16px;
  }

  .swiss-diagonal {
    background-image: repeating-linear-gradient(
      45deg, transparent, transparent 4px, rgba(0,0,0,0.02) 4px, rgba(0,0,0,0.02) 5px
    );
  }

  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  @keyframes slideIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #F2F2F2; }
  ::-webkit-scrollbar-thumb { background: #000; }
`;

/* ═══════════════════════════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════════════════════════ */

function SwissButton({ children, variant = "primary", size = "md", onClick, style: extra = {} }) {
  const [hovered, setHovered] = useState(false);
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    fontFamily: T.font, fontWeight: 700, textTransform: "uppercase",
    letterSpacing: "0.05em", cursor: "pointer", border: `2px solid ${T.fg}`,
    transition: "all 150ms ease-out",
    fontSize: size === "sm" ? 11 : size === "lg" ? 14 : 12,
    padding: size === "sm" ? "6px 14px" : size === "lg" ? "14px 32px" : "10px 22px",
  };
  const variants = {
    primary: {
      background: hovered ? T.accent : T.fg, color: T.white,
      transform: hovered ? "translateY(-1px)" : "none",
    },
    secondary: {
      background: hovered ? T.fg : T.white, color: hovered ? T.white : T.fg,
      transform: hovered ? "translateY(-1px)" : "none",
    },
    accent: {
      background: hovered ? T.fg : T.accent, color: T.white,
      border: `2px solid ${hovered ? T.fg : T.accent}`,
      transform: hovered ? "translateY(-1px)" : "none",
    },
    ghost: {
      background: "transparent", color: hovered ? T.accent : T.fg,
      border: "2px solid transparent",
    },
  };
  return (
    <button
      style={{ ...base, ...variants[variant], ...extra }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function SwissCard({ children, style: s = {}, onClick, hover = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hover && hovered ? T.fg : T.white,
        color: hover && hovered ? T.white : T.fg,
        border: `2px solid ${T.fg}`,
        transition: "all 200ms ease-out",
        transform: hover && hovered ? "translateY(-1px)" : "none",
        cursor: onClick ? "pointer" : "default",
        position: "relative",
        ...s,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ number, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 13, color: T.accent, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {number}.
      </span>
      <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 2, background: T.fg }} />
    </div>
  );
}

function StatusDot({ status, size = 8 }) {
  const color = { working: "#00CC66", waiting: "#FFAA00", idle: "#CCCCCC", offline: "#999999" }[status];
  return (
    <div style={{
      width: size, height: size, background: color, borderRadius: "50%",
      border: `1.5px solid ${T.fg}`,
      boxShadow: status === "working" ? `0 0 0 3px ${color}30` : "none",
    }} />
  );
}

function Badge({ children, variant = "default", style: s = {} }) {
  const styles = {
    default: { background: T.muted, color: T.fg },
    accent: { background: T.accent, color: T.white },
    dark: { background: T.fg, color: T.white },
    outline: { background: "transparent", color: T.fg, border: `1.5px solid ${T.fg}` },
  };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 10px", fontFamily: T.font, fontSize: 10,
      fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em",
      ...styles[variant], ...s,
    }}>
      {children}
    </span>
  );
}

function StatBlock({ number, label, accent = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1, padding: 24, border: `2px solid ${T.fg}`,
        background: hovered ? (accent ? T.accent : T.fg) : T.white,
        color: hovered ? T.white : T.fg,
        transition: "all 150ms ease-out",
        cursor: "default",
      }}
    >
      <div style={{
        fontFamily: T.font, fontWeight: 900, fontSize: 42,
        lineHeight: 1, marginBottom: 8,
        transform: hovered ? "scale(1.05)" : "none",
        transition: "transform 150ms ease-out",
      }}>
        {number}
      </div>
      <div style={{
        fontFamily: T.font, fontWeight: 700, fontSize: 10,
        textTransform: "uppercase", letterSpacing: "0.1em",
        opacity: 0.7,
      }}>
        {label}
      </div>
    </div>
  );
}

/* Agent Status Ring — black/white/red version */
function AgentStatusRing({ agentIds, size = 72, strokeWidth = 8 }) {
  const assigned = agentIds.map(id => agents.find(a => a.id === id)).filter(Boolean);
  const working = assigned.filter(a => a.status === "working").length;
  const waiting = assigned.filter(a => a.status === "waiting").length;
  const idle = assigned.filter(a => a.status === "idle").length;
  const offline = assigned.filter(a => a.status === "offline").length;
  const total = assigned.length;
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const segments = [
    { count: working, color: "#00CC66", label: "Working" },
    { count: waiting, color: "#FFAA00", label: "Waiting" },
    { count: idle, color: "#CCCCCC", label: "Idle" },
    { count: offline, color: "#999999", label: "Offline" },
  ];
  let offset = 0;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {total === 0 ? (
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.lightGray} strokeWidth={strokeWidth} />
        ) : (
          segments.map((seg, i) => {
            if (seg.count === 0) return null;
            const len = (seg.count / total) * circ;
            const gap = total > 1 ? 2 : 0;
            const el = (
              <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
                stroke={seg.color} strokeWidth={strokeWidth}
                strokeDasharray={`${Math.max(0, len - gap)} ${circ - len + gap}`}
                strokeDashoffset={-offset} />
            );
            offset += len;
            return el;
          })
        )}
        <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
          style={{ transform: "rotate(90deg)", transformOrigin: "center", fontFamily: T.font, fontWeight: 900, fontSize: 18, fill: T.fg }}>
          {total}
        </text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {segments.filter(s => s.count > 0).map(s => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, background: s.color }} />
            <span style={{ fontFamily: T.font, fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {s.count} {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Agent Node */
function AgentNode({ agent, compact = false }) {
  const [hovered, setHovered] = useState(false);
  const sz = compact ? 36 : 48;
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}>
      <div style={{
        width: sz, height: sz, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: compact ? 18 : 22, border: `2px solid ${T.fg}`, position: "relative",
        background: hovered ? T.fg : T.white,
        transition: "all 150ms ease-out",
      }}>
        <span style={{ filter: hovered ? "brightness(10)" : "none" }}>{agent.icon}</span>
        <StatusDot status={agent.status} size={8}
          style={{ position: "absolute", bottom: -3, right: -3 }} />
        <div style={{ position: "absolute", bottom: -3, right: -3, width: 10, height: 10, background: { working: "#00CC66", waiting: "#FFAA00", idle: "#CCCCCC", offline: "#999999" }[agent.status], border: `1.5px solid ${T.white}` }} />
      </div>
      <span style={{
        fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase",
        letterSpacing: "0.04em", textAlign: "center", maxWidth: compact ? 50 : 70,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>
        {agent.title.split(" ")[0]}
      </span>
      {hovered && (
        <div style={{
          position: "absolute", bottom: "100%", left: "50%", transform: "translateX(-50%)",
          marginBottom: 8, background: T.fg, color: T.white, padding: "10px 14px",
          fontSize: 11, fontFamily: T.font, whiteSpace: "nowrap", zIndex: 100,
          border: `2px solid ${T.fg}`, animation: "slideIn 150ms ease-out",
        }}>
          <div style={{ fontWeight: 900, textTransform: "uppercase", fontSize: 10, letterSpacing: "0.05em" }}>{agent.title}</div>
          <div style={{ color: { working: "#00CC66", waiting: "#FFAA00", idle: "#CCCCCC", offline: "#999999" }[agent.status], fontWeight: 700, marginTop: 3, fontSize: 10, textTransform: "uppercase" }}>{agent.status}</div>
          {agent.currentTask && <div style={{ color: "#999", marginTop: 3, fontSize: 10 }}>{agent.currentTask}</div>}
        </div>
      )}
    </div>
  );
}

function HumanNode({ member, compact = false }) {
  const sz = compact ? 32 : 40;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{
        width: sz, height: sz, borderRadius: "50%", background: T.fg, color: T.white,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: T.font, fontWeight: 900, fontSize: compact ? 12 : 14,
        border: `2px solid ${T.fg}`,
      }}>
        {member.avatar}
      </div>
      <span style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {member.name}
      </span>
    </div>
  );
}

/* File icon helper */
function FileIcon({ type, size = 16 }) {
  const icons = { pdf: "📄", md: "📝", html: "🌐", csv: "📊", json: "🔧", env: "🔒" };
  return <span style={{ fontSize: size }}>{icons[type] || "📎"}</span>;
}

/* ═══════════════════════════════════════════════════════════
   SIDEBAR
   ═══════════════════════════════════════════════════════════ */
function Sidebar({ page, setPage, setSelectedProject }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showGettingStarted, setShowGettingStarted] = useState(true);
  const [openCategory, setOpenCategory] = useState("Growth");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "employees", label: "Employees", icon: Users },
    { id: "files", label: "Drive", icon: FolderOpen },
    { id: "logs", label: "System Logs", icon: Terminal },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const gettingStarted = [
    { label: "Incorporate Company", done: true },
    { label: "Connect domain", done: true },
    { label: "Setup email inboxes", done: false },
    { label: "Setup Stripe billing", done: false },
    { label: "Deploy first website", done: false },
    { label: "Setup Google Search Console", done: false },
    { label: "Add custom dashboard", done: false },
  ];
  const doneCount = gettingStarted.filter(g => g.done).length;

  const categories = [...new Set(agents.map(a => a.category))];

  return (
    <div style={{
      width: 220, height: "100vh", background: T.fg, color: T.white,
      display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0,
      zIndex: 50, borderRight: `4px solid ${T.fg}`,
      overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 20px 16px", borderBottom: `2px solid rgba(255,255,255,0.1)`, flexShrink: 0 }}>
        <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1 }}>RILO</div>
        <div style={{ fontFamily: T.font, fontWeight: 500, fontSize: 8, textTransform: "uppercase", letterSpacing: "0.15em", opacity: 0.5, marginTop: 3 }}>AI Workforce</div>
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Nav */}
        <div style={{ padding: "10px 0" }}>
          {navItems.map(item => {
            const active = page === item.id;
            const hovered = hoveredItem === item.id;
            const Icon = item.icon;
            return (
              <div key={item.id}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => { setPage(item.id); setSelectedProject(null); }}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 20px", cursor: "pointer",
                  background: active ? T.accent : hovered ? "rgba(255,255,255,0.05)" : "transparent",
                  color: T.white,
                  fontFamily: T.font, fontWeight: 700, fontSize: 11,
                  textTransform: "uppercase", letterSpacing: "0.06em",
                  borderLeft: active ? `3px solid ${T.white}` : "3px solid transparent",
                }}>
                <Icon size={14} strokeWidth={2.5} />
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Team by category */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "10px 0" }}>
          <div style={{ padding: "6px 20px", fontFamily: T.font, fontWeight: 900, fontSize: 9, opacity: 0.4, textTransform: "uppercase", letterSpacing: "0.12em" }}>Team</div>
          {categories.map(cat => {
            const catAgents = agents.filter(a => a.category === cat);
            const isOpen = openCategory === cat;
            return (
              <div key={cat}>
                <div onClick={() => setOpenCategory(isOpen ? null : cat)} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "6px 20px", cursor: "pointer", fontFamily: T.font,
                  fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em",
                  opacity: 0.9,
                }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {isOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                    {cat}
                  </span>
                  <span style={{ fontSize: 9, opacity: 0.5 }}>{catAgents.length}</span>
                </div>
                {isOpen && catAgents.map(a => (
                  <div key={a.id} onClick={() => { setPage("employees"); /* could also navigate directly to agent */ }} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "4px 20px 4px 40px", cursor: "pointer",
                    fontFamily: T.font, fontSize: 10, opacity: 0.7,
                  }}>
                    <span style={{ fontSize: 11 }}>{a.icon}</span>
                    <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.title}</span>
                    <StatusDot status={a.status} size={5} />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Getting Started */}
        {showGettingStarted && (
          <div style={{ margin: "12px 14px", padding: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em" }}>Getting Started</span>
              <span style={{ fontFamily: T.font, fontSize: 9, opacity: 0.6 }}>{doneCount}/{gettingStarted.length}</span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.1)", marginBottom: 10 }}>
              <div style={{ height: "100%", width: `${(doneCount/gettingStarted.length)*100}%`, background: T.accent }} />
            </div>
            {gettingStarted.slice(0, 4).map((g, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 0", fontFamily: T.font, fontSize: 10, opacity: g.done ? 0.5 : 0.9 }}>
                {g.done ? <CheckCircle2 size={10} color={T.accent} /> : <Circle size={10} />}
                <span style={{ textDecoration: g.done ? "line-through" : "none" }}>{g.label}</span>
              </div>
            ))}
            <div style={{ fontFamily: T.font, fontSize: 9, opacity: 0.5, textAlign: "center", marginTop: 6, cursor: "pointer" }}>See all →</div>
          </div>
        )}
      </div>

      {/* Credits + User */}
      <div style={{ padding: "12px 16px", borderTop: `2px solid rgba(255,255,255,0.1)`, flexShrink: 0 }}>
        <div style={{ fontFamily: T.font, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.5, marginBottom: 4 }}>Trial · 12 days left</div>
        <div style={{ height: 3, background: "rgba(255,255,255,0.1)", marginBottom: 10 }}>
          <div style={{ height: "100%", width: "58%", background: T.accent }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.font, fontWeight: 900, fontSize: 11 }}>R</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: T.font, fontWeight: 700, fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Rahul</div>
            <div style={{ fontFamily: T.font, fontSize: 9, opacity: 0.5 }}>$284 credits</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TOP BAR
   ═══════════════════════════════════════════════════════════ */
function TopBar({ title }) {
  return (
    <div style={{
      height: 56, borderBottom: `2px solid ${T.fg}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 32px", background: T.white,
    }}>
      <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {title}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "6px 14px", border: `2px solid ${T.fg}`,
          fontFamily: T.font, fontSize: 12, color: T.gray,
        }}>
          <Search size={14} /> <span>Search...</span>
        </div>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Bell size={18} strokeWidth={2.5} />
          <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: T.accent, borderRadius: "50%" }} />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARD PAGE
   ═══════════════════════════════════════════════════════════ */
function DashboardPage({ setPage, setSelectedProject }) {
  return (
    <div style={{ padding: 32 }}>
      {/* Hero stats */}
      <SectionLabel number="01" label="Overview" />
      <div style={{ display: "flex", gap: 0 }}>
        <StatBlock number="4" label="Agents Working" accent />
        <StatBlock number="3" label="Active Projects" />
        <StatBlock number="5" label="Tasks In Progress" />
        <StatBlock number="$2.14" label="Cost Today" />
        <StatBlock number="34" label="Tool Calls" />
      </div>

      {/* Daily Report */}
      <div style={{ marginTop: 48 }}>
        <SectionLabel number="02" label="Daily Report" />
        <SwissCard style={{ padding: 0 }}>
          <div style={{ padding: "20px 28px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 18, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
                {dailyReport.date}
              </div>
              <div style={{ fontFamily: T.font, fontSize: 13, marginTop: 4, color: T.gray }}>
                {dailyReport.summary}
              </div>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20, color: T.accent }}>{dailyReport.costs.total}</div>
                <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Total Cost</div>
              </div>
              <div style={{ width: 2, background: T.fg }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{dailyReport.toolCalls}</div>
                <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Tool Calls</div>
              </div>
              <div style={{ width: 2, background: T.fg }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{dailyReport.filesCreated}</div>
                <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Files Created</div>
              </div>
            </div>
          </div>
          <div style={{ padding: 0 }}>
            {dailyReport.highlights.map((h, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 16,
                padding: "14px 28px",
                borderBottom: i < dailyReport.highlights.length - 1 ? `1px solid ${T.lightGray}` : "none",
              }}>
                <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, color: T.accent, minWidth: 20 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {h.agent}
                  </div>
                  <div style={{ fontFamily: T.font, fontSize: 13, color: T.gray, marginTop: 2 }}>
                    {h.action}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SwissCard>
      </div>

      {/* Workforce Status */}
      <div style={{ marginTop: 48 }}>
        <SectionLabel number="03" label="Workforce Status" />
        <div style={{ display: "flex", gap: 0, flexWrap: "wrap" }}>
          {agents.map(agent => (
            <SwissCard key={agent.id} hover style={{
              flex: "1 1 calc(25% - 0px)", minWidth: 200, padding: 20,
              borderRight: "none",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, border: `2px solid currentColor`,
                }}>
                  {agent.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em", lineHeight: 1.3 }}>
                    {agent.title}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                    <StatusDot status={agent.status} />
                    <span style={{ fontFamily: T.font, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {agent.status}
                    </span>
                  </div>
                  {agent.currentTask && (
                    <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray, marginTop: 4, lineHeight: 1.3 }}>
                      {agent.currentTask}
                    </div>
                  )}
                </div>
              </div>
            </SwissCard>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
          <SwissButton variant="accent" onClick={() => setPage("logs")}>
            <Terminal size={14} /> View System Logs <ArrowUpRight size={12} />
          </SwissButton>
        </div>
      </div>

      {/* Projects Quick View */}
      <div style={{ marginTop: 48 }}>
        <SectionLabel number="04" label="Active Projects" />
        <div style={{ display: "flex", gap: 0 }}>
          {projects.filter(p => p.status === "Active").map(project => (
            <SwissCard key={project.id} hover onClick={() => { setSelectedProject(project.id); setPage("projects"); }}
              style={{ flex: 1, padding: 0, borderRight: "none" }}>
              <div style={{ padding: "20px 24px", borderBottom: `2px solid ${T.fg}` }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 24, lineHeight: 1 }}>{project.icon}</div>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.02em", marginTop: 8 }}>
                  {project.name}
                </div>
              </div>
              <div style={{ padding: "16px 24px" }}>
                <AgentStatusRing agentIds={project.agentIds} size={56} strokeWidth={6} />
                <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
                  <div>
                    <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{project.tasksActive}</div>
                    <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Active</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20, color: T.accent }}>{project.tasksReview}</div>
                    <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Review</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{project.tasksDone}</div>
                    <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Done</div>
                  </div>
                </div>
              </div>
            </SwissCard>
          ))}
        </div>
      </div>

      {/* Review Queue */}
      <div style={{ marginTop: 48 }}>
        <SectionLabel number="05" label="Pending Reviews" />
        <div style={{ display: "flex", gap: 0 }}>
          {reviewItems.map((item, i) => (
            <SwissCard key={item.id} style={{ flex: 1, padding: 0, borderRight: i < reviewItems.length - 1 ? "none" : undefined }}>
              <div style={{ padding: "16px 20px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{item.agentIcon}</span>
                  <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em" }}>{item.agent}</span>
                </div>
                <Badge variant="accent">{item.waiting}</Badge>
              </div>
              <div style={{ padding: "16px 20px" }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 13, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray, lineHeight: 1.5 }}>{item.preview}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <SwissButton size="sm" variant="primary"><ThumbsUp size={12} /> Approve</SwissButton>
                  <SwissButton size="sm" variant="secondary"><ThumbsDown size={12} /> Reject</SwissButton>
                </div>
              </div>
            </SwissCard>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS PAGE
   ═══════════════════════════════════════════════════════════ */
function ProjectsPage({ setSelectedProject }) {
  return (
    <div style={{ padding: 32 }}>
      <SectionLabel number="01" label="All Projects" />
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {projects.map((project, i) => (
          <SwissCard key={project.id} hover onClick={() => setSelectedProject(project.id)}
            style={{ padding: 0, borderBottom: i < projects.length - 1 ? "none" : undefined }}>
            <div style={{ display: "flex", alignItems: "stretch" }}>
              {/* Left: Icon + Name */}
              <div style={{
                width: 280, padding: "24px 28px", borderRight: `2px solid ${T.fg}`,
                display: "flex", alignItems: "center", gap: 16,
              }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 32 }}>{project.icon}</div>
                <div>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 16, textTransform: "uppercase", letterSpacing: "0.02em" }}>
                    {project.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                    <Badge variant={project.status === "Active" ? "accent" : "default"}>{project.status}</Badge>
                  </div>
                </div>
              </div>
              {/* Center: Team */}
              <div style={{ flex: 1, padding: "20px 28px", display: "flex", alignItems: "center", gap: 20 }}>
                <AgentStatusRing agentIds={project.agentIds} size={52} strokeWidth={6} />
                <div style={{ display: "flex", gap: 8 }}>
                  {project.agentIds.map(id => {
                    const a = agents.find(x => x.id === id);
                    return a ? <AgentNode key={a.id} agent={a} compact /> : null;
                  })}
                </div>
                <div style={{ width: 2, height: 40, background: T.lightGray, margin: "0 8px" }} />
                <div style={{ display: "flex", gap: 6 }}>
                  {project.humanIds.map(id => {
                    const h = humanMembers.find(x => x.id === id);
                    return h ? <HumanNode key={h.id} member={h} compact /> : null;
                  })}
                </div>
              </div>
              {/* Right: Task counts */}
              <div style={{
                display: "flex", alignItems: "center", gap: 20, padding: "20px 28px",
                borderLeft: `2px solid ${T.fg}`,
              }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{project.tasksActive}</div>
                  <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Active</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20, color: T.accent }}>{project.tasksReview}</div>
                  <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Review</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{project.tasksDone}</div>
                  <div style={{ fontFamily: T.font, fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.gray }}>Done</div>
                </div>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </SwissCard>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECT WORKSPACE (Detail View)
   ═══════════════════════════════════════════════════════════ */
function ProjectWorkspace({ projectId, onBack }) {
  const project = projects.find(p => p.id === projectId);
  const [tab, setTab] = useState("board");
  if (!project) return null;

  const tabs = [
    { id: "board", label: "Board" },
    { id: "channel", label: "Channel" },
    { id: "dashboard", label: "Dashboard" },
    { id: "files", label: "Files" },
    { id: "team", label: "Team" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header */}
      <div style={{ padding: "20px 32px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", gap: 16 }}>
        <SwissButton variant="ghost" onClick={onBack} size="sm"><ChevronLeft size={16} /> Back</SwissButton>
        <div style={{ width: 2, height: 24, background: T.fg }} />
        <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 24 }}>{project.icon}</span>
        <div>
          <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 18, textTransform: "uppercase", letterSpacing: "0.02em" }}>{project.name}</div>
          <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray }}>{project.description}</div>
        </div>
        <Badge variant={project.status === "Active" ? "accent" : "default"} style={{ marginLeft: 12 }}>{project.status}</Badge>
      </div>

      {/* Team strip */}
      <div style={{ padding: "12px 32px", borderBottom: `2px solid ${T.lightGray}`, display: "flex", alignItems: "center", gap: 16, background: T.muted }} className="swiss-dots">
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {project.agentIds.map(id => {
            const a = agents.find(x => x.id === id);
            return a ? <AgentNode key={a.id} agent={a} compact /> : null;
          })}
        </div>
        <div style={{ width: 2, height: 32, background: T.lightGray }} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {project.humanIds.map(id => {
            const h = humanMembers.find(x => x.id === id);
            return h ? <HumanNode key={h.id} member={h} compact /> : null;
          })}
        </div>
        <div style={{ marginLeft: "auto" }}>
          <AgentStatusRing agentIds={project.agentIds} size={44} strokeWidth={5} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: `2px solid ${T.fg}` }}>
        {tabs.map(t => (
          <div key={t.id} onClick={() => setTab(t.id)}
            style={{
              padding: "12px 24px", cursor: "pointer",
              fontFamily: T.font, fontWeight: 900, fontSize: 11,
              textTransform: "uppercase", letterSpacing: "0.08em",
              background: tab === t.id ? T.fg : T.white,
              color: tab === t.id ? T.white : T.fg,
              borderRight: `2px solid ${T.fg}`,
              transition: "all 150ms ease-out",
            }}>
            {t.label}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto", padding: 32 }}>
        {tab === "board" && <KanbanBoard />}
        {tab === "channel" && <ChannelView />}
        {tab === "dashboard" && <ProjectDashboard project={project} />}
        {tab === "files" && <ProjectFiles project={project} />}
        {tab === "team" && <ProjectTeam project={project} />}
      </div>
    </div>
  );
}

/* Project Dashboard */
function ProjectDashboard({ project }) {
  return (
    <div>
      <SectionLabel number="01" label="Project Metrics" />
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        <StatBlock number={project.tasksActive} label="Active Tasks" accent />
        <StatBlock number={project.tasksReview} label="Awaiting Review" />
        <StatBlock number={project.tasksDone} label="Completed" />
        <StatBlock number={project.agentIds.length} label="Agents Assigned" />
      </div>

      <SectionLabel number="02" label="Agent Activity" />
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {project.agentIds.map(id => {
          const agent = agents.find(a => a.id === id);
          if (!agent) return null;
          return (
            <SwissCard key={agent.id} style={{ padding: 0, borderBottom: "none" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{ width: 60, padding: 16, display: "flex", alignItems: "center", justifyContent: "center", borderRight: `2px solid ${T.fg}`, fontSize: 24 }}>
                  {agent.icon}
                </div>
                <div style={{ flex: 1, padding: "14px 20px" }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {agent.title}
                  </div>
                  <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray, marginTop: 2 }}>
                    {agent.currentTask || "No active task"}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderLeft: `2px solid ${T.fg}` }}>
                  <StatusDot status={agent.status} size={10} />
                  <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase" }}>{agent.status}</span>
                </div>
                <div style={{ padding: "14px 20px", borderLeft: `2px solid ${T.fg}`, display: "flex", gap: 6 }}>
                  {agent.tools.filter(t => t.connected).slice(0, 3).map((tool, i) => (
                    <span key={i} style={{ fontSize: 14 }} title={tool.name}>{tool.icon}</span>
                  ))}
                </div>
              </div>
            </SwissCard>
          );
        })}
      </div>

      <div style={{ marginTop: 32 }}>
        <SectionLabel number="03" label="Description" />
        <SwissCard style={{ padding: 24 }}>
          <div style={{ fontFamily: T.font, fontSize: 14, lineHeight: 1.6 }}>{project.description}</div>
        </SwissCard>
      </div>
    </div>
  );
}

/* Project Files */
function ProjectFiles({ project }) {
  return (
    <div>
      <SectionLabel number="01" label={`Files (${project.files.length})`} />
      <SwissCard style={{ padding: 0 }}>
        <div style={{ display: "flex", padding: "10px 20px", borderBottom: `2px solid ${T.fg}`, background: T.muted }}>
          <div style={{ flex: 2, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Name</div>
          <div style={{ flex: 1, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Created By</div>
          <div style={{ width: 80, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Size</div>
          <div style={{ width: 80, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Date</div>
        </div>
        {project.files.map((file, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", padding: "12px 20px",
            borderBottom: i < project.files.length - 1 ? `1px solid ${T.lightGray}` : "none",
            cursor: "pointer",
          }}>
            <div style={{ flex: 2, display: "flex", alignItems: "center", gap: 10 }}>
              <FileIcon type={file.type} />
              <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13 }}>{file.name}</span>
            </div>
            <div style={{ flex: 1, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.agent}</div>
            <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.size}</div>
            <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.date}</div>
          </div>
        ))}
      </SwissCard>
    </div>
  );
}

/* Project Team */
function ProjectTeam({ project }) {
  const assignedAgents = project.agentIds.map(id => agents.find(a => a.id === id)).filter(Boolean);
  const assignedHumans = project.humanIds.map(id => humanMembers.find(m => m.id === id)).filter(Boolean);
  return (
    <div>
      <SectionLabel number="01" label={`AI Employees (${assignedAgents.length})`} />
      <div style={{ display: "flex", gap: 0, flexWrap: "wrap" }}>
        {assignedAgents.map(agent => (
          <SwissCard key={agent.id} style={{ flex: "1 1 calc(50% - 0px)", minWidth: 300, padding: 0 }}>
            <div style={{ display: "flex" }}>
              <div style={{ width: 70, display: "flex", alignItems: "center", justifyContent: "center", borderRight: `2px solid ${T.fg}`, fontSize: 28 }}>
                {agent.icon}
              </div>
              <div style={{ flex: 1, padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 13, textTransform: "uppercase" }}>{agent.title}</span>
                  <StatusDot status={agent.status} size={8} />
                </div>
                <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray, marginBottom: 10 }}>{agent.model} — {agent.provider}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                  {agent.tools.map((tool, i) => (
                    <Badge key={i} variant={tool.connected ? "dark" : "default"}>{tool.icon} {tool.name}</Badge>
                  ))}
                </div>
                {agent.comms.email && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: T.font, fontSize: 11, color: T.gray }}>
                    <Mail size={12} /> {agent.comms.email}
                  </div>
                )}
              </div>
            </div>
          </SwissCard>
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <SectionLabel number="02" label={`Human Reviewers (${assignedHumans.length})`} />
        <div style={{ display: "flex", gap: 0 }}>
          {assignedHumans.map(h => (
            <SwissCard key={h.id} style={{ flex: 1, padding: 24, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%", background: T.fg, color: T.white,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: T.font, fontWeight: 900, fontSize: 18,
              }}>{h.avatar}</div>
              <div>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 14, textTransform: "uppercase" }}>{h.name}</div>
                <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray }}>{h.role}</div>
              </div>
            </SwissCard>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Kanban Board */
function KanbanBoard() {
  const columns = [
    { key: "backlog", title: "Backlog", color: T.gray },
    { key: "inProgress", title: "In Progress", color: T.fg },
    { key: "review", title: "Review", color: T.accent },
    { key: "done", title: "Done", color: "#00CC66" },
  ];
  const [board, setBoard] = useState(() => JSON.parse(JSON.stringify(kanbanTasks)));
  const [dragged, setDragged] = useState(null); // { taskId, fromCol }
  const [dragOverCol, setDragOverCol] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleDragStart = (task, fromCol) => setDragged({ taskId: task.id, fromCol });
  const handleDragOver = (e, colKey) => { e.preventDefault(); setDragOverCol(colKey); };
  const handleDrop = (toCol) => {
    if (!dragged || dragged.fromCol === toCol) { setDragged(null); setDragOverCol(null); return; }
    setBoard(prev => {
      const next = { ...prev };
      const task = next[dragged.fromCol].find(t => t.id === dragged.taskId);
      next[dragged.fromCol] = next[dragged.fromCol].filter(t => t.id !== dragged.taskId);
      next[toCol] = [...next[toCol], task];
      return next;
    });
    setDragged(null); setDragOverCol(null);
  };

  return (
    <>
      <div style={{ display: "flex", gap: 16 }}>
        {columns.map(col => (
          <div key={col.key}
            onDragOver={(e) => handleDragOver(e, col.key)}
            onDrop={() => handleDrop(col.key)}
            onDragLeave={() => setDragOverCol(null)}
            style={{
              flex: 1, minWidth: 200, padding: 12,
              border: `2px solid ${dragOverCol === col.key ? T.accent : T.lightGray}`,
              background: dragOverCol === col.key ? "rgba(255,48,0,0.04)" : T.white,
              transition: "all 120ms",
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, background: col.color }} />
              <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em" }}>{col.title}</span>
              <Badge variant="default">{board[col.key].length}</Badge>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, minHeight: 40 }}>
              {board[col.key].map(task => (
                <div key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(task, col.key)}
                  onClick={() => setSelectedTask({ ...task, col: col.key })}
                  style={{
                    padding: 12, border: `2px solid ${T.fg}`, background: T.white,
                    cursor: "grab", position: "relative",
                    opacity: dragged?.taskId === task.id ? 0.4 : 1,
                  }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, marginBottom: 8, lineHeight: 1.3, textTransform: "uppercase", letterSpacing: "0.02em" }}>{task.title}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 14 }}>{task.agentIcon}</span>
                      <span style={{ fontFamily: T.font, fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>{task.agent.split(" ")[0]}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      {task.elapsed && <Badge variant="outline"><Clock size={9} /> {task.elapsed}</Badge>}
                      {task.waiting && <Badge variant="accent"><Bell size={9} /> {task.waiting}</Badge>}
                      {task.comments > 0 && <span style={{ fontFamily: T.font, fontSize: 10, color: T.gray, display: "flex", alignItems: "center", gap: 3 }}><MessageSquare size={10} />{task.comments}</span>}
                    </div>
                  </div>
                  {task.priority === "high" && <div style={{ position: "absolute", top: 0, right: 12, width: 3, height: 16, background: T.accent }} />}
                  <div style={{ position: "absolute", top: 6, right: 6, opacity: 0.3 }}><Grip size={10} /></div>
                </div>
              ))}
              {board[col.key].length === 0 && (
                <div style={{ padding: 20, textAlign: "center", fontFamily: T.font, fontSize: 10, color: T.gray, textTransform: "uppercase", letterSpacing: "0.08em", border: `1px dashed ${T.lightGray}` }}>Drop here</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedTask && (
        <div onClick={() => setSelectedTask(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: 640, maxWidth: "90vw", background: T.white, border: `3px solid ${T.fg}` }}>
            <div style={{ padding: "16px 24px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: T.gray }}>Task #{selectedTask.id}</div>
              <X size={18} style={{ cursor: "pointer" }} onClick={() => setSelectedTask(null)} />
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 18, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: 16 }}>{selectedTask.title}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                <KV label="Assignee" value={`${selectedTask.agentIcon} ${selectedTask.agent}`} />
                <KV label="Status" value={selectedTask.col} />
                <KV label="Priority" value={selectedTask.priority || "normal"} />
                <KV label="Elapsed" value={selectedTask.elapsed || "—"} />
              </div>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: T.gray, marginBottom: 8 }}>Description</div>
              <div style={{ fontFamily: T.font, fontSize: 13, lineHeight: 1.6, padding: 12, background: T.muted, borderLeft: `3px solid ${T.fg}` }}>
                Agent is working through this task autonomously. Drag this card between columns to change status, or use the buttons below.
              </div>
              <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
                {columns.filter(c => c.key !== selectedTask.col).map(c => (
                  <SwissButton key={c.key} variant="outline" size="sm"
                    onClick={() => {
                      setBoard(prev => {
                        const next = { ...prev };
                        const task = next[selectedTask.col].find(t => t.id === selectedTask.id);
                        next[selectedTask.col] = next[selectedTask.col].filter(t => t.id !== selectedTask.id);
                        next[c.key] = [...next[c.key], task];
                        return next;
                      });
                      setSelectedTask(null);
                    }}>Move to {c.title}</SwissButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* Channel View */
function ChannelView() {
  const typeMap = {
    completion: { label: "DONE" },
    started: { label: "START" },
    task_created: { label: "CREATE" },
    review: { label: "REVIEW" },
  };
  return (
    <div>
      {channelMessages.map((msg, i) => {
        const t = typeMap[msg.type];
        return (
          <div key={msg.id} style={{
            display: "flex", gap: 16, padding: "18px 0",
            borderBottom: i < channelMessages.length - 1 ? `1px solid ${T.lightGray}` : "none",
          }}>
            <div style={{
              width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px solid ${T.fg}`, fontSize: 18, flexShrink: 0,
            }}>{msg.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase" }}>{msg.agent}</span>
                <Badge variant={msg.type === "review" ? "accent" : "dark"}>{t.label}</Badge>
                <span style={{ fontFamily: T.font, fontSize: 11, color: T.gray, marginLeft: "auto" }}>{msg.time}</span>
              </div>
              <p style={{ fontFamily: T.font, fontSize: 13, margin: 0, lineHeight: 1.5, color: T.gray }}>{msg.text}</p>
            </div>
          </div>
        );
      })}
      {/* Input */}
      <div style={{ marginTop: 20, display: "flex", gap: 0 }}>
        <input style={{
          flex: 1, padding: "12px 16px", border: `2px solid ${T.fg}`,
          fontFamily: T.font, fontSize: 13, outline: "none",
        }} placeholder="Message the team..." />
        <SwissButton variant="primary" style={{ borderLeft: "none" }}><Send size={14} /></SwissButton>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   EMPLOYEES PAGE — CARD GRID
   ═══════════════════════════════════════════════════════════ */
function EmployeesPage({ onNewAgent, onSelectAgent }) {
  const [filter, setFilter] = useState("all");
  const categories = ["all", ...new Set(agents.map(a => a.category))];
  const filtered = filter === "all" ? agents : agents.filter(a => a.category === filter);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <SectionLabel number="01" label="AI Employees" />
        <SwissButton variant="accent" onClick={onNewAgent}><Plus size={14} /> Hire New Agent</SwissButton>
      </div>

      {/* Filter */}
      <div style={{ display: "flex", gap: 0, marginBottom: 24, flexWrap: "wrap" }}>
        {categories.map((cat, idx) => (
          <div key={cat} onClick={() => setFilter(cat)}
            style={{
              padding: "8px 16px", cursor: "pointer",
              fontFamily: T.font, fontWeight: 900, fontSize: 10,
              textTransform: "uppercase", letterSpacing: "0.06em",
              background: filter === cat ? T.fg : T.white,
              color: filter === cat ? T.white : T.fg,
              border: `2px solid ${T.fg}`, borderRight: idx === categories.length - 1 ? `2px solid ${T.fg}` : "none",
            }}>
            {cat} {cat !== "all" && `(${agents.filter(a => a.category === cat).length})`}
          </div>
        ))}
      </div>

      {/* Grid of Agent Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 0,
        border: `2px solid ${T.fg}`,
      }}>
        {filtered.map((agent, i) => {
          const col = Math.floor(i % 4);
          return (
            <div key={agent.id} onClick={() => onSelectAgent(agent.id)}
              style={{
                padding: 16, cursor: "pointer",
                borderRight: `1px solid ${T.lightGray}`,
                borderBottom: `1px solid ${T.lightGray}`,
                background: T.white, position: "relative",
                transition: "all 150ms ease-out",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = T.muted; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.white; }}>
              {/* Top row: icon + status */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{
                  width: 44, height: 44, border: `2px solid ${T.fg}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, background: T.white,
                }}>{agent.icon}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <StatusDot status={agent.status} size={7} />
                  <span style={{ fontFamily: T.font, fontSize: 9, fontWeight: 900, textTransform: "uppercase", color: T.gray, letterSpacing: "0.08em" }}>{agent.status}</span>
                </div>
              </div>
              {/* Title */}
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: 4, lineHeight: 1.2 }}>
                {agent.title}
              </div>
              <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {agent.category} · {agent.model}
              </div>
              {/* Current task */}
              <div style={{
                fontFamily: T.font, fontSize: 11, marginBottom: 12, lineHeight: 1.4,
                minHeight: 30,
                padding: agent.currentTask ? "6px 8px" : 0,
                background: agent.currentTask ? T.muted : "transparent",
                borderLeft: agent.currentTask ? `2px solid ${T.accent}` : "none",
              }}>
                {agent.currentTask || <span style={{ color: T.gray }}>Idle — no active task</span>}
              </div>
              {/* Tools */}
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {agent.tools.slice(0, 4).map((tool, j) => (
                  <div key={j} title={tool.name} style={{
                    width: 22, height: 22, border: `1px solid ${tool.connected ? T.fg : T.lightGray}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, opacity: tool.connected ? 1 : 0.4,
                  }}>{tool.icon}</div>
                ))}
                {agent.tools.length > 4 && (
                  <div style={{ width: 22, height: 22, border: `1px solid ${T.lightGray}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.font, fontSize: 9, color: T.gray }}>+{agent.tools.length - 4}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AGENT DETAIL PAGE — tabbed view with 1:1 chat
   ═══════════════════════════════════════════════════════════ */
function AgentDetailPage({ agentId, onBack }) {
  const agent = agents.find(a => a.id === agentId);
  const [tab, setTab] = useState("chat");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "agent", text: `Hi, I'm your ${agent?.title}. ${agent?.currentTask ? `Currently: ${agent.currentTask}.` : "Ready for work."}`, time: "9:02 AM" },
    { role: "user", text: "What's the status on the latest campaign?", time: "9:04 AM" },
    { role: "agent", text: "Running. 3 variants live, 142 impressions so far. I'll ping you when we hit statistical significance.", time: "9:04 AM" },
  ]);
  if (!agent) return null;

  const tabs = [
    { id: "profile", label: "Profile", icon: UserCircle },
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "compute", label: "Compute", icon: BarChart3 },
    { id: "activity", label: "Activity", icon: Activity },
    { id: "learnings", label: "Learnings", icon: Brain },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")} ${now.getHours() >= 12 ? "PM" : "AM"}`;
    setMessages([...messages, { role: "user", text: chatInput, time }, { role: "agent", text: "Got it — working on that now.", time }]);
    setChatInput("");
  };

  return (
    <div style={{ padding: 0 }}>
      {/* Header */}
      <div style={{ padding: "20px 32px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", gap: 16 }}>
        <div onClick={onBack} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          <ChevronLeft size={14} /> Back
        </div>
        <div style={{ width: 1, height: 20, background: T.lightGray }} />
        <div style={{ width: 48, height: 48, border: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{agent.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 16, textTransform: "uppercase", letterSpacing: "0.02em" }}>{agent.title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
            <StatusDot status={agent.status} size={8} />
            <span style={{ fontFamily: T.font, fontSize: 11, color: T.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>{agent.status} · {agent.model} · {agent.category}</span>
          </div>
        </div>
        <SwissButton variant="outline" size="sm"><Pause size={12} /> Pause</SwissButton>
        <SwissButton variant="primary" size="sm"><Play size={12} /> Run Now</SwissButton>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: `2px solid ${T.fg}`, background: T.white }}>
        {tabs.map(t => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <div key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "14px 20px", cursor: "pointer",
              fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em",
              display: "flex", alignItems: "center", gap: 6,
              borderBottom: active ? `3px solid ${T.accent}` : "3px solid transparent",
              color: active ? T.fg : T.gray, background: active ? T.muted : T.white,
            }}>
              <Icon size={13} /> {t.label}
            </div>
          );
        })}
      </div>

      {/* Tab Content */}
      <div style={{ padding: 32 }}>
        {tab === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <SwissCard style={{ padding: 24 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Identity</div>
              <div style={{ display: "grid", gap: 12 }}>
                <KV label="Name" value={agent.title} />
                <KV label="Legal Entity" value="Rilo Labs Inc." />
                <KV label="Category" value={agent.category} />
                <KV label="Model" value={`${agent.model} (${agent.provider})`} />
                <KV label="Schedule" value={agent.schedule} />
              </div>
            </SwissCard>
            <SwissCard style={{ padding: 24 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Communication</div>
              <div style={{ display: "grid", gap: 12 }}>
                <KV label="Email" value={agent.comms.email || "—"} icon={<Mail size={12} />} />
                <KV label="Phone" value={agent.comms.phone || "—"} icon={<Phone size={12} />} />
                <KV label="Timezone" value="America/Los_Angeles" />
              </div>
            </SwissCard>
            <SwissCard style={{ padding: 24, gridColumn: "1 / -1" }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Skills</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {agent.skills.map((s, i) => <Badge key={i} variant="dark">{s}</Badge>)}
              </div>
            </SwissCard>
          </div>
        )}

        {tab === "chat" && (
          <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 280px)", border: `2px solid ${T.fg}` }}>
            <div style={{ flex: 1, overflow: "auto", padding: 24, background: T.white }} className="swiss-dots">
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 16 }}>
                  <div style={{ maxWidth: "65%" }}>
                    <div style={{
                      padding: "10px 14px",
                      border: `2px solid ${T.fg}`,
                      background: m.role === "user" ? T.fg : T.white,
                      color: m.role === "user" ? T.white : T.fg,
                      fontFamily: T.font, fontSize: 13, lineHeight: 1.5,
                    }}>{m.text}</div>
                    <div style={{ fontFamily: T.font, fontSize: 9, color: T.gray, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em", textAlign: m.role === "user" ? "right" : "left" }}>
                      {m.role === "user" ? "You" : agent.title} · {m.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", borderTop: `2px solid ${T.fg}` }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder={`Message ${agent.title}...`}
                style={{ flex: 1, padding: "14px 16px", border: "none", outline: "none", fontFamily: T.font, fontSize: 13, background: T.white }} />
              <button onClick={sendMessage} style={{
                padding: "0 24px", border: "none", background: T.accent, color: T.white,
                fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6,
              }}><Send size={12} /> Send</button>
            </div>
          </div>
        )}

        {tab === "inbox" && (
          <SwissCard style={{ padding: 0 }}>
            {[
              { from: "sarah@acme.com", subject: "Re: Demo next week", preview: "Sounds good — can we push to Thursday 2pm PT?", time: "14m" },
              { from: "newsletter@substack.com", subject: "Weekly growth digest", preview: "Top posts, benchmarks, and trends for this week...", time: "2h" },
              { from: "no-reply@stripe.com", subject: "Payment received", preview: "You received a payment of $2,400 from Acme Co.", time: "5h" },
              { from: "(415) 555-0118", subject: "SMS — voicemail", preview: "Hey, left a message about the Q2 plan. Call me back.", time: "1d" },
            ].map((m, i) => (
              <div key={i} style={{ padding: "14px 20px", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none", display: "flex", gap: 16, cursor: "pointer" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, marginBottom: 2 }}>{m.subject}</div>
                  <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray, marginBottom: 4 }}>{m.from}</div>
                  <div style={{ fontFamily: T.font, fontSize: 12, color: T.fg }}>{m.preview}</div>
                </div>
                <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>{m.time}</div>
              </div>
            ))}
          </SwissCard>
        )}

        {tab === "compute" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, border: `2px solid ${T.fg}` }}>
            <StatBlock number="$12.47" label="Today" />
            <StatBlock number="$284.19" label="This Month" accent />
            <StatBlock number="2.1M" label="Tokens Today" />
            <StatBlock number="847" label="Tool Calls" />
          </div>
        )}

        {tab === "activity" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `2px solid ${T.fg}` }}>
            {[
              { time: "09:14", action: "Sent email to prospect list (batch of 42)", tool: "Instantly" },
              { time: "09:02", action: "Generated weekly report draft", tool: "Notion" },
              { time: "08:47", action: "Ran A/B test analysis on landing page", tool: "Analytics" },
              { time: "08:30", action: "Checked inbox — 3 new replies", tool: "Gmail" },
              { time: "Yesterday", action: "Completed campaign retrospective", tool: "Notion" },
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", padding: "12px 20px", borderBottom: i < 4 ? `1px solid ${T.lightGray}` : "none", gap: 16, alignItems: "center" }}>
                <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, width: 80, textTransform: "uppercase" }}>{a.time}</div>
                <div style={{ flex: 1, fontFamily: T.font, fontSize: 12 }}>{a.action}</div>
                <Badge variant="outline">{a.tool}</Badge>
              </div>
            ))}
          </div>
        )}

        {tab === "learnings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { date: "Apr 12", note: "Subject lines under 40 chars got 18% higher open rate. Switching default template." },
              { date: "Apr 09", note: "Tue/Thu 10am PT is consistently best for B2B outreach in my list." },
              { date: "Apr 05", note: "Personalized first line (referring to their recent post) triples reply rate vs generic." },
            ].map((l, i) => (
              <SwissCard key={i} style={{ padding: 16, borderLeft: `3px solid ${T.accent}` }}>
                <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{l.date}</div>
                <div style={{ fontFamily: T.font, fontSize: 13, lineHeight: 1.5 }}>{l.note}</div>
              </SwissCard>
            ))}
          </div>
        )}

        {tab === "settings" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <SwissCard style={{ padding: 24 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Model Configuration</div>
              <KV label="Provider" value={agent.provider} />
              <KV label="Model" value={agent.model} />
              <KV label="Temperature" value="0.7" />
              <KV label="Max Tokens" value="4096" />
            </SwissCard>
            <SwissCard style={{ padding: 24 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Tools</div>
              {agent.tools.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: i < agent.tools.length - 1 ? `1px solid ${T.lightGray}` : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: T.font, fontSize: 12 }}>
                    <span>{t.icon}</span> {t.name}
                  </div>
                  <Badge variant={t.connected ? "dark" : "outline"}>{t.connected ? "Connected" : "Off"}</Badge>
                </div>
              ))}
            </SwissCard>
            <SwissCard style={{ padding: 24, gridColumn: "1 / -1" }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Budget & Limits</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                <KV label="Daily Cap" value="$25.00" />
                <KV label="Monthly Cap" value="$500.00" />
                <KV label="Human Approval" value="Outbound email, purchases" />
              </div>
            </SwissCard>
          </div>
        )}
      </div>
    </div>
  );
}

function KV({ label, value, icon }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}>
      <div style={{ width: 120, fontFamily: T.font, fontSize: 10, color: T.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
      <div style={{ flex: 1, fontFamily: T.font, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>{icon}{value}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FILES PAGE (Team-Level)
   ═══════════════════════════════════════════════════════════ */
function FilesPage() {
  const [tab, setTab] = useState("team");
  return (
    <div style={{ padding: 32 }}>
      <SectionLabel number="01" label="File System" />

      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {["team", "by-project", "by-agent"].map(t => (
          <div key={t} onClick={() => setTab(t)}
            style={{
              padding: "10px 24px", cursor: "pointer",
              fontFamily: T.font, fontWeight: 900, fontSize: 11,
              textTransform: "uppercase", letterSpacing: "0.06em",
              background: tab === t ? T.fg : T.white,
              color: tab === t ? T.white : T.fg,
              border: `2px solid ${T.fg}`, borderRight: t !== "by-agent" ? "none" : `2px solid ${T.fg}`,
            }}>
            {t === "team" ? "Team Docs" : t === "by-project" ? "By Project" : "By Agent"}
          </div>
        ))}
      </div>

      {tab === "team" && (
        <SwissCard style={{ padding: 0 }}>
          <div style={{ display: "flex", padding: "10px 20px", borderBottom: `2px solid ${T.fg}`, background: T.muted }} className="swiss-dots">
            <div style={{ flex: 2, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>File</div>
            <div style={{ flex: 1, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Owner</div>
            <div style={{ width: 80, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Size</div>
            <div style={{ width: 80, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Date</div>
            <div style={{ width: 60, fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Access</div>
          </div>
          {teamDocs.map((file, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", padding: "14px 20px",
              borderBottom: i < teamDocs.length - 1 ? `1px solid ${T.lightGray}` : "none",
              cursor: "pointer",
              transition: "background 150ms ease-out",
            }}
            onMouseEnter={e => e.currentTarget.style.background = T.muted}
            onMouseLeave={e => e.currentTarget.style.background = T.white}>
              <div style={{ flex: 2, display: "flex", alignItems: "center", gap: 10 }}>
                <FileIcon type={file.type} />
                <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13 }}>{file.name}</span>
              </div>
              <div style={{ flex: 1, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.owner}</div>
              <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.size}</div>
              <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.date}</div>
              <div style={{ width: 60 }}>
                <Badge variant={file.shared ? "dark" : "accent"}>{file.shared ? "Team" : "Private"}</Badge>
              </div>
            </div>
          ))}
        </SwissCard>
      )}

      {tab === "by-project" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {projects.map(project => (
            <div key={project.id}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 20 }}>{project.icon}</span>
                <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 14, textTransform: "uppercase" }}>{project.name}</span>
                <Badge variant="default">{project.files.length} files</Badge>
              </div>
              <SwissCard style={{ padding: 0 }}>
                {project.files.map((file, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", padding: "12px 20px",
                    borderBottom: i < project.files.length - 1 ? `1px solid ${T.lightGray}` : "none",
                  }}>
                    <div style={{ flex: 2, display: "flex", alignItems: "center", gap: 10 }}>
                      <FileIcon type={file.type} />
                      <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13 }}>{file.name}</span>
                    </div>
                    <div style={{ flex: 1, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.agent}</div>
                    <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.size}</div>
                    <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.date}</div>
                  </div>
                ))}
              </SwissCard>
            </div>
          ))}
        </div>
      )}

      {tab === "by-agent" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {agents.filter(a => projects.some(p => p.agentIds.includes(a.id))).map(agent => {
            const agentFiles = projects
              .filter(p => p.agentIds.includes(agent.id))
              .flatMap(p => p.files.filter(f => f.agent === agent.title).map(f => ({ ...f, project: p.name })));
            if (agentFiles.length === 0) return null;
            return (
              <div key={agent.id}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 22 }}>{agent.icon}</span>
                  <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 14, textTransform: "uppercase" }}>{agent.title}</span>
                  <Badge variant="default">{agentFiles.length} files</Badge>
                </div>
                <SwissCard style={{ padding: 0 }}>
                  {agentFiles.map((file, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", padding: "12px 20px",
                      borderBottom: i < agentFiles.length - 1 ? `1px solid ${T.lightGray}` : "none",
                    }}>
                      <div style={{ flex: 2, display: "flex", alignItems: "center", gap: 10 }}>
                        <FileIcon type={file.type} />
                        <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13 }}>{file.name}</span>
                      </div>
                      <div style={{ flex: 1, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.project}</div>
                      <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.size}</div>
                      <div style={{ width: 80, fontFamily: T.font, fontSize: 12, color: T.gray }}>{file.date}</div>
                    </div>
                  ))}
                </SwissCard>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SYSTEM LOGS PAGE
   ═══════════════════════════════════════════════════════════ */
function LogsPage() {
  const [filter, setFilter] = useState("all");
  const logRef = useRef(null);
  const levels = ["all", "INFO", "ASSIGN", "START", "TOOL", "COST", "DONE", "REVIEW", "WARN", "GUARD", "SELF-TASK", "HEARTBEAT"];
  const filtered = filter === "all" ? terminalLogs : terminalLogs.filter(l => l.level === filter);

  const levelColor = (level) => {
    const map = {
      INFO: "#00CC66", ASSIGN: "#3B82F6", START: "#FFAA00", TOOL: "#999999",
      COST: T.accent, DONE: "#00CC66", REVIEW: T.accent, WARN: "#FFAA00",
      GUARD: "#FFAA00", "SELF-TASK": "#3B82F6", HEARTBEAT: "#666666",
    };
    return map[level] || "#999999";
  };

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [filter]);

  return (
    <div style={{ padding: 32, height: "calc(100vh - 56px)", display: "flex", flexDirection: "column" }}>
      <SectionLabel number="01" label="System Logs" />

      {/* Terminal */}
      <SwissCard style={{ flex: 1, display: "flex", flexDirection: "column", background: T.fg, color: T.white, overflow: "hidden" }}>
        {/* Terminal header */}
        <div style={{
          padding: "10px 16px", borderBottom: `2px solid rgba(255,255,255,0.1)`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Terminal size={14} />
            <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Rilo System Logs
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "3px 10px", background: "rgba(0,204,102,0.15)",
              fontFamily: T.font, fontSize: 10, fontWeight: 900, color: "#00CC66",
              textTransform: "uppercase", letterSpacing: "0.08em",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00CC66", animation: "pulse 2s ease-in-out infinite" }} />
              LIVE
            </div>
          </div>
        </div>

        {/* Filters */}
        <div style={{
          padding: "8px 16px", borderBottom: `1px solid rgba(255,255,255,0.08)`,
          display: "flex", gap: 4, flexWrap: "wrap",
        }}>
          {levels.map(l => (
            <div key={l} onClick={() => setFilter(l)}
              style={{
                padding: "4px 10px", cursor: "pointer",
                fontFamily: T.font, fontWeight: 700, fontSize: 9,
                textTransform: "uppercase", letterSpacing: "0.06em",
                background: filter === l ? (l === "all" ? "rgba(255,255,255,0.15)" : `${levelColor(l)}25`) : "transparent",
                color: filter === l ? (l === "all" ? T.white : levelColor(l)) : "rgba(255,255,255,0.4)",
                border: `1px solid ${filter === l ? (l === "all" ? "rgba(255,255,255,0.3)" : levelColor(l)) : "transparent"}`,
                transition: "all 150ms ease-out",
              }}>
              {l}
            </div>
          ))}
        </div>

        {/* Log entries */}
        <div ref={logRef} style={{ flex: 1, overflow: "auto", padding: "12px 16px", fontFamily: "'IBM Plex Mono', 'Courier New', monospace", fontSize: 12, lineHeight: 1.8 }}>
          {filtered.map((log, i) => (
            <div key={i} style={{ display: "flex", gap: 0, animation: "slideIn 100ms ease-out" }}>
              <span style={{ color: "rgba(255,255,255,0.3)", minWidth: 80 }}>{log.ts}</span>
              <span style={{ color: levelColor(log.level), minWidth: 90, fontWeight: 700 }}>[{log.level}]</span>
              <span style={{ color: "rgba(255,255,255,0.5)", minWidth: 180 }}>{log.source}</span>
              <span style={{ color: "rgba(255,255,255,0.85)" }}>{log.msg}</span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 0, marginTop: 4 }}>
            <span style={{ color: "rgba(255,255,255,0.3)", minWidth: 80 }}>{">"}</span>
            <span style={{ width: 8, height: 16, background: T.accent, animation: "blink 1s step-end infinite" }} />
          </div>
        </div>
      </SwissCard>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEW AGENT MODAL
   ═══════════════════════════════════════════════════════════ */
function NewAgentModal({ onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200,
    }} onClick={onClose}>
      <SwissCard style={{ width: 560, maxHeight: "80vh", overflow: "auto" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "20px 28px", borderBottom: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 16, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Hire New Agent
          </span>
          <SwissButton variant="ghost" size="sm" onClick={onClose}><X size={16} /></SwissButton>
        </div>
        <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Title
            </label>
            <input style={{ width: "100%", padding: "10px 14px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 13, outline: "none" }}
              placeholder="e.g. LinkedIn Outreach Specialist" />
          </div>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Category
            </label>
            <select style={{ width: "100%", padding: "10px 14px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 13, background: T.white }}>
              <option>Growth</option><option>Engineering</option><option>Sales</option><option>Internal</option>
            </select>
          </div>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Model
            </label>
            <select style={{ width: "100%", padding: "10px 14px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 13, background: T.white }}>
              <option>Claude Sonnet — Anthropic</option><option>GPT-4o — OpenAI</option><option>Claude Haiku — Anthropic</option><option>Gemini Pro — Google</option>
            </select>
          </div>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Tools
            </label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["LinkedIn", "Gmail", "GitHub", "Instantly", "Slack", "Notion", "HubSpot", "Ahrefs"].map(tool => (
                <Badge key={tool} variant="outline" style={{ cursor: "pointer", padding: "6px 12px" }}>{tool}</Badge>
              ))}
            </div>
          </div>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Communication Layer
            </label>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, marginBottom: 4 }}>Email</div>
                <input style={{ width: "100%", padding: "8px 12px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 12, outline: "none" }}
                  placeholder="agent@rilo.ai" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, marginBottom: 4 }}>Phone</div>
                <input style={{ width: "100%", padding: "8px 12px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 12, outline: "none" }}
                  placeholder="+1 (555) ..." />
              </div>
            </div>
          </div>
          <div>
            <label style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>
              Schedule
            </label>
            <select style={{ width: "100%", padding: "10px 14px", border: `2px solid ${T.fg}`, fontFamily: T.font, fontSize: 13, background: T.white }}>
              <option>Always On</option><option>Mon-Fri 9am-6pm</option><option>Manual Only</option>
            </select>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <SwissButton variant="accent" size="lg" style={{ flex: 1 }}>
              <Plus size={14} /> Create Agent
            </SwissButton>
            <SwissButton variant="secondary" size="lg" onClick={onClose}>Cancel</SwissButton>
          </div>
        </div>
      </SwissCard>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   SETTINGS PAGE — comprehensive
   ═══════════════════════════════════════════════════════════ */
function SettingsPage() {
  const [section, setSection] = useState("account");
  const sections = [
    { id: "account", label: "Account", icon: UserCircle },
    { id: "company", label: "Company", icon: Globe },
    { id: "billing", label: "Billing", icon: BarChart3 },
    { id: "api-keys", label: "API Keys", icon: Key },
    { id: "providers", label: "Model Providers", icon: Brain },
    { id: "mcp", label: "MCP Servers", icon: Layers },
    { id: "team", label: "Team Members", icon: Users },
    { id: "integrations", label: "Integrations", icon: Link },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "webhooks", label: "Webhooks", icon: GitBranch },
    { id: "audit", label: "Audit Log", icon: Activity },
  ];

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 56px)" }}>
      {/* Settings sub-nav */}
      <div style={{ width: 240, borderRight: `2px solid ${T.fg}`, padding: "24px 0", background: T.white, flexShrink: 0 }}>
        <div style={{ padding: "0 24px 16px", fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: T.gray }}>Settings</div>
        {sections.map(s => {
          const Icon = s.icon;
          const active = section === s.id;
          return (
            <div key={s.id} onClick={() => setSection(s.id)} style={{
              padding: "10px 24px", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 10,
              fontFamily: T.font, fontWeight: 700, fontSize: 12,
              background: active ? T.fg : "transparent",
              color: active ? T.white : T.fg,
              borderLeft: active ? `4px solid ${T.accent}` : "4px solid transparent",
            }}>
              <Icon size={13} /> {s.label}
            </div>
          );
        })}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 32, overflow: "auto" }}>
        {section === "account" && (
          <div>
            <SectionLabel number="01" label="Account" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
              <SwissCard style={{ padding: 24 }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Profile</div>
                <FormField label="Full Name" value="Rahul Kumar" />
                <FormField label="Email" value="rahul220.iit@gmail.com" />
                <FormField label="Display Name" value="Rahul" />
                <FormField label="Timezone" value="America/Los_Angeles" />
              </SwissCard>
              <SwissCard style={{ padding: 24 }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Password & 2FA</div>
                <FormField label="Password" value="••••••••••" />
                <FormField label="2FA" value="Enabled (Authenticator App)" />
                <SwissButton variant="outline" size="sm" style={{ marginTop: 12 }}>Change Password</SwissButton>
              </SwissCard>
            </div>
          </div>
        )}
        {section === "company" && (
          <div>
            <SectionLabel number="02" label="Company" />
            <SwissCard style={{ padding: 24, marginTop: 20 }}>
              <FormField label="Company Name" value="Rilo Labs Inc." />
              <FormField label="Domain" value="rilo.ai" />
              <FormField label="Legal Entity" value="Delaware C-Corp" />
              <FormField label="Tax ID" value="XX-XXXXXXX" />
              <FormField label="Address" value="548 Market St, San Francisco, CA 94104" />
            </SwissCard>
          </div>
        )}
        {section === "billing" && (
          <div>
            <SectionLabel number="03" label="Billing" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, border: `2px solid ${T.fg}`, marginTop: 20 }}>
              <StatBlock number="$284.19" label="This Month" accent />
              <StatBlock number="$1,247" label="YTD" />
              <StatBlock number="Team Plan" label="Current Plan" />
            </div>
            <SwissCard style={{ padding: 24, marginTop: 16 }}>
              <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Recent Invoices</div>
              {["Apr 2026 — $284.19", "Mar 2026 — $312.40", "Feb 2026 — $198.05", "Jan 2026 — $172.88"].map((inv, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none", fontFamily: T.font, fontSize: 12 }}>
                  <span>{inv}</span>
                  <span style={{ color: T.gray, textTransform: "uppercase", fontSize: 10, fontWeight: 900 }}>Download</span>
                </div>
              ))}
            </SwissCard>
          </div>
        )}
        {section === "api-keys" && (
          <div>
            <SectionLabel number="04" label="API Keys" />
            <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray, marginBottom: 20 }}>BYO API keys. All keys are encrypted at rest. Never shared across tenants.</div>
            <SwissCard style={{ padding: 0 }}>
              {[
                { name: "Anthropic", key: "sk-ant-••••••••••••", status: "Active" },
                { name: "OpenAI", key: "sk-proj-••••••••••", status: "Active" },
                { name: "Google Gemini", key: "AIza••••••••••••", status: "Active" },
                { name: "Groq", key: "—", status: "Not set" },
              ].map((k, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", padding: "14px 20px", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none" }}>
                  <div style={{ flex: 1, fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase" }}>{k.name}</div>
                  <div style={{ flex: 2, fontFamily: "monospace", fontSize: 11, color: T.gray }}>{k.key}</div>
                  <Badge variant={k.status === "Active" ? "dark" : "outline"}>{k.status}</Badge>
                </div>
              ))}
            </SwissCard>
            <SwissButton variant="accent" size="sm" style={{ marginTop: 16 }}><Plus size={12} /> Add API Key</SwissButton>
          </div>
        )}
        {section === "providers" && (
          <div>
            <SectionLabel number="05" label="Model Providers" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, border: `2px solid ${T.fg}`, marginTop: 20 }}>
              {[
                { name: "Anthropic", models: "Opus, Sonnet, Haiku", status: "Connected" },
                { name: "OpenAI", models: "GPT-4o, GPT-4.1, o3", status: "Connected" },
                { name: "Google", models: "Gemini 2.5 Pro/Flash", status: "Connected" },
                { name: "Groq", models: "Llama, Mixtral (fast)", status: "Off" },
                { name: "Ollama (local)", models: "Any local model", status: "Off" },
                { name: "Custom Endpoint", models: "OpenAI-compatible", status: "Off" },
              ].map((p, i) => (
                <div key={i} style={{ padding: 20, borderRight: i % 3 !== 2 ? `1px solid ${T.lightGray}` : "none", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase" }}>{p.name}</div>
                    <Badge variant={p.status === "Connected" ? "dark" : "outline"}>{p.status}</Badge>
                  </div>
                  <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray }}>{p.models}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {section === "mcp" && (
          <div>
            <SectionLabel number="06" label="MCP Servers" />
            <div style={{ fontFamily: T.font, fontSize: 12, color: T.gray, marginBottom: 16 }}>Model Context Protocol servers expose tools to your agents. Install from marketplace or add custom.</div>
            <SwissCard style={{ padding: 0 }}>
              {[
                { name: "gmail-mcp", url: "npx @modelcontextprotocol/gmail", status: "Running" },
                { name: "github-mcp", url: "npx @modelcontextprotocol/github", status: "Running" },
                { name: "slack-mcp", url: "npx @modelcontextprotocol/slack", status: "Running" },
                { name: "linear-mcp", url: "npx @modelcontextprotocol/linear", status: "Stopped" },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12 }}>{m.name}</div>
                    <div style={{ fontFamily: "monospace", fontSize: 10, color: T.gray, marginTop: 2 }}>{m.url}</div>
                  </div>
                  <Badge variant={m.status === "Running" ? "dark" : "outline"}>{m.status}</Badge>
                </div>
              ))}
            </SwissCard>
          </div>
        )}
        {section === "team" && (
          <div>
            <SectionLabel number="07" label="Team Members" />
            <SwissCard style={{ padding: 0, marginTop: 20 }}>
              {humanMembers.slice(0, 5).map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: i < 4 ? `1px solid ${T.lightGray}` : "none", gap: 12 }}>
                  <div style={{ width: 32, height: 32, border: `2px solid ${T.fg}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.font, fontWeight: 900, fontSize: 11 }}>{m.initials || m.name?.[0]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: T.font, fontWeight: 700, fontSize: 13 }}>{m.name}</div>
                    <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray }}>{m.role}</div>
                  </div>
                  <Badge variant="outline">{i === 0 ? "Owner" : "Member"}</Badge>
                </div>
              ))}
            </SwissCard>
            <SwissButton variant="accent" size="sm" style={{ marginTop: 16 }}><Plus size={12} /> Invite Member</SwissButton>
          </div>
        )}
        {section === "integrations" && (
          <div>
            <SectionLabel number="08" label="Integrations" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, border: `2px solid ${T.fg}`, marginTop: 20 }}>
              {["Gmail", "Slack", "GitHub", "Notion", "Linear", "HubSpot", "Stripe", "Google Drive"].map((s, i) => (
                <div key={i} style={{ padding: 20, borderRight: i % 4 !== 3 ? `1px solid ${T.lightGray}` : "none", borderBottom: i < 4 ? `1px solid ${T.lightGray}` : "none", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase" }}>{s}</span>
                  <Badge variant={i < 5 ? "dark" : "outline"}>{i < 5 ? "ON" : "Off"}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
        {section === "notifications" && (
          <div>
            <SectionLabel number="09" label="Notifications" />
            <SwissCard style={{ padding: 24, marginTop: 20 }}>
              {[
                "Agent completes a task", "Human approval required", "Tool call fails",
                "Budget threshold crossed", "Weekly digest", "Security events",
              ].map((n, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 5 ? `1px solid ${T.lightGray}` : "none", fontFamily: T.font, fontSize: 13 }}>
                  <span>{n}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Badge variant={i < 4 ? "dark" : "outline"}>Email</Badge>
                    <Badge variant={i < 3 ? "dark" : "outline"}>Slack</Badge>
                    <Badge variant="dark">In-app</Badge>
                  </div>
                </div>
              ))}
            </SwissCard>
          </div>
        )}
        {section === "security" && (
          <div>
            <SectionLabel number="10" label="Security" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
              <SwissCard style={{ padding: 24 }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Authentication</div>
                <KV label="SSO" value="Not configured" />
                <KV label="MFA" value="Required for admins" />
                <KV label="Session Timeout" value="30 days" />
              </SwissCard>
              <SwissCard style={{ padding: 24 }}>
                <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16, color: T.gray }}>Access Control</div>
                <KV label="IP Allowlist" value="Disabled" />
                <KV label="Tool Allowlist" value="Enforced" />
                <KV label="PII Redaction" value="Enabled in logs" />
              </SwissCard>
            </div>
          </div>
        )}
        {section === "webhooks" && (
          <div>
            <SectionLabel number="11" label="Webhooks" />
            <SwissCard style={{ padding: 0, marginTop: 20 }}>
              {[
                { url: "https://api.rilo.ai/hooks/slack", events: "agent.completed, review.requested", status: "Active" },
                { url: "https://internal.tools/rilo-events", events: "*", status: "Active" },
              ].map((w, i) => (
                <div key={i} style={{ padding: 16, borderBottom: i < 1 ? `1px solid ${T.lightGray}` : "none" }}>
                  <div style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{w.url}</div>
                  <div style={{ fontFamily: T.font, fontSize: 11, color: T.gray }}>{w.events}</div>
                </div>
              ))}
            </SwissCard>
            <SwissButton variant="accent" size="sm" style={{ marginTop: 16 }}><Plus size={12} /> Add Webhook</SwissButton>
          </div>
        )}
        {section === "audit" && (
          <div>
            <SectionLabel number="12" label="Audit Log" />
            <SwissCard style={{ padding: 0, marginTop: 20 }}>
              {[
                { time: "09:14", actor: "Rahul", action: "Approved outbound email from Email Marketing Agent" },
                { time: "09:02", actor: "Reddit Specialist", action: "Posted to r/startups (auto-approved, within policy)" },
                { time: "08:47", actor: "Rahul", action: "Added API key: Groq" },
                { time: "Yesterday", actor: "Data Analyst", action: "Read from team-drive/q2-kpis.csv" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", padding: "10px 16px", borderBottom: i < 3 ? `1px solid ${T.lightGray}` : "none", gap: 12, alignItems: "center" }}>
                  <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, width: 80, textTransform: "uppercase" }}>{a.time}</div>
                  <Badge variant="outline">{a.actor}</Badge>
                  <div style={{ flex: 1, fontFamily: T.font, fontSize: 12 }}>{a.action}</div>
                </div>
              ))}
            </SwissCard>
          </div>
        )}
      </div>
    </div>
  );
}

function FormField({ label, value }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontFamily: T.font, fontSize: 10, color: T.gray, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</div>
      <input defaultValue={value} style={{
        width: "100%", padding: "8px 10px", border: `2px solid ${T.fg}`,
        fontFamily: T.font, fontSize: 12, outline: "none", background: T.white, boxSizing: "border-box",
      }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FLOATING REVIEW PILL
   ═══════════════════════════════════════════════════════════ */
function ReviewPill({ count, onClick }) {
  if (!count) return null;
  return (
    <div onClick={onClick} style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 40,
      background: T.accent, color: T.white, border: `2px solid ${T.fg}`,
      padding: "12px 20px", cursor: "pointer",
      display: "flex", alignItems: "center", gap: 10,
      fontFamily: T.font, fontWeight: 900, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em",
      boxShadow: `4px 4px 0 ${T.fg}`,
    }}>
      <Bell size={14} /> {count} Reviews Waiting <ArrowRight size={14} />
    </div>
  );
}

export default function RiloApp() {
  const [page, setPage] = useState("dashboard");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showNewAgent, setShowNewAgent] = useState(false);

  const pageTitle = {
    dashboard: "Dashboard",
    projects: "Projects",
    employees: "AI Employees",
    files: "Files",
    logs: "System Logs",
    settings: "Settings",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg }}>
      <style>{globalStyles}</style>
      <Sidebar page={page} setPage={(p) => { setPage(p); setSelectedAgent(null); }} setSelectedProject={setSelectedProject} />
      <div style={{ flex: 1, marginLeft: 220, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <TopBar title={
          selectedAgent ? agents.find(a => a.id === selectedAgent)?.title || "Agent"
          : selectedProject ? projects.find(p => p.id === selectedProject)?.name || pageTitle[page]
          : pageTitle[page]
        } />
        <div style={{ flex: 1, overflow: "auto" }}>
          {selectedAgent ? (
            <AgentDetailPage agentId={selectedAgent} onBack={() => setSelectedAgent(null)} />
          ) : selectedProject ? (
            <ProjectWorkspace projectId={selectedProject} onBack={() => setSelectedProject(null)} />
          ) : page === "dashboard" ? (
            <DashboardPage setPage={setPage} setSelectedProject={setSelectedProject} />
          ) : page === "projects" ? (
            <ProjectsPage setSelectedProject={setSelectedProject} />
          ) : page === "employees" ? (
            <EmployeesPage onNewAgent={() => setShowNewAgent(true)} onSelectAgent={setSelectedAgent} />
          ) : page === "files" ? (
            <FilesPage />
          ) : page === "logs" ? (
            <LogsPage />
          ) : (
            <SettingsPage />
          )}
        </div>
      </div>
      <ReviewPill count={5} onClick={() => { setPage("dashboard"); }} />
      {showNewAgent && <NewAgentModal onClose={() => setShowNewAgent(false)} />}
    </div>
  );
}
