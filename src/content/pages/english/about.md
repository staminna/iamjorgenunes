---
title: "About Jorge"
metaDescription: "Forward deployed AI engineer and AI platform engineer with 12+ years shipping production systems — agentic workflows (LangGraph, Claude Agent SDK, MCP), RAG, evaluation and guardrails on AWS, GCP, Kubernetes and Terraform. Ex-European Central Bank and European Commission."
draft: false
---

## Hi, I'm Jorge.

Forward deployed AI engineer and AI platform engineer with **12+ years** shipping production systems, now building **LLM-powered products and agentic systems end to end**: React and Flutter front ends, Python and TypeScript backends, and the cloud infrastructure underneath. I design agentic workflows (**LangGraph, Claude Agent SDK, MCP tools**), RAG pipelines (hybrid search on **Qdrant and Pinecone**), evaluation (**Langfuse** traces, cost tracking, evals on production logs) and guardrails: human approval on tool calls, least-privilege agents, short-lived scoped tokens and **ISO/IEC 42001** audit trails. Underneath: cloud-native backends on **AWS, Kubernetes and Terraform** at **Co2Offset.ai**, where the **Bureau Veritas** audit I led unlocked **€2.5M of business**; **CI/CD at the European Commission**; and three years in the **European Central Bank**'s Java / Spring environment.

### AI products in production

