import HomeBlogPreview from "../components/HomeBlogPreview.jsx";
import SiteNav from "../components/SiteNav.jsx";

export default function HomeMarkup({ cvUrl, headshotUrl }) {
  return (
    <>
      <SiteNav />
<main id="main">
  <section id="hero">
    <div className="hero-inner">
      <div>
        <img className="hero-avatar" src={headshotUrl} width="512" height="512" alt="Portrait of David Prosper Isinguzo" />
        <p className="hero-eyebrow"> Cloud DevOps Engineer · Lagos, Nigeria · Remote-first </p>
        <h1 className="hero-name">David Prosper<br />Isinguzo</h1>
        <p className="hero-title"> If it can't be reviewed in a pull request, it isn't solved yet. </p>
        <p className="hero-desc"> I design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS — and build the CI/CD pipelines that ship it with security gates on every push. I work where infrastructure automation meets platform reliability: finding the manual step, deleting it, and writing down what broke so it doesn't break twice. </p>
        <div className="hero-ctas"> <a href="#contact" className="btn-primary">Contact me</a> <a href={cvUrl} className="btn-secondary" download="David-Prosper-Isinguzo-CV.pdf">Download CV</a> <a href="blog/" className="btn-secondary">Read the blog</a> <a href="#projects" className="btn-secondary">Projects</a> </div>
        <div className="hero-badges"> <span className="hero-badge">KCNA — CNCF, valid to 2028</span> <span className="hero-badge">The Linux Foundation — LFS250 · LFS158 · LFC102</span> </div>
      </div>
      <div className="terminal reveal">
        <div className="terminal-bar" aria-hidden="true"> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-path">~/davidops</span> </div>
        <pre className="terminal-body"><code><span className="t-line"><span className="t-prompt">$</span> <span className="t-cmd">terraform output</span></span>
<span className="t-line"><span className="t-key">role</span>     = <span className="t-val">"cloud-devops-engineer"</span></span>
<span className="t-line"><span className="t-dot" aria-hidden="true">●</span><span className="t-key">status</span>   = <span className="t-val">"operational"</span></span>
<span className="t-line"><span className="t-key">location</span> = <span className="t-val">"lagos-ng · remote-first"</span></span>
<span className="t-line"><span className="t-prompt">$</span> <span className="t-cursor"></span></span></code></pre>
      </div>
    </div>
  </section>
  <hr className="section-divider" />
  <section id="about">
    <div className="reveal">
      <p className="section-label">about</p>
      <h2 className="section-title"> Infrastructure as code.<br />Reliability as habit. </h2>
    </div>
    <div className="about-grid reveal">
      <div className="about-text">
        <section className="about-block">
          <h3 className="about-block-title">Who I am</h3>
          <p> I'm a DevOps engineer with production experience designing and operating cloud infrastructure across AWS and Azure. My work sits at the intersection of infrastructure automation, CI/CD engineering, and platform reliability — building systems that are repeatable, auditable, and safe to deploy on a Friday. </p>
        </section>
        <section className="about-block">
          <h3 className="about-block-title">What I do</h3>
          <ul className="about-points">
            <li> Design and operate cloud infrastructure on AWS and Azure — modular Terraform, Ansible, and Kubernetes on EKS. </li>
            <li> Build the CI/CD pipelines that ship it, with security gates on every push. </li>
            <li> Structure Terraform modules and write Ansible roles so an environment can be rebuilt from scratch, not repaired by hand. </li>
            <li> Run containerised workloads with Prometheus and Grafana in front of them, so failures are visible before users report them. </li>
            <li> Diagnose production incidents and write the fix up as a runbook the team can reuse. </li>
          </ul>
        </section>
        <section className="about-block">
          <h3 className="about-block-title">What I care about</h3>
          <ul className="about-principles">
            <li> If a change can't be expressed as code, reviewed in a pull request, and deployed repeatably, it isn't solved yet. </li>
            <li> Green pipelines don't always tell the full story — a successful run and a working system are two different claims. </li>
            <li> Find the manual step and delete it, then write down what broke so it doesn't break twice. </li>
          </ul>
        </section>
      </div>
      <dl className="about-facts">
        <div className="about-fact">
          <dt>based in</dt>
          <dd>Lagos, Nigeria</dd>
        </div>
        <div className="about-fact">
          <dt>working</dt>
          <dd>Remote or hybrid</dd>
        </div>
        <div className="about-fact">
          <dt>focus</dt>
          <dd>DevOps · Cloud · Platform</dd>
        </div>
        <div className="about-fact">
          <dt>education</dt>
          <dd>B.Sc Computer Science, University of the People (2026–2029)</dd>
        </div>
        <div className="about-fact">
          <dt>core stack</dt>
          <dd>AWS · Terraform · Kubernetes · GitHub Actions · Linux</dd>
        </div>
      </dl>
    </div>
  </section>
  <hr className="section-divider" />
  <section id="experience">
    <div className="reveal">
      <p className="section-label">experience</p>
      <h2 className="section-title">Where I've shipped.</h2>
    </div>
    <div className="timeline reveal">
      <article className="timeline-item">
        <p className="timeline-date">Jan 2026 – Jun 2026</p>
        <h3 className="timeline-role">DevOps Engineer</h3>
        <p className="timeline-org"> The CloudAdvisory Oy · Helsinki, Finland (Remote) </p>
        <ul className="timeline-points">
          <li> Provisioned multi-environment AWS infrastructure (VPC, EKS, RDS, ECR, IAM/IRSA, Route53, ACM) with modular Terraform and Ansible on an S3 remote backend with DynamoDB locking, cutting new environment provisioning from several days to under 30 minutes. </li>
          <li> Isolated shared state in a bootstrap module so a <code>terraform destroy</code> on dev or prod could not wipe the backend. </li>
          <li> Designed and maintained GitHub Actions CI/CD pipelines — Semgrep SAST, Maven tests, Docker builds, Trivy scans with a hard fail on HIGH/CRITICAL CVEs, and Helm deploys — with branch-based routing to dev and production. </li>
          <li> Authored Kubernetes manifests and Helm charts for 9 Spring Boot microservices (Deployments, Services, NetworkPolicies, PDBs, per-environment HPAs) across isolated dev and prod environments on Amazon EKS. </li>
          <li> Deployed Prometheus and Grafana via kube-prometheus-stack, giving the team real-time visibility across 30+ Kubernetes workloads and exposing dashboards through ALB Ingress with ACM wildcard TLS and external-dns against a Route53 hosted zone. </li>
          <li> Migrated 20+ application secrets to AWS Secrets Manager via External Secrets Operator and IRSA, eliminating plaintext credential exposure, and remediated HIGH/CRITICAL CVEs across Tomcat, Netty, Spring Cloud Config, Spring AI, and MCP Core. </li>
          <li> Diagnosed CrashLoopBackOff and init-container failures by tracing pod events and tuning liveness/readiness probes, timeouts, and startup ordering — resolving production incidents without escalation. </li>
          <li> Wrote Python and Bash automation for provisioning, secret rotation, and pipeline tooling, and enforced a feature→dev→main Git flow with PR-gated Trivy/Checkov scanning and Terraform plan output auto-posted to every PR. </li>
        </ul>
      </article>
    </div>
  </section>
  <hr className="section-divider" />
  <section id="skills">
    <div className="reveal">
      <p className="section-label">skills</p>
      <h2 className="section-title">The working stack.</h2>
    </div>
    <div className="skills-grid reveal">
      <div className="skill-group">
        <h3>cloud</h3>
        <ul className="skill-list">
          <li>AWS</li>
          <li>EC2</li>
          <li>VPC</li>
          <li>EKS</li>
          <li>RDS</li>
          <li>ECR</li>
          <li>S3</li>
          <li>IAM / IRSA</li>
          <li>Route53</li>
          <li>ACM</li>
          <li>CloudWatch</li>
          <li>Azure</li>
        </ul>
      </div>
      <div className="skill-group">
        <h3>infrastructure as code</h3>
        <ul className="skill-list">
          <li>Terraform</li>
          <li>Remote state / S3 backend</li>
          <li>DynamoDB locking</li>
          <li>Ansible</li>
        </ul>
      </div>
      <div className="skill-group">
        <h3>containers &amp; orchestration</h3>
        <ul className="skill-list">
          <li>Docker</li>
          <li>Docker Compose</li>
          <li>Kubernetes</li>
          <li>Helm</li>
          <li>External Secrets Operator</li>
        </ul>
      </div>
      <div className="skill-group">
        <h3>ci/cd</h3>
        <ul className="skill-list">
          <li>GitHub Actions</li>
          <li>OIDC</li>
          <li>Semgrep</li>
          <li>Trivy</li>
          <li>Checkov</li>
          <li>Azure DevOps Pipelines</li>
        </ul>
      </div>
      <div className="skill-group">
        <h3>observability</h3>
        <ul className="skill-list">
          <li>Prometheus</li>
          <li>Grafana</li>
          <li>kube-prometheus-stack</li>
          <li>CloudWatch</li>
        </ul>
      </div>
      <div className="skill-group">
        <h3>platform &amp; languages</h3>
        <ul className="skill-list">
          <li>Ubuntu Linux</li>
          <li>Bash</li>
          <li>Python</li>
          <li>JavaScript / TypeScript</li>
          <li>YAML</li>
          <li>Nginx</li>
          <li>external-dns</li>
          <li>PostgreSQL</li>
          <li>MySQL</li>
          <li>MongoDB</li>
          <li>Git</li>
        </ul>
      </div>
    </div>
  </section>
  <hr className="section-divider" />
  <section id="projects">
    <div className="reveal">
      <p className="section-label">projects</p>
      <h2 className="section-title">Built and shipped.</h2>
    </div>
    <div className="projects-grid is-single reveal">
      <article className="project-card">
        <p className="project-role">AWS · Terraform</p>
        <h3 className="project-title">Three-Tier AWS Infrastructure</h3>
        <p className="project-desc"> A modular three-tier AWS application — VPC subnetting, IAM, ALB, DNS and SSL — running EC2 with RDS MySQL, with public and internal ALB segmentation enforced through security groups. Resolved a Terraform security-group dependency cycle by refactoring to <code>aws_security_group_rule</code> and using <code>terraform import</code>, with zero manual state edits. </p>
        <ul className="project-stack">
          <li>Terraform</li>
          <li>VPC</li>
          <li>EC2</li>
          <li>RDS MySQL</li>
          <li>ALB</li>
          <li>IAM</li>
          <li>ACM</li>
        </ul>
        <a className="project-link" href="https://github.com/davidprosperisinguzo/terraform-book-review" rel="noopener noreferrer" target="_blank">View on GitHub →</a>
      </article>
    </div>
  </section>
  <hr className="section-divider" />
  <section id="certifications">
    <div className="reveal">
      <p className="section-label">certifications</p>
      <h2 className="section-title">Verified, and current.</h2>
    </div>
    <ul className="certs-list reveal">
      <li> <a className="cert-item" href="https://www.credly.com/badges/e365e142-f2ce-46c0-93b2-4c4880840442/linked_in_profile" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">KCNA: Kubernetes and Cloud Native Associate</p>
          <p className="cert-issuer">CNCF · valid through 2028</p>
          <p className="cert-id">ID LF-899tjdhc6l</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://www.credly.com/badges/b151c4f5-59b9-469e-b1b4-1c2ee0c0c422/linked_in_profile" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">LFS250: Kubernetes and Cloud Native Essentials</p>
          <p className="cert-issuer">The Linux Foundation</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://www.credly.com/badges/5fa47387-f524-4b88-8859-454efac079d0/linked_in_profile" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">LFS158: Introduction to Kubernetes</p>
          <p className="cert-issuer">The Linux Foundation</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://www.credly.com/badges/a4f9f847-fe01-47f6-b0d8-9782007a081f/linked_in_profile" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">LFC102: Inclusive Open Source Community Orientation</p>
          <p className="cert-issuer">The Linux Foundation · issued Aug 2026</p>
          <p className="cert-id">ID LF-c8s2423863</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://co-curricular-events.uopeople.edu/credentials/74291b86-de5b-4483-ad38-bfcccc10fcd9" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">Emotional Intelligence in Teamwork: Strengthening Workplace Relationships</p>
          <p className="cert-issuer">University of the People · issued Aug 2026</p>
          <p className="cert-id">ID 74291b86-de5b-4483-ad38-bfcccc10fcd9</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://www.udemy.com/certificate/UC-73090954-b8de-4bd4-bcf5-3f1507f995a2/" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">DevOps for Beginners: Docker, Kubernetes, AWS &amp; Azure + 4 Projects</p>
          <p className="cert-issuer">Udemy</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
      <li> <a className="cert-item" href="https://verify.skilljar.com/c/mbvim94eh2bf" target="_blank" rel="noopener noreferrer">
          <p className="cert-name">Claude 101</p>
          <p className="cert-issuer">Anthropic</p>
          <span className="cert-verify" aria-hidden="true">↗ verify</span>
          <span className="visually-hidden">(opens the credential in a new tab)</span>
        </a> </li>
    </ul>
  </section>
  <hr className="section-divider" />
  <section id="blog">
    <div className="reveal">
      <p className="section-label">blog</p>
      <h2 className="section-title">Runbooks, not think pieces.</h2>
    </div>
    <div className="blog-previews reveal">
      <HomeBlogPreview />
    </div>
    <p className="section-cta"> <a href="blog/" className="btn-secondary">Go to the blog</a> </p>
  </section>
  <hr className="section-divider" />
  <section id="contact">
    <div className="reveal">
      <p className="section-label">contact</p>
      <h2 className="section-title">Let's talk infrastructure.</h2>
    </div>
    <div className="contact-grid reveal">
      <div>
        <p className="contact-text"> Open to mid-level DevOps, Cloud, and Platform Engineering roles, remote or hybrid. If you have a pipeline that keeps breaking or a stack that isn't in code yet, that's the conversation I want. </p>
        <ul className="contact-links">
          <li> <a href="mailto:davidprosperisinguzo@gmail.com"> <span className="contact-key">email</span> davidprosperisinguzo@gmail.com </a> </li>
          <li> <a href="https://github.com/davidprosperisinguzo" rel="noopener noreferrer" target="_blank"> <span className="contact-key">github</span> davidprosperisinguzo </a> </li>
          <li> <a href="https://linkedin.com/in/davidpisinguzo" rel="noopener noreferrer" target="_blank"> <span className="contact-key">linkedin</span> davidpisinguzo </a> </li>
        </ul>
      </div>
      <div className="terminal">
        <div className="terminal-bar" aria-hidden="true"> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-dot"></span> <span className="terminal-path">~/davidops</span> </div>
        <pre className="terminal-body" aria-hidden="true"><code><span className="t-line"><span className="t-prompt">$</span> <span className="t-cmd">cat availability.tf</span></span>
<span className="t-line"><span className="t-key">open_to</span>  = <span className="t-val">["devops", "cloud", "platform"]</span></span>
<span className="t-line"><span className="t-key">mode</span>     = <span className="t-val">"remote | hybrid"</span></span>
<span className="t-line"><span className="t-key">timezone</span> = <span className="t-val">"WAT (UTC+1)"</span></span>
<span className="t-line"><span className="t-prompt">$</span> <span className="t-cursor"></span></span></code></pre>
      </div>
    </div>
  </section>
</main>
 
<footer>
  <p className="footer-copy">© 2026 David Prosper Isinguzo</p>
  <p className="footer-tagline"> provisioned with <span>terraform</span> · served by <span>s3</span> and <span>cloudfront</span> </p>
</footer>
 
 
    </>
  );
}
