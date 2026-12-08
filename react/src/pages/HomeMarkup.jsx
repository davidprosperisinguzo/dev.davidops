"use client";

import { motion } from "motion/react";
import { Download, FileText, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Terminal, TerminalLine, TerminalPrompt, TerminalCommand, TerminalKey, TerminalValue, TerminalDot, TerminalCursor } from "@/components/ui/terminal";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import SiteNav from "@/components/SiteNav";
import HomeBlogPreview from "@/components/HomeBlogPreview";
import { cvUrl, headshotUrl } from "@/assets.js";

const skillCategories = [
  {
    title: "cloud",
    items: ["AWS", "EC2", "VPC", "EKS", "RDS", "ECR", "S3", "IAM / IRSA", "Route53", "ACM", "CloudWatch", "Azure"],
  },
  {
    title: "infrastructure as code",
    items: ["Terraform", "Remote state / S3 backend", "DynamoDB locking", "Ansible"],
  },
  {
    title: "containers & orchestration",
    items: ["Docker", "Docker Compose", "Kubernetes", "Helm", "External Secrets Operator"],
  },
  {
    title: "ci/cd",
    items: ["GitHub Actions", "OIDC", "Semgrep", "Trivy", "Checkov", "Azure DevOps Pipelines"],
  },
  {
    title: "observability",
    items: ["Prometheus", "Grafana", "kube-prometheus-stack", "CloudWatch"],
  },
  {
    title: "platform & languages",
    items: ["Ubuntu Linux", "Bash", "Python", "JavaScript / TypeScript", "YAML", "Nginx", "external-dns", "PostgreSQL", "MySQL", "MongoDB", "Git"],
  },
];

const certifications = [
  {
    name: "KCNA: Kubernetes and Cloud Native Associate",
    issuer: "CNCF · valid through 2028",
    id: "ID LF-899tjdhc6l",
    url: "https://www.credly.com/badges/e365e142-f2ce-46c0-93b2-4c4880840442/linked_in_profile",
  },
  {
    name: "LFS250: Kubernetes and Cloud Native Essentials",
    issuer: "The Linux Foundation",
    url: "https://www.credly.com/badges/b151c4f5-59b9-469e-b1b4-1c2ee0c0c422/linked_in_profile",
  },
  {
    name: "LFS158: Introduction to Kubernetes",
    issuer: "The Linux Foundation",
    url: "https://www.credly.com/badges/5fa47387-f524-4b88-8859-454efac079d0/linked_in_profile",
  },
  {
    name: "LFC102: Inclusive Open Source Community Orientation",
    issuer: "The Linux Foundation · issued Aug 2026",
    id: "ID LF-c8s2423863",
    url: "https://www.credly.com/badges/a4f9f847-fe01-47f6-b0d8-9782007a081f/linked_in_profile",
  },
  {
    name: "Emotional Intelligence in Teamwork: Strengthening Workplace Relationships",
    issuer: "University of the People · issued Aug 2026",
    id: "ID 74291b86-de5b-4483-ad38-bfcccc10fcd9",
    url: "https://co-curricular-events.uopeople.edu/credentials/74291b86-de5b-4483-ad38-bfcccc10fcd9",
  },
  {
    name: "DevOps for Beginners: Docker, Kubernetes, AWS & Azure + 4 Projects",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-73090954-b8de-4bd4-bcf5-3f1507f995a2/",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    url: "https://verify.skilljar.com/c/mbvim94eh2bf",
  },
];

const facts = [
  { label: "based in", value: "Lagos, Nigeria" },
  { label: "working", value: "Remote or hybrid" },
  { label: "focus", value: "DevOps · Cloud · Platform" },
  { label: "education", value: "B.Sc Computer Science, University of the People (2026–2029)" },
  { label: "core stack", value: "AWS · Terraform · Kubernetes · GitHub Actions · Linux" },
];