- **[Meshora](https://github.com/staminna/meshora)** — open-source control plane for MCP servers and a team of Claude agents; human Allow / Deny on tool calls, per-agent allowlists and spend caps.
- **[Smart&Route](https://smartroute.varrho.com)** — self-hosted MCP gateway between AI agents and company tools; per-tool policy, phone approvals, 60-second signed JWTs and A2A.
- **Exponent** — LangGraph agent with PostgreSQL checkpoints and Qdrant vector memory; hybrid-search RAG; local inference on llama.cpp.
- **RAG assistant (chat.iamjorgenunes.com)** — LangChain RAG assistant over a knowledge base, traced in Langfuse.
- **MDB Audio** — MCP server so agents operate the Directus backend; lead-finder agent for outreach.

### How I build AI systems

- **Agentic workflows**: multi-step agents that plan, call tools and delegate — LangGraph with state in PostgreSQL, Claude Agent SDK teams, and MCP servers exposing company tools and APIs.
- **Context engineering**: prompts, instructions and skills that encode real runbooks (build → test → deploy → verify); each agent gets its own workspace, memory files and a scoped tool list.
- **RAG & knowledge**: hybrid search over knowledge bases on Qdrant and Pinecone, vector memory for agents and a LangChain RAG assistant in production; local llama.cpp inference.
- **Evaluation & feedback loops**: Langfuse traces, cost tracking and evals on production logs feed back into prompts and workflows; test suites behind enforced coverage gates.
- **Guardrails**: human Allow / Deny on tool calls, per-agent tool allowlists, cost and turn caps, untrusted-input handling, short-lived scoped tokens and an audit trail of agent actions.

### Forward deployed: working with the people who use it

- **Co2Offset.ai**: requirements with the **European Space Agency**; first point of contact for the development teams and mentor to other engineers; led the Bureau Veritas audit of the pipeline.
- **European Central Bank**: production migrations, escalated incidents and training of 1st- and 2nd-level support.
- **European Commission**: scripted migrations with validation runs and planned cut-overs with rollback paths; no downtime for end users.

### Client work in development

- **[ROLED](https://dev.iamjorgenunes.com/)** — bilingual (PT / EN) website and multi-currency online shop for a Portuguese company supplying LED wall panels, professional lighting and PA equipment: services, about, contact and a shop with country and currency selection across 16 European markets. Final development; preview build.
- **[Stage Box Show](https://stageshowbox.iamjorgenunes.com)** — trilingual (EN / 中文 / PT) website for a Macau company founded in 2018 that installs, maintains and repairs LED walls and makes its own StageBox LED Series: services, product catalogue, portfolio, showreel and contact. Final development; preview build.

### Platforms I run in production

- **smartroute.varrho.com** — MCP gateway in Docker on Hetzner.
- **dev.mdbaudio.com · team.mdbaudio.com** — Next.js plus two Directus instances; Auth0 (OAuth2 / OIDC, RBAC).
- **api.after.zone** — Go API serving 68,000+ events; test-gated `linux/amd64` Docker deploys; ingestion monitored by AI agents.

### Open source

- **[Meshora](https://github.com/staminna/meshora)** (GitHub) — control plane for MCP servers and a team of Claude agents; 592 tests at 99.9% coverage.
- **`cicd-mcp-pipeline`** (npm) — Docker and Kubernetes control across environments; environment diffing, health checks and API token rotation.
- **[`@staminna/directus-mcp-server`](https://github.com/staminna/mcp-server-claude)** (npm) — 34 typed tools that let an agent run a Directus 12 backend; 97%+ test coverage behind enforced CI gates; runs on a least-privilege service token.
- **[`langchain-rag-kb`](https://github.com/staminna/langchain-rag-kb)** (GitHub) — self-hosted knowledge-base chatbot: LangGraph, llama.cpp on CPU, BM25 search and optional Langfuse tracing.
- **[`@staminna/directus-extension-typeform`](https://www.npmjs.com/package/@staminna/directus-extension-typeform)** (npm) — two-way Typeform integration for Directus: one-shot form import, Flow operations and signed webhook sync.
- **[RAG over PDFs](https://github.com/staminna/RAG-PDF-LangGraph-plus-LangChain)** (GitHub) — LangGraph and LangChain retrieval application over PDF documents, with a CLI and a LangGraph server.

### AI quality, trust & guardrails

- **Evaluation**: Langfuse tracing, cost tracking and agent evals on production logs.
- **Human in the loop**: per-tool Allow / Approve / Block; approval for merge, deploy and destructive actions.
- **Least privilege**: per-agent tool allowlists, cost and turn caps, 60-second signed JWTs.
- **Untrusted input**: registry content handled as untrusted text; secrets write-only and never in git.
- **Quality gates**: unit, integration and e2e suites behind enforced coverage gates.
- **Audit**: agent actions logged; ISO/IEC 42001, SOC 2 and ISO 27001.

### Security & compliance

- **ECB**: ran 20 Apache virtual hosts for my team with SHA-256 TLS; security policies, CSP against XSS and unauthorised access, rights administration and auditable logging of every operation.
- **Co2Offset.ai**: SOC 2 and ISO 27001 compliance; led the Bureau Veritas pipeline audit that secured the scientific-reliability certification and unlocked €2.5M.
- **Exponent**: audit trail aligned with ISO/IEC 42001.
- **Payment webhooks**: provider-side verification, constant-time key comparison, anti-replay and fail-safe reconciliation.

### Selected stack

**AI & agents**: LangGraph, LangChain, Claude Agent SDK, MCP (servers, gateway, A2A), Claude Code skills, context and prompt engineering, n8n · **RAG & models**: Qdrant, Pinecone, hybrid search; Anthropic Claude; local models on llama.cpp and Ollama · **Evals & observability**: Langfuse; Prometheus, Grafana, Datadog · **Languages**: Python, TypeScript / Node.js, Java / Spring, Go, Kotlin, Rust, Dart, Bash · **Frontend & mobile**: React, Next.js, Vite, Flutter · **Cloud & delivery**: AWS (ECS / Fargate, EKS, RDS, S3, Lambda, IAM), GCP, Terraform, Docker, Kubernetes, Helm; GitHub Actions, GitLab, Jenkins · **Security**: OAuth2 / OIDC, JWT, RFC 8693, WebAuthn, RBAC; SOC 2, ISO 27001, ISO/IEC 42001 · **Data**: PostgreSQL / PostGIS, Oracle, Redis, MongoDB, Kafka, Elasticsearch.

### Languages

English — C1 · Portuguese — native.

### Availability

Long-term engagement: remote (CET hours), hybrid or relocation.

### Where I am

Pombal, Portugal — CET hours.

- Email: [stamina.nunes@gmail.com](mailto:stamina.nunes@gmail.com)
- LinkedIn: [linkedin.com/in/stamina](https://www.linkedin.com/in/stamina/)
- GitHub: [github.com/staminna](https://www.github.com/staminna)
- Phone: [+351 914 764 120](tel:+351914764120)
- CV: [Download PDF](/cv/Jorge_Nunes_CV.pdf)
