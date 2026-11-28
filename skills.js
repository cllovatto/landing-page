/*
 * Skills matrix — hand-curated from the CV.
 *
 * Each skill: [name, level, ptName?]
 *   level: 2 = working knowledge, 1 = surface knowledge
 *   ptName: only when the Portuguese name differs
 *
 * Each area lists its skills strongest first. Numbers are assigned in order at
 * render time, so reorder freely.
 */
window.SKILLS = [
  {
    title: { en: "Cloud & Platform", pt: "Cloud e Plataforma" },
    skills: [
      ["Kubernetes (HA, multi-cluster)", 2],
      ["Docker (multi-stage, multi-arch, non-root)", 2],
      ["Kustomize overlays", 2],
      ["Ansible", 2],
      ["Rancher & Longhorn", 2],
      ["Docker Compose", 2],
      ["AWS (EKS, ECS, EC2, Lambda)", 2],
      ["AWS S3, KMS, ECR, Parameter Store", 2],
      ["RBAC, quotas & priority classes", 1, "RBAC, quotas e priority classes"],
      ["Terraform", 1],
    ],
  },
  {
    title: { en: "CI/CD & Release", pt: "CI/CD e Releases" },
    skills: [
      ["Release pipelines & tooling", 2, "Pipelines e ferramentas de release"],
      ["Build once, deploy many", 2],
      ["E2E tests in CI", 2, "Testes E2E no CI"],
      ["SonarQube", 2],
      ["GitLab CI", 1],
      ["Jenkins", 1],
      ["Artifactory", 1],
    ],
  },
  {
    title: { en: "Reliability & Observability", pt: "Confiabilidade e Observabilidade" },
    skills: [
      ["Incident response & RCA", 2, "Resposta a incidentes e RCA"],
      ["Health, readiness, liveness & startup probes", 2, "Probes de health, readiness, liveness e startup"],
      ["Disaster recovery & backups", 2, "Recuperação de desastres e backups"],
      ["Memory & heap tuning (OOM)", 2, "Tuning de memória e heap (OOM)"],
      ["Maintenance mode & graceful degradation", 2, "Modo de manutenção e degradação graciosa"],
      ["Splunk", 2],
      ["Structured logging", 2, "Logs estruturados"],
      ["Grafana alerting", 1, "Alertas no Grafana"],
      ["ELK / Filebeat", 1],
    ],
  },
  {
    title: { en: "Security & Networking", pt: "Segurança e Redes" },
    skills: [
      ["CVE & supply-chain remediation", 2, "Correção de CVEs e da cadeia de suprimentos"],
      ["TLS / mTLS & certificate automation", 2, "TLS / mTLS e automação de certificados"],
      ["Container hardening", 2, "Hardening de containers"],
      ["nginx & ingress controllers", 2, "nginx e ingress controllers"],
      ["SAST / SCA scanning", 2, "Varredura SAST / SCA"],
      ["DAST scanning", 2, "Varredura DAST"],
      ["OAuth 2.0 / OIDC", 2],
      ["Edge proxies / WAF", 2],
      ["CSP & security headers", 2, "CSP e security headers"],
      ["Secrets vaults", 2, "Cofres de segredos"],
      ["DNS", 2],
    ],
  },
  {
    title: { en: "Data", pt: "Dados" },
    skills: [
      ["Schema migrations with rollback", 2, "Migrações de schema com rollback"],
      ["PostgreSQL", 2],
      ["MySQL / InnoDB", 2],
      ["Redis", 2],
      ["MongoDB replica sets", 1, "MongoDB (replica sets)"],
      ["CockroachDB", 1],
      ["Graph databases", 1, "Bancos de grafos"],
    ],
  },
  {
    title: { en: "Testing & QA", pt: "Testes e QA" },
    skills: [
      ["Testing pyramid strategy", 2, "Estratégia de pirâmide de testes"],
      ["API & smoke test suites", 2, "Suítes de testes de API e smoke"],
      ["Playwright", 2],
      ["bun:test / Vitest", 2],
      ["Postman", 2],
      ["Cypress", 1],
      ["Selenium", 1],
      ["HappyDOM", 1],
    ],
  },
  {
    title: { en: "AI & Agentic Tooling", pt: "IA e Ferramentas Agênticas" },
    skills: [
      ["Claude Code (skills, plugins, hooks, subagents)", 2],
      ["MCP servers", 2, "Servidores MCP"],
      ["AI-assisted PR review", 2, "Revisão de PRs com IA"],
      ["AI-driven CVE sweeps", 2, "Correção de CVEs em massa com IA"],
    ],
  },
  {
    title: { en: "Languages & Practices", pt: "Linguagens e Práticas" },
    skills: [
      ["Mentoring & chapter leadership", 2, "Mentoria e liderança de chapter"],
      ["Runbooks & technical writing", 2, "Runbooks e documentação técnica"],
      ["Agile / Kanban", 2],
      ["Bash", 2],
      ["Code review", 2],
      ["Python", 1],
      ["TypeScript (Bun, Lit)", 1],
      ["React / Vite builds", 1, "Builds React / Vite"],
    ],
  },
];