export default function HomeMarkup() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <SiteNav page="home" />
      <main id="main" className="pt-[var(--nav-height)]">
        {/* Hero Section */}
        <section id="hero" className="min-h-[calc(100svh-var(--nav-height))] flex items-center px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem] w-full"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              {/* Left: Content */}
              <motion.div variants={itemVariants} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                  className="flex items-center gap-2"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={headshotUrl} alt="David Prosper Isinguzo" />
                  </Avatar>
                  <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                    Cloud DevOps Engineer · Lagos, Nigeria · Remote-first
                  </p>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-text"
                >
                  David Prosper<br />
                  <span className="text-teal">Isinguzo</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className="text-lg text-teal font-mono"
                >
                  If it can't be reviewed in a pull request, it isn't solved yet.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                  className="text-text-muted max-w-prose text-base leading-relaxed"
                >
                  I design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS — and build the CI/CD pipelines that ship it with security gates on every push. I work where infrastructure automation meets platform reliability: finding the manual step, deleting it, and writing down what broke so it doesn't break twice.
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                  className="flex flex-wrap gap-3"
                >
                  <Button asChild size="lg">
                    <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                      Contact me
                    </a>
                  </Button>
                  <Button variant="outline" asChild size="lg">
                    <a href={cvUrl} download="David-Prosper-Isinguzo-CV.pdf">
                      <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                      Download CV
                    </a>
                  </Button>
                  <Button variant="outline" asChild size="lg">
                    <a href="/blog/">
                      <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                      Read the blog
                    </a>
                  </Button>
                  <Button variant="ghost" asChild size="lg">
                    <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                      Projects
                    </a>
                  </Button>
                </motion.div>

                {/* Badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
                  className="flex flex-wrap gap-2"
                >
                  <Badge variant="teal">KCNA — CNCF, valid to 2028</Badge>
                  <Badge variant="teal">Linux Foundation — LFS250 · LFS158 · LFC102</Badge>
                </motion.div>
              </motion.div>

              {/* Right: Terminal */}
              <motion.div
                variants={itemVariants}
                className="relative"
                style={{ perspective: "1000px" }}
              >
                <Terminal path="~/davidops" className="shadow-xl">
                  <TerminalLine>
                    <TerminalPrompt>$ </TerminalPrompt>
                    <TerminalCommand>terraform output</TerminalCommand>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalKey>role</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>"cloud-devops-engineer"</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalDot />
                    <TerminalKey>status</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>"operational"</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalKey>location</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>"lagos-ng · remote-first"</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalPrompt>$ </TerminalPrompt>
                    <TerminalCursor />
                  </TerminalLine>
                </Terminal>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* About Section */}
        <section id="about" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># about</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Infrastructure as code.<br />
                  <span className="text-teal">Reliability as habit.</span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]"
              >
                {/* About Text */}
                <div className="space-y-8">
                  <section className="space-y-3">
                    <h3 className="flex items-center gap-2 font-display font-medium text-lg text-text">
                      <span className="text-teal-dim font-mono">›</span>
                      Who I am
                    </h3>
                    <p className="text-text-muted max-w-prose text-sm leading-relaxed">
                      I'm a DevOps engineer with production experience designing and operating cloud infrastructure across AWS and Azure. My work sits at the intersection of infrastructure automation, CI/CD engineering, and platform reliability — building systems that are repeatable, auditable, and safe to deploy on a Friday.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h3 className="flex items-center gap-2 font-display font-medium text-lg text-text">
                      <span className="text-teal-dim font-mono">›</span>
                      What I do
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                        <span className="text-teal-dim font-mono mt-0.5">▸</span>
                        Design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS.
                      </li>
                      <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                        <span className="text-teal-dim font-mono mt-0.5">▸</span>
                        Build the CI/CD pipelines that ship it, with security gates on every push.
                      </li>
                      <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                        <span className="text-teal-dim font-mono mt-0.5">▸</span>
                        Structure Terraform modules and write Ansible roles so an environment can be rebuilt from scratch, not repaired by hand.
                      </li>
                      <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                        <span className="text-teal-dim font-mono mt-0.5">▸</span>
                        Run containerised workloads with Prometheus and Grafana in front of them, so failures are visible before users report them.
                      </li>
                      <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                        <span className="text-teal-dim font-mono mt-0.5">▸</span>
                        Diagnose production incidents and write the fix up as a runbook the team can reuse.
                      </li>
                    </ul>
                  </section>

                  <section className="space-y-3">
                    <h3 className="flex items-center gap-2 font-display font-medium text-lg text-text">
                      <span className="text-teal-dim font-mono">›</span>
                      What I care about
                    </h3>
                    <ul className="space-y-3">
                      <li className="pl-3 border-l-2 border-teal-line text-text leading-relaxed">
                        If a change can't be expressed as code, reviewed in a pull request, and deployed repeatably, it isn't solved yet.
                      </li>
                      <li className="pl-3 border-l-2 border-teal-line text-text leading-relaxed">
                        Green pipelines don't always tell the full story — a successful run and a working system are two different claims.
                      </li>
                      <li className="pl-3 border-l-2 border-teal-line text-text leading-relaxed">
                        Find the manual step and delete it, then write down what broke so it doesn't break twice.
                      </li>
                    </ul>
                  </section>
                </div>

                {/* About Facts */}
                <motion.dl
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                  className="rounded-lg border border-panel-border bg-panel p-3 space-y-0 self-start"
                >
                  {facts.map(({ label, value }) => (
                    <div key={label} className="flex flex-wrap gap-2 py-2 text-xs border-b border-hairline last:border-0">
                      <dt className="text-text-muted min-w-[6.5rem]">{label}</dt>
                      <dd className="text-text">{value}</dd>
                    </div>
                  ))}
                </motion.dl>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Experience Section */}
        <section id="experience" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># experience</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Where I've shipped.
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border-l border-panel-border pl-4 ml-1 space-y-8"
              >
                <motion.article
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="absolute -left-[1.5rem] top-1.5 w-2.5 h-2.5 rounded-full bg-bg border border-teal-dim" />
                  <p className="text-xs text-teal tracking-wider mb-1">Jan 2026 – Jun 2026</p>
                  <h3 className="font-display text-xl text-text mb-1">DevOps Engineer</h3>
                  <p className="text-xs text-text-muted mb-4">The CloudAdvisory Oy · Helsinki, Finland (Remote)</p>
                  <ul className="space-y-3 max-w-prose">
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Provisioned multi-environment AWS infrastructure (VPC, EKS, RDS, ECR, IAM/IRSA, Route53, ACM) with modular Terraform and Ansible on an S3 remote backend with DynamoDB locking, cutting new environment provisioning from several days to under 30 minutes.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Isolated shared state in a bootstrap module so a <code className="text-teal bg-teal-wash border border-teal-line rounded px-1">terraform destroy</code> on dev or prod could not wipe the backend.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Designed and maintained GitHub Actions CI/CD pipelines — Semgrep SAST, Maven tests, Docker builds, Trivy scans with a hard fail on HIGH/CRITICAL CVEs, and Helm deploys — with branch-based routing to dev and production.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Authored Kubernetes manifests and Helm charts for 9 Spring Boot microservices (Deployments, Services, NetworkPolicies, PDBs, per-environment HPAs) across isolated dev and prod environments on Amazon EKS.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Deployed Prometheus and Grafana via kube-prometheus-stack, giving the team real-time visibility across 30+ Kubernetes workloads and exposing dashboards through ALB Ingress with ACM wildcard TLS and external-dns against a Route53 hosted zone.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Migrated 20+ application secrets to AWS Secrets Manager via External Secrets Operator and IRSA, eliminating plaintext credential exposure, and remediated HIGH/CRITICAL CVEs across Tomcat, Netty, Spring Cloud Config, Spring AI, and MCP Core.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Diagnosed CrashLoopBackOff and init-container failures by tracing pod events and tuning liveness/readiness probes, timeouts, and startup ordering — resolving production incidents without escalation.
                    </li>
                    <li className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-teal-dim font-mono mt-0.5">▸</span>
                      Wrote Python and Bash automation for provisioning, secret rotation, and pipeline tooling, and enforced a feature→dev→main Git flow with PR-gated Trivy/Checkov scanning and Terraform plan output auto-posted to every PR.
                    </li>
                  </ul>
                </motion.article>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Skills Section */}
        <section id="skills" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># skills</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  The working stack.
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  >
                    <Card className="h-full">
                      <CardContent className="p-5 space-y-3">
                        <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-text-muted">
                          <span className="text-teal-dim">›</span>
                          {category.title}
                        </h3>
                        <ul className="flex flex-wrap gap-2">
                          {category.items.map((skill) => (
                            <li key={skill} className="text-sm text-text bg-panel-raised border border-panel-border rounded px-3 py-1">
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Projects Section */}
        <section id="projects" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># projects</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Built and shipped.
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 max-w-2xl"
              >
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="h-full transition-all duration-300 hover:border-teal-dim hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-3">
                        <p className="text-xs text-teal tracking-wider font-mono">AWS · Terraform</p>
                        <h3 className="font-display text-xl text-text">Three-Tier AWS Infrastructure</h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                          A modular three-tier AWS application — VPC subnetting, IAM, ALB, DNS and SSL — running EC2 with RDS MySQL, with public and internal ALB segmentation enforced through security groups. Resolved a Terraform security-group dependency cycle by refactoring to <code className="text-teal bg-teal-wash border border-teal-line rounded px-1">aws_security_group_rule</code> and using <code className="text-teal bg-teal-wash border border-teal-line rounded px-1">terraform import</code>, with zero manual state edits.
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {["Terraform", "VPC", "EC2", "RDS MySQL", "ALB", "IAM", "ACM"].map((tech) => (
                            <li key={tech} className="text-xs text-text-muted bg-panel-raised border border-panel-border rounded px-2 py-0.5">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a
                        href="https://github.com/davidprosperisinguzo/terraform-book-review"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-teal tracking-wider font-mono hover:underline"
                      >
                        View on GitHub
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </CardContent>
                  </Card>
                </motion.article>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Certifications Section */}
        <section id="certifications" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># certifications</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Verified, and current.
                </h2>
              </div>

              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {certifications.map((cert, index) => (
                  <motion.li
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
                  >
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex flex-col h-full p-4 rounded-lg border border-panel-border bg-panel transition-all duration-300 hover:border-teal hover:shadow-lg hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    >
                      <p className="text-sm text-text leading-relaxed pr-10">{cert.name}</p>
                      <p className="text-xs text-teal tracking-wider mt-1">{cert.issuer}</p>
                      {cert.id && (
                        <p className="text-[0.64rem] text-text-muted tracking-wider mt-0.5">{cert.id}</p>
                      )}
                      <span
                        className="absolute top-4 right-4 text-[0.6rem] tracking-wider text-teal opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                        aria-hidden="true"
                      >
                        ↗ verify
                      </span>
                      <span className="visually-hidden">(opens the credential in a new tab)</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Blog Section */}
        <section id="blog" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># blog</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Runbooks, not think pieces.
                </h2>
              </div>

              <HomeBlogPreview />

              <div className="text-center">
                <Button variant="outline" asChild>
                  <a href="/blog/">
                    <FileText className="mr-2 h-4 w-4" aria-hidden="true" />
                    Go to the blog
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </section>

        <Separator className="my-0" />

        {/* Contact Section */}
        <section id="contact" className="px-[var(--space-page-x)] py-[var(--space-section)]">
          <motion.div
            className="mx-auto max-w-[68rem]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8 lg:space-y-12">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-text-muted"># contact</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-text">
                  Let's talk infrastructure.
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 lg:grid-cols-2"
              >
                <div className="space-y-6">
                  <p className="text-text-muted max-w-prose text-sm leading-relaxed">
                    Open to mid-level DevOps, Cloud, and Platform Engineering roles, remote or hybrid. If you have a pipeline that keeps breaking or a stack that isn't in code yet, that's the conversation I want.
                  </p>

                  <ul className="space-y-3">
                    <li>
                      <a
                        href="mailto:davidprosperisinguzo@gmail.com"
                        className="inline-flex items-center gap-3 min-h-[var(--touch-min)] text-sm text-text hover:text-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      >
                        <Mail className="h-5 w-5 flex-shrink-0 text-text-muted" aria-hidden="true" />
                        <span className="text-xs text-text-muted min-w-[5.5rem] font-mono">email</span>
                        davidprosperisinguzo@gmail.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/davidprosperisinguzo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 min-h-[var(--touch-min)] text-sm text-text hover:text-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      >
                        <svg className="h-5 w-5 flex-shrink-0 text-text-muted" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                        <span className="text-xs text-text-muted min-w-[5.5rem] font-mono">github</span>
                        davidprosperisinguzo
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://linkedin.com/in/davidpisinguzo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 min-h-[var(--touch-min)] text-sm text-text hover:text-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      >
                        <svg className="h-5 w-5 flex-shrink-0 text-text-muted" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        <span className="text-xs text-text-muted min-w-[5.5rem] font-mono">linkedin</span>
                        davidpisinguzo
                      </a>
                    </li>
                  </ul>
                </div>

                <Terminal path="~/davidops" className="self-start">
                  <TerminalLine>
                    <TerminalPrompt>$ </TerminalPrompt>
                    <TerminalCommand>cat availability.tf</TerminalCommand>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalKey>open_to</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>["devops", "cloud", "platform"]</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalKey>mode</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>"remote | hybrid"</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalKey>timezone</TerminalKey>
                    <span className="text-text"> = </span>
                    <TerminalValue>"WAT (UTC+1)"</TerminalValue>
                  </TerminalLine>
                  <TerminalLine>
                    <TerminalPrompt>$ </TerminalPrompt>
                    <TerminalCursor />
                  </TerminalLine>
                </Terminal>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-hairline px-[var(--space-page-x)] py-4 lg:py-6 lg:flex lg:justify-between lg:items-center">
        <p className="text-[0.68rem] font-mono text-text-muted tracking-wider">
          © 2026 David Prosper Isinguzo
        </p>
        <p className="text-[0.68rem] font-mono text-text-muted tracking-wider mt-2 lg:mt-0">
          provisioned with <span className="text-teal">terraform</span> · served by <span className="text-teal">s3</span> and <span className="text-teal">cloudfront</span>
        </p>
      </footer>
    </>
  );
}