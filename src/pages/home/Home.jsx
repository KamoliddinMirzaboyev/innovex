import React, { useEffect, useMemo, useState } from "react";
import "./Home.css";
import { Tab, Tabs } from "@mui/material";
import {
  LuExternalLink,
  LuGithub,
  LuLayers,
  LuCode,
  LuCpu,
  LuDatabase,
  LuShieldCheck,
  LuSparkles,
  LuSend,
  LuWorkflow,
} from "react-icons/lu";
import { HiOutlineMail } from "react-icons/hi";
import {
  FaPython,
  FaReact,
  FaDocker,
  FaGithub,
  FaTelegramPlane,
  FaDatabase,
  FaServer,
  FaCode,
  FaBolt,
} from "react-icons/fa";
import {
  SiDjango,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiPostgresql,
  SiSupabase,
  SiRedis,
  SiFastapi,
  SiVite,
  SiFigma,
  SiDocker,
  SiNginx,
} from "react-icons/si";
import { fetchProjects } from "../../lib/projects";
import { fetchSiteContent } from "../../lib/siteContent";
import { useLang } from "../../i18n/LanguageContext";
import { useTheme } from "../../theme/ThemeContext";
import {
  EMAIL,
  GITHUB_HANDLE,
  GITHUB_URL,
  PHONE,
  PHONE_DISPLAY,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
  TELEGRAM_URL,
} from "../../lib/constants";
import { Link } from "react-router-dom";
import ContactForm from "../../components/contact/ContactForm";
import Glass from "../../components/ui/Glass";
import "../../components/ui/Glass.css";
import { PortfolioSkeleton } from "../../components/ui/Skeleton";
import Seo from "../../components/seo/Seo";
import { organizationJsonLd, websiteJsonLd } from "../../lib/seo";

