import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Braces,
  Code2,
  Download,
  Menu,
  Sparkles,
} from "lucide-react";
import {
  SiCss,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { portfolio } from "@/data/portfolio";
import { FloatingTechBadge } from "@/components/ui/FloatingTechBadge";
import { ElasticGallery } from "@/components/ui/elastic-gallery";
import { LiquidMetalButton } from "@/components/ui/liquid-metal";
import { ContactForm } from "@/components/ContactForm";

const navigation = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

type SkillCredentialDetails = {
  title: string;
  imageSrc: string;
  imageAlt: string;
  url: string;
};

const skillCredentials: Record<string, SkillCredentialDetails> = {
  "HTML & CSS": {
    title: "HTML-CSS Web Designer",
    imageSrc: "/html-css-web-designer.png",
    imageAlt: "HTML CSS Web Designer Credly badge",
    url: "https://www.credly.com/badges/a1fc3ba2-6408-42dc-9371-0a39ab344e59/public_url",
  },
  JavaScript: {
    title: "JavaScript Professional Developer",
    imageSrc: "/javascript-professional-developer.png",
    imageAlt: "JavaScript Professional Developer Credly badge",
    url: "https://www.credly.com/badges/6cb71820-cab2-4658-9736-7fa1fb29ed32/public_url",
  },
};

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
      className={mobile ? "mobile-links" : "desktop-links"}
    >
      {navigation.map(([label, href]) => (
        <a href={href} key={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}

function SkillCredentialPill({
  skill,
  details,
}: {
  skill: string;
  details: SkillCredentialDetails;
}) {
  return (
    <div className="skill-credential">
      <a
        className="skill-pill skill-credential-trigger"
        href={details.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${skill} skill badge, view ${details.title} on Credly`}
      >
        {skill}
      </a>
      <div className="skill-credential-popover">
        <Image
          className="skill-badge-image"
          src={details.imageSrc}
          alt={details.imageAlt}
          width={200}
          height={200}
        />
        <div className="skill-credential-copy">
          <p className="skill-overline">CREDLY BADGE</p>
          <h4>{details.title}</h4>
          <a href={details.url} target="_blank" rel="noreferrer">
            View badge on Credly <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  const content = (
    <>
      <span className="contact-icon">
        <Code2 size={19} aria-hidden="true" />
      </span>
      <span className="contact-copy">
        <span className="contact-label">{label}</span>
        <span className={href ? "contact-value" : "contact-value placeholder"}>
          {value}
        </span>
      </span>
      <ArrowUpRight size={17} className="contact-arrow" aria-hidden="true" />
    </>
  );

  return href ? (
    <a
      className="contact-card glass-card"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {content}
    </a>
  ) : (
    <div className="contact-card glass-card" aria-label={`${label}: add your link`}>
      {content}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-8">
          <a className="brand" href="#home" aria-label={`${portfolio.name}, home`}>
            {portfolio.initials}
            <span>.</span>
          </a>
          <NavigationLinks />
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <details className="mobile-menu">
            <summary aria-label="Toggle navigation menu">
              <Menu size={21} aria-hidden="true" />
              <span>Menu</span>
            </summary>
            <div className="mobile-menu-panel">
              <NavigationLinks mobile />
              <a className="button button-primary mobile-contact" href="#contact">
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </details>
        </div>
      </header>

      <main>
        <section className="hero-section page-section" id="home">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="hero-layout mx-auto grid w-full max-w-7xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="hero-copy-block animate-in">
              <p className="eyebrow hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                U.S. ARMY VETERAN <span className="eyebrow-divider">/</span>{" "}
                SOFTWARE ENGINEER
              </p>
              <h1>
                Thoughtful code.
                <br />
                <span>Purposeful impact.</span>
              </h1>
              <p className="hero-description">
                I&apos;m {portfolio.name} — a U.S. Army veteran building my next
                chapter in software. I&apos;m learning, creating, and bringing a
                service-first mindset to every line of code.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="button button-secondary"
                  href={portfolio.resumePath}
                  download
                >
                  <Download size={16} aria-hidden="true" />
                  Résumé template
                </a>
              </div>
              <a className="scroll-cue" href="#about">
                <span className="scroll-cue-icon">
                  <ArrowDown size={14} aria-hidden="true" />
                </span>
                Scroll to explore
              </a>
            </div>

            <div className="hero-art animate-in animate-in-delay" aria-label="A snapshot of my developer profile">
              <div className="orbit orbit-one" aria-hidden="true" />
              <div className="orbit orbit-two" aria-hidden="true" />
              <div className="profile-card glass-card">
                <div className="profile-card-top">
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="profile-filename">developer.ts</span>
                  <Braces size={16} aria-hidden="true" />
                </div>
                <div className="code-snippet" aria-label="Profile details">
                  <p>
                    <span className="code-purple">const</span>{" "}
                    <span className="code-blue">developer</span> = {"{"}
                  </p>
                  <p className="code-indent">
                    <span className="code-teal">name</span>:{" "}
                    <span className="code-green">&quot;{portfolio.name}&quot;</span>,
                  </p>
                  <p className="code-indent">
                    <span className="code-teal">background</span>:{" "}
                    <span className="code-green">
                      &quot;U.S. Army veteran &amp; Field Specialist Software Technician&quot;,
                    </span>
                  </p>
                  <p className="code-indent">
                    <span className="code-teal">focus</span>: [
                    <span className="code-green">&quot;HTML&quot;</span>,{" "}
                    <span className="code-green">&quot;CSS&quot;</span>,{" "}
                    <span className="code-green">&quot;JavaScript&quot;</span>,{" "}
                    <span className="code-green">&quot;React&quot;</span>],
                  </p>
                  <p className="code-indent">
                    <span className="code-teal">learning</span>: [
                    <span className="code-green">&quot;Python&quot;</span>,{" "}
                    <span className="code-green">&quot;MySQL&quot;</span>],
                  </p>
                  <p className="code-indent">
                    <span className="code-teal">mindset</span>:{" "}
                    <span className="code-green">&quot;learn + build + improve&quot;</span>
                  </p>
                  <p>{"};"}</p>
                  <p className="code-comment">{"// always getting better_"}</p>
                </div>
                <div className="profile-card-bottom">
                  <span className="profile-card-icon">
                    <Sparkles size={15} aria-hidden="true" />
                  </span>
                  <span>Curiosity-driven. Mission-minded.</span>
                  <span className="profile-card-live">IN PROGRESS</span>
                </div>
              </div>
              <div className="hero-tech-badges">
                <FloatingTechBadge
                  technology="html5"
                  label="HTML5"
                  icon={SiHtml5}
                  placement="left-upper"
                />
                <FloatingTechBadge
                  technology="css3"
                  label="CSS3"
                  icon={SiCss}
                  placement="top-left"
                />
                <FloatingTechBadge
                  technology="javascript"
                  label="JavaScript"
                  icon={SiJavascript}
                  placement="left-lower"
                />
                <FloatingTechBadge
                  technology="react"
                  label="React"
                  icon={SiReact}
                  placement="top-right"
                />
                <FloatingTechBadge
                  technology="typescript"
                  label="TypeScript"
                  icon={SiTypescript}
                  placement="right-middle"
                />
                <FloatingTechBadge
                  technology="github"
                  label="GitHub"
                  icon={SiGithub}
                  placement="bottom-right"
                />
              </div>
            </div>
          </div>
          <div className="hero-bottom-line" aria-hidden="true" />
        </section>

        <section className="page-section about-section" id="about">
          <div className="section-grid mx-auto grid w-full max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <SectionHeading eyebrow="A little about me" title="Service shaped. Future focused." />
              <div className="about-portrait">
                <Image
                  src="/jonathan-celis-portrait.png"
                  alt="Jonathan Celis in a black suit"
                  width={768}
                  height={1152}
                  sizes="(max-width: 640px) 65vw, 232px"
                />
              </div>
              <p className="body-copy">
                My time in the U.S. Army shaped how I approach challenges: with
                discipline, accountability, and adaptability. I&apos;m carrying
                that mindset into software development as I build my technical
                foundation and explore what thoughtful technology can do.
              </p>
              <p className="body-copy">
                I enjoy learning by doing, breaking down a problem, and
                improving a solution one step at a time. This portfolio is a
                work in progress, just like the developer behind it.
              </p>
              <LiquidMetalButton
                href="#contact"
                icon={<ArrowRight size={16} aria-hidden="true" />}
                metalConfig={{
                  colorBack: "#3b82f6",
                  colorTint: "#93c5fd",
                }}
              >
                Get to know me
              </LiquidMetalButton>
            </div>
            <div className="about-highlights">
              <article className="highlight-card glass-card">
                <span className="highlight-number">01</span>
                <div>
                  <h3>Mission-minded</h3>
                  <p>Clear goals, steady effort, and care for the details.</p>
                </div>
                <span className="highlight-icon"><BadgeCheck size={19} aria-hidden="true" /></span>
              </article>
              <article className="highlight-card glass-card">
                <span className="highlight-number">02</span>
                <div>
                  <h3>Always learning</h3>
                  <p>Growing through hands-on practice and new challenges.</p>
                </div>
                <span className="highlight-icon"><BookOpen size={19} aria-hidden="true" /></span>
              </article>
              <article className="highlight-card glass-card">
                <span className="highlight-number">03</span>
                <div>
                  <h3>People first</h3>
                  <p>Making the web easier and more welcoming to use.</p>
                </div>
                <span className="highlight-icon"><Sparkles size={19} aria-hidden="true" /></span>
              </article>
            </div>
          </div>
        </section>

        <section className="page-section skills-section" id="skills">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
            <SectionHeading
              eyebrow="My toolbox"
              title="Skills in motion."
              copy="The technologies I work with today, and the ones I’m exploring next."
            />
            <div className="skills-grid grid grid-cols-1 gap-5 md:grid-cols-2">
              <article className="skill-card skill-current glass-card">
                <div className="skill-card-heading">
                  <span className="skill-icon"><Code2 size={20} aria-hidden="true" /></span>
                  <div>
                    <p className="skill-overline">BUILDING WITH</p>
                    <h3>Current skills</h3>
                  </div>
                  <span className="skill-status"><span /> In practice</span>
                </div>
                <div className="skill-list">
                  {portfolio.skills.current.map((skill) => {
                    const credential = skillCredentials[skill];

                    return credential ? (
                      <SkillCredentialPill
                        key={skill}
                        skill={skill}
                        details={credential}
                      />
                    ) : (
                      <span className="skill-pill" key={skill}>{skill}</span>
                    );
                  })}
                </div>
              </article>
              <article className="skill-card skill-learning glass-card">
                <div className="skill-card-heading">
                  <span className="skill-icon"><BookOpen size={20} aria-hidden="true" /></span>
                  <div>
                    <p className="skill-overline">ON MY LEARNING PATH</p>
                    <h3>Currently learning</h3>
                  </div>
                  <span className="skill-status learning-status"><span /> Exploring</span>
                </div>
                <div className="skill-list">
                  {portfolio.skills.learning.map((skill) => (
                    <span className="skill-pill learning-pill" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="page-section projects-section" id="projects">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
            <div className="projects-heading-row">
              <SectionHeading
                eyebrow="Selected work"
                title="Projects & experiments."
                copy="A home for real projects, with source code and live demos when available."
              />
              {portfolio.githubUrl ? (
                <a className="button button-secondary github-cta" href={portfolio.githubUrl} target="_blank" rel="noreferrer">
                  <Code2 size={17} aria-hidden="true" /> GitHub profile
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : null}
            </div>
            {portfolio.projects.length ? (
              <div className="projects-grid grid grid-cols-1 gap-5 md:grid-cols-2">
                {portfolio.projects.map((project, index) => (
                  <article className="project-card glass-card" key={`${project.title}-${index}`}>
                    <div className={`project-visual project-visual-${index % 2 + 1}`} aria-hidden="true">
                      <div className="project-visual-orb" />
                      <div className="project-browser">
                        <div className="project-browser-bar"><span /><span /><span /></div>
                        <div className="project-browser-content">
                          <span className="project-browser-line short" />
                          <span className="project-browser-line" />
                          <span className="project-browser-block" />
                        </div>
                      </div>
                      <span className="project-index">0{index + 1}</span>
                    </div>
                    <div className="project-content">
                      <p className="project-category">{project.category}</p>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      <div className="project-tags">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                      <div className="project-actions">
                        {project.githubUrl ? (
                          <a href={project.githubUrl} target="_blank" rel="noreferrer">
                            <Code2 size={15} aria-hidden="true" /> Source code
                          </a>
                        ) : (
                          <span className="project-link-placeholder"><Code2 size={15} aria-hidden="true" /> Add GitHub URL</span>
                        )}
                        {project.liveUrl ? (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer">
                            Live demo <ArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="project-link-placeholder"><ArrowUpRight size={15} aria-hidden="true" /> Add live demo</span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="projects-empty glass-card">
                <div className="empty-project-art" aria-hidden="true">
                  <span className="empty-project-ring ring-one" />
                  <span className="empty-project-ring ring-two" />
                  <span className="empty-project-icon"><Code2 size={30} /></span>
                  <span className="empty-project-spark spark-one">✳</span>
                  <span className="empty-project-spark spark-two">✳</span>
                </div>
                <div className="empty-project-copy">
                  <p className="project-category">THE NEXT CHAPTER</p>
                  <h3>Good work deserves to be shown.</h3>
                  <p>
                    No projects have been added yet. When you&apos;re ready,
                    showcase completed work here with a GitHub repository and a
                    live demo—no sample projects or credentials are made up.
                  </p>
                  <span className="data-hint"><Braces size={15} aria-hidden="true" /> Add projects in <code>src/data/portfolio.ts</code></span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="page-section credentials-section" id="experience">
          <div className="credentials-grid mx-auto grid w-full max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="The road so far"
                title="Experience."
                copy="A little context behind the person and the work."
              />
              <div className="timeline">
                <span className="timeline-line" aria-hidden="true" />
                <article className="timeline-entry glass-card">
                  <span className="timeline-dot" aria-hidden="true" />
                  <p className="timeline-period">{portfolio.experience.period}</p>
                  <h3>{portfolio.experience.title}</h3>
                  <p className="timeline-organization">{portfolio.experience.organization}</p>
                  <p className="timeline-description">
                    {portfolio.experience.description}
                  </p>
                </article>
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Learning milestones"
                title="Certifications."
                copy="Select a credential to view its certificate."
              />
              {portfolio.certifications.length ? (
                <ElasticGallery
                  items={portfolio.certifications.map((certification, index) => ({
                    id: String(index + 1).padStart(2, "0"),
                    title: certification.name,
                    category: "COITB Certification",
                    href: certification.filePath,
                    src: certification.previewPath,
                    alt: `${certification.name} certificate for Jonathan Celis`,
                  }))}
                />
              ) : (
                <div className="certification-empty glass-card">
                  <span className="certification-icon"><BadgeCheck size={20} aria-hidden="true" /></span>
                  <div>
                    <h3>Additional certifications</h3>
                    <p>
                      The HTML-CSS Web Designer and JavaScript Professional Developer
                      badges are attached to their current skills. Add any other
                      earned credentials here.
                    </p>
                    <span className="data-hint"><Braces size={15} aria-hidden="true" /> Add details in <code>src/data/portfolio.ts</code></span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="page-section contact-section" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-inner mx-auto w-full max-w-7xl px-6 sm:px-8">
            <div className="contact-heading">
              <p className="eyebrow">Over to you</p>
              <h2>Let&apos;s make something <span>meaningful.</span></h2>
              <p>
                Have an opportunity, a project idea, or just want to connect?
                I&apos;d be glad to hear from you.
              </p>
            </div>
            <div className="contact-grid grid grid-cols-1 gap-4 md:grid-cols-3">
              <ContactForm />
              <ContactCard
                label="LinkedIn"
                value={portfolio.linkedinUrl ? "Connect with me" : "Add your LinkedIn URL"}
                href={portfolio.linkedinUrl}
              />
              <ContactCard
                label="GitHub"
                value={portfolio.githubUrl ? "Explore my repositories" : "Add your GitHub URL"}
                href={portfolio.githubUrl}
              />
            </div>
            <div className="contact-bottom">
              <span>Open to a good conversation.</span>
              <a href="#home">
                Back to top <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-8">
          <a className="brand footer-brand" href="#home" aria-label={`${portfolio.name}, home`}>
            {portfolio.initials}<span>.</span>
          </a>
          <p>Designed with intention <span aria-hidden="true">·</span> Built to keep growing</p>
          <span className="footer-year">© {portfolio.name}</span>
        </div>
      </footer>
    </>
  );
}
