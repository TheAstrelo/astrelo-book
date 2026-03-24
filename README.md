# Understanding Astrelo: A Deep Dive Into a Production SaaS

> *I built a SaaS and I'm going to understand every line.*

A chapter-by-chapter walkthrough of the Astrelo codebase — a B2B go-to-market intelligence platform with ML scoring, CRM integrations, an AI chat agent, and real-time proactive alerts. Every example is real production code.

---

## Table of Contents

### Part 1: Foundations
- [Preface: Why This Book Exists](00-preface.md)
- [Chapter 1: The Big Picture](01-the-big-picture.md) — Architecture, file structure, request flow
- [Chapter 2: Authentication](02-authentication.md) — JWTs, middleware, login flow, the `requireAuth` pattern
- [Chapter 3: The Database](03-the-database.md) — Connection pooling, parameterized queries, migrations, multi-tenancy
- [Chapter 4: React Query and Frontend Data Flow](04-react-query.md) — QueryClient, query keys, mutations, optimistic updates
- [Chapter 5: The API Route Pattern](05-api-route-pattern.md) — The canonical 10-step handler, validation, error handling

### Part 2: The Intelligence Engine
- [Chapter 6: Embeddings and Vector Similarity](06-embeddings.md) — 384-dimensional vectors, cosine similarity, NAICS codes
- [Chapter 7: Fit Scoring](07-fit-scoring.md) — NAICS matching, size similarity, loss penalties
- [Chapter 8: Intent Scoring](08-intent-scoring.md) — Signals, recency decay, semantic topic matching
- [Chapter 9: The Composite Score and Goldilocks Logic](09-composite-score.md) — Weighted combination, buying stages, batch scoring
- [Chapter 10: The Discovery Engine](10-discovery-engine.md) — 80/20 explore/exploit, 7 strategies, segment tracking

### Part 3: Integrations
- [Chapter 11: HubSpot](11-hubspot.md) — OAuth, sync pipeline, entity resolution
- [Chapter 12: Salesforce](12-salesforce.md) — The alternative CRM path, SOQL, multi-CRM support
- [Chapter 13: Slack](13-slack.md) — Bot tokens, Block Kit, event subscriptions
- [Chapter 14: Groq](14-groq.md) — Two-model LLM architecture, JSON mode, caching

### Part 4: Proactive Intelligence
- [Chapter 15: Event-Driven Architecture](15-event-driven-architecture.md) — Webhooks to triggers, the 9-step pipeline
- [Chapter 16: The Alert Evaluation Pipeline](16-alert-evaluation.md) — 14 triggers, deduplication, rate limiting
- [Chapter 17: Predictions and Pattern Matching](17-predictions.md) — Slip risk, loss risk, champion cold
- [Chapter 18: Autonomous Actions](18-autonomous-actions.md) — The approval queue, auto-execute, 5 action types
- [Chapter 19: AI Content Generation](19-ai-content.md) — Async LLM enrichment, structured analysis

### Part 5: The Chat Agent
- [Chapter 20: Cosmo's Tool Architecture](20-cosmo-tool-architecture.md) — Intent classification, tool registry, two-model design
- [Chapter 21: Tool Dispatch and Execution](21-tool-dispatch.md) — Three branches, disambiguation, adaptive enrichment
- [Chapter 22: The Goldilocks Brain](22-goldilocks-brain.md) — Strategic recommendations, explore/exploit, segment absorption
- [Chapter 23: Action Tools](23-action-tools.md) — Email, tasks, CRM sync, the safe vs. confirmation split

### Part 6: Production Concerns
- [Chapter 24: Error Handling and Observability](24-error-handling.md) — logError, sanitization, graceful degradation
- [Chapter 25: Cron Jobs and Background Processing](25-cron-jobs.md) — 18 scheduled jobs, SKIP LOCKED, timeout budgets
- [Chapter 26: Rate Limiting and Quotas](26-rate-limiting.md) — Fixed-window algorithm, monthly quotas, fail-open design
- [Chapter 27: Deployment on AWS Amplify](27-deployment.md) — Build spec, webpack fallbacks, the monolith advantage

---

## How to Read

Start with Part 1 (Chapters 1-5) in order — they establish patterns you'll see everywhere. After that, jump to any Part that interests you.

Every code example includes the file path so you can open the actual source and see it in full context.

---

*28 files. ~30,000 words. One complete SaaS, explained.*
