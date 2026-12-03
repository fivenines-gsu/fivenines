export const tracks = [
  {
    id: "core",
    tag: "CORE",
    name: "Cloud Native & Distributed Systems",
    who: "Everyone starts here",
    color: "phos",
    blurb:
      "The baseline for every member. Learn how modern services are packaged, networked, deployed and kept alive.",
    topics: ["Linux & the shell", "Docker & images", "Kubernetes fundamentals", "Networking (TCP/UDP, DNS)", "Cloud deployment"],
  },
  {
    id: "platform",
    tag: "Platform Guild",
    name: "Platform & Cloud Engineering",
    who: "Build the platform",
    color: "cyan",
    blurb: "Design the clusters and pipelines that other engineers build on, and make them stay up.",
    topics: ["Container orchestration", "Terraform & Infrastructure as Code", "High-availability clusters", "SRE: SLOs & incident response"],
  },
  {
    id: "security",
    tag: "Security Guild",
    name: "Security & Infrastructure Defense",
    who: "Defend the platform",
    color: "red",
    blurb: "Harden what we deploy, then test it from both sides in Red vs. Blue exercises.",
    topics: ["Cluster hardening", "Zero-trust networking", "Automated vulnerability scanning", "Red vs. Blue server defense"],
  },
  {
    id: "ai",
    tag: "AI Systems Guild",
    name: "AI & High-Performance Systems",
    who: "Serve the workload",
    color: "amber",
    blurb: "Put models and latency-sensitive compute into production without falling over.",
    topics: ["Model serving (MLOps)", "GPU/CPU inference pipelines", "Low-latency compute", "Benchmarking & profiling"],
  },
];

// Concept alignment only. Exam objectives change, so always check the official domains.
export const roadmap = [
  { week: 1, title: "Boot sequence", desc: "Linux shell, Docker Compose, deploy and load-test Lab 01.", tags: ["Core", "Lab 01"] },
  { week: 2, title: "Containers deep dive", desc: "Images, layers, registries, networking and volumes.", tags: ["Core", "CKAD"] },
  { week: 3, title: "Networking for engineers", desc: "TCP vs UDP, DNS, ports, packet capture.", tags: ["Core", "Security+"] },
  { week: 4, title: "Kubernetes core objects", desc: "Pods, Deployments, Services, rolling updates.", tags: ["Core", "CKAD"] },
  { week: 5, title: "Config, secrets & storage", desc: "ConfigMaps, Secrets, volumes, probes.", tags: ["Core", "CKAD"] },
  { week: 6, title: "Observability", desc: "Prometheus, Grafana, logs, alerting.", tags: ["Core", "CKA"] },
  { week: 7, title: "Cloud deployment & IaC", desc: "VMs, VPCs, first Terraform apply.", tags: ["Platform Guild", "CKA"] },
  { week: 8, title: "Security fundamentals", desc: "CIA triad, IAM, crypto, threat modeling.", tags: ["Core", "Security+"] },
  { week: 9, title: "Cluster hardening", desc: "RBAC, NetworkPolicies, Pod security.", tags: ["Security Guild", "CKA"] },
  { week: 10, title: "Vulnerability scanning", desc: "Image scans, CI gates, patch workflow.", tags: ["Security Guild", "Security+"] },
  { week: 11, title: "Reliability engineering", desc: "SLOs, HA, failure injection, postmortems.", tags: ["Platform Guild", "CKA"] },
  { week: 12, title: "Serving models", desc: "Inference endpoints, batching, latency budgets.", tags: ["AI Systems Guild"] },
  { week: 13, title: "Red vs. Blue night", desc: "Attack and defend lab services in a contained range.", tags: ["Security Guild", "Security+"] },
  { week: 14, title: "Showcase & elections", desc: "Demo projects, celebrate, run officer elections.", tags: ["All"] },
];

export const officers = [
  { role: "President", focus: "Core cloud and Kubernetes lead; leads the Platform Guild", status: "Open" },
  { role: "Head of Security", focus: "Leads the Security Guild; PIN secondary contact", status: "Founder" },
  { role: "Head of AI Systems", focus: "Leads the AI Systems Guild; compute and docs", status: "Open" },
  { role: "Treasurer", focus: "Budget and records; PIN financial contact", status: "Filled" },
  { role: "Head of Community & Labs", focus: "Workshops, recruiting and the lab repo", status: "Open" },
];

export const neighbors = [
  { name: "progsu", they: "General software engineering and hackathons", we: "We run the infrastructure under those projects." },
  { name: "PantherDev", they: "Game design and development", we: "We load-test, deploy and defend the servers games run on." },
  { name: "GSU Esports", they: "Varsity competitive play", we: "We study the low-latency systems competitive play depends on." },
];

export const faq = [
  { q: "Do I need experience?", a: "No. The Core is the baseline for everyone, and every workshop starts from the beginning. You just need curiosity and a laptop." },
  { q: "Who can join?", a: "Every currently enrolled GSU student, any major and any year." },
  { q: "Is this a gaming club?", a: "No. We use multiplayer game servers as practical benchmark labs for deployment, load testing, telemetry and defense. The subject is production engineering." },
  { q: "Are you hacking things?", a: "Only things we own. All security and load-testing practice happens on our own lab infrastructure or systems with written permission. Attacking University or third-party systems is against our rules." },
  { q: "Will this prepare me for certifications?", a: "The first-semester roadmap covers many concepts from CKAD, CKA and Security+. It's study support, not a guarantee. Always check the official exam objectives." },
  { q: "Is Five Nines an official GSU organization yet?", a: "Not yet. We are recruiting founding members and a faculty advisor so we can register through the University." },
];