/** Texnologiyalar ro'yxati */
const techCategories = [
  {
    key: "backend",
    title: "Backend & Core",
    icon: FaServer,
    items: [
      { name: "Python", Icon: SiPython, color: "#3776AB", tag: "Core" },
      { name: "Django", Icon: SiDjango, color: "#092E20", tag: "Web Framework" },
      { name: "Django REST", Icon: SiDjango, color: "#A30000", tag: "API Engine" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688", tag: "High Load" },
      { name: "Celery / Redis", Icon: SiRedis, color: "#FF4438", tag: "Queue & Cache" },
    ],
  },
  {
    key: "frontend",
    title: "Frontend & UI/UX",
    icon: FaCode,
    items: [
      { name: "React 19", Icon: SiReact, color: "#61DAFB", tag: "UI Library" },
      { name: "Next.js 15", Icon: SiNextdotjs, color: "#0F172A", tag: "SSR / App Router" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6", tag: "Type Safety" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4", tag: "Utility Styling" },
      { name: "Vite", Icon: SiVite, color: "#646CFF", tag: "Fast Bundler" },
    ],
  },
  {
    key: "database",
    title: "Database & Cloud",
    icon: FaDatabase,
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1", tag: "Relational DB" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E", tag: "Auth & DB" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED", tag: "Containers" },
      { name: "Nginx", Icon: SiNginx, color: "#009639", tag: "Web Server" },
      { name: "Redis", Icon: SiRedis, color: "#DC382D", tag: "In-Memory Cache" },
    ],
  },
  {
    key: "tools",
    title: "DevOps & Standards",
    icon: LuWorkflow,
    items: [
      { name: "Git & GitHub", Icon: FaGithub, color: "#F05032", tag: "Version Control" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E", tag: "UI/UX Prototyping" },
      { name: "CI / CD", Icon: FaBolt, color: "#EAB308", tag: "Automation" },
      { name: "REST & WebSockets", Icon: LuLayers, color: "#8B5CF6", tag: "Protocols" },
      { name: "Clean Architecture", Icon: LuShieldCheck, color: "#10B981", tag: "Best Practices" },
    ],
  },
];

function Home() {
  const { t, locale } = useLang();
  const { isDark } = useTheme();
  const [portfolioDB, setPortfolioDB] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [site, setSite] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setProjectsLoading(true);
      const [list, content] = await Promise.all([
        fetchProjects(),
        fetchSiteContent(),
      ]);
      if (!cancelled) {
        setPortfolioDB(list);
        setSite(content);
        setProjectsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const hero = site?.hero || t.hero;
  const about = site?.about || t.about;
  const profile = site?.profile || {
    name: "INNOVEX TEAM",
    initials: "IX",
    role: "Full-Stack Web, Django/Python & Mobile Engineering",
    tags: ["Toshkent / Farg'ona", "O'zbekiston", t.about?.available || "Mavjud"],
  };
  const servicesBlock = site?.services || t.services;
  const teamBlock = site?.team || t.team;
  const experienceBlock = site?.experience || t.experience;
  const portfolioMeta = site?.portfolio_meta || t.portfolio;
  const contactMeta = site?.contact_meta || t.contact;

  const heroStats =
    hero.stats?.length > 0
      ? hero.stats
      : [
          { n: "3+", l: t.hero.statExp },
          { n: "15+", l: t.hero.statProjects },
          { n: "99%", l: t.hero.statSatisfaction },
          { n: "12+", l: t.hero.statStack },
        ];

  const categoryTabs = useMemo(() => {
    const rawCategories = portfolioDB
      .map((p) => String(p.category || "").trim().toLowerCase())
      .filter(Boolean);
    const unique = Array.from(new Set(["all", ...rawCategories]));
    return unique;
  }, [portfolioDB]);

  const categoryLabel = (cat) => {
    if (cat === "all") return t.portfolio.all || "Barchasi";
    const labels = t.portfolio || {};
    if (labels[cat]) return labels[cat];
    return cat
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return portfolioDB;
    return portfolioDB.filter(
      (item) =>
        String(item.category || "").trim().toLowerCase() ===
        String(activeCategory).trim().toLowerCase()
    );
  }, [portfolioDB, activeCategory]);

  return (
    <div className="homePage" key={locale}>
      <Seo
        title={SITE_TITLE}
        description={SITE_DESCRIPTION}
        path="/"
        keywords={SITE_KEYWORDS}
        jsonLd={[organizationJsonLd(), websiteJsonLd()]}
      />

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="container hero-inner">
          <div className="condition">
            <span className="pulse-dot" />
            <p>{hero.badge}</p>
          </div>

          <div className="hero-logo-container">
            <img
              src={isDark ? "/innovex-logo-dark.png" : "/innovex-logo-light.png"}
              alt="INNOVEX"
              className="hero-logo-img"
            />
          </div>

          <h2 className="jobName">{hero.job}</h2>

          <p className="litlleInfo">{hero.info}</p>

          {/* Quick Tech Highlights Badge Row */}
          <div className="hero-tech-pills">
            <span className="tech-pill"><SiPython /> Python</span>
            <span className="tech-pill"><SiDjango /> Django</span>
            <span className="tech-pill"><SiReact /> React</span>
            <span className="tech-pill"><SiNextdotjs /> Next.js</span>
            <span className="tech-pill"><SiTypescript /> TypeScript</span>
            <span className="tech-pill"><SiTailwindcss /> Tailwind</span>
            <span className="tech-pill"><SiSupabase /> Supabase</span>
            <span className="tech-pill"><SiPostgresql /> PostgreSQL</span>
          </div>

          <div className="heroBtns">
            <a href="#portfolio" className="heroBtn heroBtn-primary">
              {hero.projectsBtn || t.hero.projectsBtn}{" "}
              <i className="fas fa-arrow-right" />
            </a>
            <a href="#contact" className="heroBtn heroBtn-secondary">
              {hero.contactBtn || t.hero.contactBtn}{" "}
              <LuSend />
            </a>
          </div>

          <div className="hero-stats">
            {heroStats.map((s, i) => (
              <div key={`${s.n}-${s.l}-${i}`} className="stat-chip">
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        {/* SERVICES SECTION */}
        <section id="services" className="servicesSection">
          <div className="container">
            <div className="condition">
              <p>{servicesBlock.badge || t.services.badge}</p>
            </div>

            <h2 className="sectionTitle">{servicesBlock.title || t.services.title}</h2>
            <p className="sectionLead">{servicesBlock.lead || t.services.lead}</p>

            <div className="servicesGrid">
              {(servicesBlock.items || t.services.items || []).map((srv, idx) => (
                <div key={srv.title} className="service-card-cell">
                  <Glass className="service-card" borderRadius={16}>
                    <div className="service-card-inner">
                      <div className="service-icon-badge">
                        {idx === 0 && <LuCode />}
                        {idx === 1 && <FaServer />}
                        {idx === 2 && <LuLayers />}
                        {idx === 3 && <FaBolt />}
                        {idx === 4 && <SiFigma />}
                        {idx === 5 && <SiSupabase />}
                      </div>
                      <h3>{srv.title}</h3>
                      <p>{srv.desc}</p>
                    </div>
                  </Glass>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section id="tech-stack" className="techStackSection">
          <div className="container">
            <div className="condition">
              <p>{t.techStack.badge}</p>
            </div>

            <h2 className="sectionTitle">{t.techStack.title}</h2>
            <p className="sectionLead">{t.techStack.lead}</p>

            <div className="techStackGrid">
              {techCategories.map((cat) => {
                const CatIcon = cat.icon;
                return (
                  <div key={cat.key} className="techCategoryCard">
                    <Glass className="tech-card-glass" borderRadius={16}>
                      <div className="techCategoryInner">
                        <div className="techCategoryHeader">
                          <div className="techCategoryIcon">
                            <CatIcon />
                          </div>
                          <h3>{cat.title}</h3>
                        </div>

                        <div className="techItemsList">
                          {cat.items.map((it) => {
                            const ItemIcon = it.Icon;
                            return (
                              <div className="techItemRow" key={it.name}>
                                <div className="techItemLeft">
                                  <span className="techItemIcon" style={{ color: it.color }}>
                                    <ItemIcon />
                                  </span>
                                  <span className="techItemName">{it.name}</span>
                                </div>
                                <span className="techItemTag">{it.tag}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </Glass>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="aboutSection" className="aboutSection">
          <div className="container about-grid">
            <div className="about-visual">
              <Glass className="about-card-glass" borderRadius={16}>
                <div className="about-card about-card-inner">
                  <div className="about-brand-logo">
                    <img
                      src={isDark ? "/innovex-logo-dark.png" : "/innovex-logo-light.png"}
                      alt="INNOVEX TEAM"
                    />
                  </div>
                  <h3>{profile.name || "INNOVEX TEAM"}</h3>
                  <p className="about-role-tag">{profile.role}</p>
                  <div className="about-tags">
                    {(profile.tags || []).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </Glass>
            </div>

            <div className="about-content">
              <div className="condition">
                <p>{about.badge || t.about.badge}</p>
              </div>

              <h2 className="sectionTitle left-align">{about.title || t.about.title}</h2>

              <p className="infoText">{about.p1 || t.about.p1}</p>
              <p className="infoText">{about.p2 || t.about.p2}</p>

              <div className="about-highlights-grid">
                {(about.highlights || t.about.highlights || []).map((hl) => (
                  <div key={hl.title} className="highlight-card">
                    <h4>
                      <LuSparkles className="highlight-icon" /> {hl.title}
                    </h4>
                    <p>{hl.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TEAM MEMBERS SECTION */}
        <section id="team" className="teamSection">
          <div className="container">
            <div className="condition">
              <p>{teamBlock.badge || t.team.badge}</p>
            </div>

            <h2 className="sectionTitle">{teamBlock.title || t.team.title}</h2>
            <p className="sectionLead">{teamBlock.lead || t.team.lead}</p>

            <div className="teamGrid">
              {(teamBlock.members || t.team.members || []).map((member) => (
                <div key={member.name} className="team-card-cell">
                  <Glass className="team-card-glass" borderRadius={16}>
                    <div className="team-card-inner">
                      <div className="team-avatar-badge">
                        <span>{member.name.slice(0, 2).toUpperCase()}</span>
                      </div>
                      <h3>{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-skills">{member.skills}</p>
                      <p className="team-bio">{member.bio}</p>

                      <div className="team-social-links">
                        {member.github && (
                          <a
                            href={member.github}
                            target="_blank"
                            rel="noreferrer"
                            className="team-icon-link"
                            aria-label="GitHub"
                          >
                            <LuGithub />
                          </a>
                        )}
                        {member.telegram && (
                          <a
                            href={member.telegram}
                            target="_blank"
                            rel="noreferrer"
                            className="team-icon-link"
                            aria-label="Telegram"
                          >
                            <FaTelegramPlane />
                          </a>
                        )}
                      </div>
                    </div>
                  </Glass>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE / MILESTONES SECTION */}
        <section id="experience" className="experienceSection">
          <div className="container">
            <div className="condition">
              <p>{experienceBlock.badge || t.experience.badge}</p>
            </div>

            <h2 className="sectionTitle">{experienceBlock.title || t.experience.title}</h2>

            <div className="timeline">
              <div className="timeline-line" />
              {(experienceBlock.items || []).map((exp, i) => (
                <article
                  key={`${exp.role}-${i}`}
                  className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}
                >
                  <div className="timeline-dot" />
                  <Glass className="timeline-card-glass" borderRadius={16}>
                    <div className="timeline-card">
                      <span className="timeline-period">{exp.period}</span>
                      <h3>{exp.role}</h3>
                      {exp.company ? <p className="company">{exp.company}</p> : null}
                      <ul>
                        {exp.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </Glass>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO / CASE STUDIES SECTION */}
        <section id="portfolio" className="portfolioSection">
          <div className="container">
            <div className="condition">
              <p>{portfolioMeta.badge || t.portfolio.badge}</p>
            </div>

            <h2 className="sectionTitle">{portfolioMeta.title || t.portfolio.title}</h2>
            <p className="projectInfo lead">{portfolioMeta.lead || t.portfolio.lead}</p>

            <div className="tabs-wrap">
              <Tabs
                value={categoryTabs.includes(activeCategory) ? activeCategory : "all"}
                onChange={(_, v) => setActiveCategory(v)}
                centered
                variant="scrollable"
                scrollButtons="auto"
              >
                {categoryTabs.map((cat) => (
                  <Tab key={cat} label={categoryLabel(cat)} value={cat} />
                ))}
              </Tabs>
            </div>

            <div className="porfolioBlock">
              {projectsLoading && <PortfolioSkeleton count={3} />}
              {!projectsLoading && filteredProjects.length === 0 && (
                <p className="projectInfo lead" style={{ width: "100%" }}>
                  {t.portfolio.empty}
                </p>
              )}
              {!projectsLoading &&
                filteredProjects.map((item) => (
                  <div key={item.id} className="portfolio-cell">
                    <Glass className="portfolio-card-glass" borderRadius={16}>
                      <article className="portfolioBox portfolioBox-inner">
                        <Link
                          to={`/project/${item.slug || item.id}`}
                          className="projectImg projectImg-link"
                        >
                          <img
                            src={item.img || ""}
                            alt={item.name}
                            loading="lazy"
                          />
                        </Link>
                        <div className="projectData">
                          <h2 className="projectName">
                            <Link to={`/project/${item.slug || item.id}`}>
                              {item.name}
                            </Link>
                            {item.for_sale && (
                              <span className="sale-pill">Tayyor yechim</span>
                            )}
                          </h2>
                          <p className="projectInfo">{item.info}</p>
                          <div className="technologies">
                            {(item.tech || []).map((tech, ti) => {
                              const label =
                                typeof tech === "string" ? tech : tech?.name;
                              const key =
                                typeof tech === "string"
                                  ? `${tech}-${ti}`
                                  : tech?.id ?? ti;
                              return (
                                <div className="techItem" key={key}>
                                  <p>{label}</p>
                                </div>
                              );
                            })}
                          </div>
                          <div className="source">
                            <Link
                              to={`/project/${item.slug || item.id}`}
                              className="project-detail-link"
                            >
                              {t.projectPage.details}
                            </Link>
                            {item.live && (
                              <a
                                href={item.live}
                                target="_blank"
                                rel="noreferrer"
                                className="liveLink"
                              >
                                <LuExternalLink />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </Glass>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contactSection">
          <div className="container">
            <div className="condition">
              <p>{contactMeta.badge || t.contact.badge}</p>
            </div>

            <h2 className="sectionTitle">{contactMeta.title || t.contact.title}</h2>
            <p className="contact-lead">{contactMeta.lead || t.contact.lead}</p>

            <div className="contact-links">
              <a href={`mailto:${EMAIL}`}>
                <HiOutlineMail className="contact-link-icon" /> {EMAIL}
              </a>
              <a href={`tel:${PHONE}`}>
                <FaBolt className="contact-link-icon" /> {PHONE_DISPLAY}
              </a>
              <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                <FaTelegramPlane className="contact-link-icon" /> t.me/innovex_team
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <FaGithub className="contact-link-icon" /> github.com/{GITHUB_HANDLE}
              </a>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
