import { ArrowUpRight, Download, FileText, FolderGit2, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Terminal, TerminalCommand, TerminalCursor, TerminalDot, TerminalKey, TerminalLine, TerminalPrompt, TerminalValue } from "@/components/ui/terminal";
import HomeBlogPreview from "@/components/HomeBlogPreview";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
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

const projectStack = ["Terraform", "VPC", "EC2", "RDS MySQL", "ALB", "IAM", "ACM"];

const contacts = [
  {
    label: "email",
    value: "davidprosperisinguzo@gmail.com",
    href: "mailto:davidprosperisinguzo@gmail.com",
    icon: <Mail className="h-5 w-5" aria-hidden="true" />,
  },
  {
    label: "github",
    value: "davidprosperisinguzo",
    href: "https://github.com/davidprosperisinguzo",
    icon: <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  },
  {
    label: "linkedin",
    value: "davidpisinguzo",
    href: "https://linkedin.com/in/davidpisinguzo",
    icon: <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-hairline">
      <Reveal className="mx-auto max-w-[var(--content-max)] space-y-10 px-[var(--space-page-x)] py-[var(--space-section)]">
        <div className="space-y-3">
          <p className="section-label">{id}</p>
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
        </div>
        {children}
      </Reveal>
    </section>
  );
}

function Bullets({ children }) {
  return (
    <ul className="max-w-prose space-y-3 text-sm text-text-muted [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-teal-dim [&>li]:before:content-['-'_/_'']">
      {children}
    </ul>
  );
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-sm border border-panel-border bg-panel-raised px-2.5 py-1 text-xs">
          {item}
        </li>
      ))}
    </ul>
  );
}

/* Keys are padded so the equals signs line up, as real terraform output does. */
function OutputLine({ name, value, live = false }) {
  return (
    <TerminalLine>
      {live && <TerminalDot />}
      <TerminalKey>{name.padEnd(8)}</TerminalKey> = <TerminalValue>{value}</TerminalValue>
    </TerminalLine>
  );
}

function CommandLine({ children }) {
  return (
    <TerminalLine>
      <TerminalPrompt>$ </TerminalPrompt>
      {children ? <TerminalCommand>{children}</TerminalCommand> : <TerminalCursor />}
    </TerminalLine>
  );
}

export default function HomeMarkup() {
  return (
    <>
      <SiteNav page="home" />
      <main id="main">
        <section
          id="hero"
          className="mx-auto grid min-h-[min(100svh,56rem)] max-w-[var(--content-max)] content-center items-center gap-10 px-[var(--space-page-x)] pb-16 pt-[calc(var(--nav-height)+2.5rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={headshotUrl}
                alt="David Prosper Isinguzo"
                width="56"
                height="56"
                className="h-14 w-14 shrink-0 rounded-full border border-panel-border object-cover"
              />
              <p className="text-xs text-text-muted sm:text-sm">
                Cloud DevOps Engineer<br />
                Lagos, Nigeria · Remote-first
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl">
              David Prosper<br />
              <span className="text-teal">Isinguzo</span>
            </h1>
            <p className="max-w-prose text-lg text-teal">
              If it can't be reviewed in a pull request, it isn't solved yet.
            </p>
            <p className="max-w-prose text-sm text-text-muted sm:text-base">
              I design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS — and build the CI/CD pipelines that ship it with security gates on every push. I work where infrastructure automation meets platform reliability: finding the manual step, deleting it, and writing down what broke so it doesn't break twice.
            </p>
            <div className="grid max-w-md grid-cols-2 gap-2 sm:gap-3 [&>a]:px-3">
              <Button asChild>
                <a href="#contact">
                  <Mail aria-hidden="true" />
                  Contact me
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={cvUrl} download="David-Prosper-Isinguzo-CV.pdf">
                  <Download aria-hidden="true" />
                  Download CV
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/blog/">
                  <FileText aria-hidden="true" />
                  Read the blog
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#projects">
                  <FolderGit2 aria-hidden="true" />
                  Projects
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>KCNA — CNCF, valid to 2028</Badge>
              <Badge>Linux Foundation — LFS250 · LFS158 · LFC102</Badge>
            </div>
          </div>

          <Terminal className="min-w-0">
            <CommandLine>terraform output</CommandLine>
            <OutputLine name="role" value={'"cloud-devops-engineer"'} />
            <OutputLine name="status" value={'"operational"'} live />
            <OutputLine name="location" value={'"lagos-ng · remote-first"'} />
            <CommandLine />
          </Terminal>
        </section>

        <Section
          id="about"
          title={
            <>
              Infrastructure as code.<br />
              <span className="text-teal">Reliability as habit.</span>
            </>
          }
        >
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-14">
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="text-xl">Who I am</h3>
                <p className="max-w-prose text-sm text-text-muted">
                  I'm a DevOps engineer with production experience designing and operating cloud infrastructure across AWS and Azure. My work sits at the intersection of infrastructure automation, CI/CD engineering, and platform reliability — building systems that are repeatable, auditable, and safe to deploy on a Friday.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl">What I do</h3>
                <Bullets>
                  <li>Design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS.</li>
                  <li>Build the CI/CD pipelines that ship it, with security gates on every push.</li>
                  <li>Structure Terraform modules and write Ansible roles so an environment can be rebuilt from scratch, not repaired by hand.</li>
                  <li>Run containerised workloads with Prometheus and Grafana in front of them, so failures are visible before users report them.</li>
                  <li>Diagnose production incidents and write the fix up as a runbook the team can reuse.</li>
                </Bullets>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl">What I care about</h3>
                <ul className="max-w-prose space-y-4 text-sm">
                  <li>If a change can't be expressed as code, reviewed in a pull request, and deployed repeatably, it isn't solved yet.</li>
                  <li>Green pipelines don't always tell the full story — a successful run and a working system are two different claims.</li>
                  <li>Find the manual step and delete it, then write down what broke so it doesn't break twice.</li>
                </ul>
              </div>
            </div>
            <dl className="self-start rounded-lg border border-panel-border bg-panel px-6 py-2">
              {facts.map(({ label, value }) => (
                <div key={label} className="border-b border-hairline py-4 last:border-0">
                  <dt className="text-xs text-text-muted">{label}</dt>
                  <dd className="mt-1 text-sm">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Where I've shipped.">
          <article className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
            <div className="space-y-2">
              <p className="text-sm text-teal">Jan 2026 – Jun 2026</p>
              <h3 className="text-xl">DevOps Engineer</h3>
              <p className="text-sm text-text-muted">The CloudAdvisory Oy · Helsinki, Finland (Remote)</p>
            </div>
            <Bullets>
              <li>Provisioned multi-environment AWS infrastructure (VPC, EKS, RDS, ECR, IAM/IRSA, Route53, ACM) with modular Terraform and Ansible on an S3 remote backend with DynamoDB locking, cutting new environment provisioning from several days to under 30 minutes.</li>
              <li>Isolated shared state in a bootstrap module so a <code className="inline-code">terraform destroy</code> on dev or prod could not wipe the backend.</li>
              <li>Designed and maintained GitHub Actions CI/CD pipelines — Semgrep SAST, Maven tests, Docker builds, Trivy scans with a hard fail on HIGH/CRITICAL CVEs, and Helm deploys — with branch-based routing to dev and production.</li>
              <li>Authored Kubernetes manifests and Helm charts for 9 Spring Boot microservices (Deployments, Services, NetworkPolicies, PDBs, per-environment HPAs) across isolated dev and prod environments on Amazon EKS.</li>
              <li>Deployed Prometheus and Grafana via kube-prometheus-stack, giving the team real-time visibility across 30+ Kubernetes workloads and exposing dashboards through ALB Ingress with ACM wildcard TLS and external-dns against a Route53 hosted zone.</li>
              <li>Migrated 20+ application secrets to AWS Secrets Manager via External Secrets Operator and IRSA, eliminating plaintext credential exposure, and remediated HIGH/CRITICAL CVEs across Tomcat, Netty, Spring Cloud Config, Spring AI, and MCP Core.</li>
              <li>Diagnosed CrashLoopBackOff and init-container failures by tracing pod events and tuning liveness/readiness probes, timeouts, and startup ordering — resolving production incidents without escalation.</li>
              <li>Wrote Python and Bash automation for provisioning, secret rotation, and pipeline tooling, and enforced a feature→dev→main Git flow with PR-gated Trivy/Checkov scanning and Terraform plan output auto-posted to every PR.</li>
            </Bullets>
          </article>
        </Section>

        <Section id="skills" title="The working stack.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map(({ title, items }) => (
              <Card key={title} className="space-y-4 p-6">
                <h3 className="font-mono text-sm tracking-normal">{title}</h3>
                <Tags items={items} />
              </Card>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Built and shipped.">
          <Card className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_0.8fr] lg:gap-14">
            <article className="space-y-4">
              <p className="text-xs text-teal">AWS · Terraform</p>
              <h3 className="text-2xl">Three-Tier AWS Infrastructure</h3>
              <p className="max-w-prose text-sm text-text-muted">
                A modular three-tier AWS application — VPC subnetting, IAM, ALB, DNS and SSL — running EC2 with RDS MySQL, with public and internal ALB segmentation enforced through security groups. Resolved a Terraform security-group dependency cycle by refactoring to <code className="inline-code">aws_security_group_rule</code> and using <code className="inline-code">terraform import</code>, with zero manual state edits.
              </p>
            </article>
            <div className="flex flex-col items-start justify-between gap-6">
              <Tags items={projectStack} />
              <Button variant="outline" asChild>
                <a href="https://github.com/davidprosperisinguzo/terraform-book-review" target="_blank" rel="noopener noreferrer">
                  View on GitHub
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </Card>
        </Section>

        <Section id="certifications" title="Verified, and current.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-2 rounded-lg border border-panel-border bg-panel p-6 transition duration-200 hover:-translate-y-0.5 hover:border-teal focus-visible:border-teal"
                >
                  <span className="text-sm">{cert.name}</span>
                  <span className="text-xs text-text-muted">{cert.issuer}</span>
                  {cert.id && <span className="text-xs text-text-muted">{cert.id}</span>}
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs text-teal group-hover:underline">
                    verify
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens the credential in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="blog" title="Runbooks, not think pieces.">
          <HomeBlogPreview />
          <Button variant="outline" asChild>
            <a href="/blog/">
              <FileText aria-hidden="true" />
              Go to the blog
            </a>
          </Button>
        </Section>

        <Section id="contact" title="Let's talk infrastructure.">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-6">
              <p className="max-w-prose text-sm text-text-muted">
                Open to mid-level DevOps, Cloud, and Platform Engineering roles, remote or hybrid. If you have a pipeline that keeps breaking or a stack that isn't in code yet, that's the conversation I want.
              </p>
              <ul>
                {contacts.map(({ label, value, href, icon }) => (
                  <li key={label} className="border-b border-hairline last:border-0">
                    <a
                      href={href}
                      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="flex min-h-14 items-center gap-4 text-sm transition-colors hover:text-teal"
                    >
                      <span className="shrink-0 text-text-muted">{icon}</span>
                      <span className="hidden w-20 shrink-0 text-text-muted sm:inline">{label}</span>
                      <span className="min-w-0 break-words">{value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Terminal className="min-w-0 self-start">
              <CommandLine>cat availability.tf</CommandLine>
              <OutputLine name="open_to" value={'["devops", "cloud", "platform"]'} />
              <OutputLine name="mode" value={'"remote | hybrid"'} />
              <OutputLine name="timezone" value={'"WAT (UTC+1)"'} />
              <CommandLine />
            </Terminal>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
