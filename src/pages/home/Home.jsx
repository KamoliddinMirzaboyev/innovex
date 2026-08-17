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
import { motion, AnimatePresence } from "framer-motion";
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

// Fluid, hardware-accelerated cubic bezier easing
const ease = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

const sectionHeaderVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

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
        <motion.div
          className="container hero-inner"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="condition" variants={itemVariants}>
            <span className="pulse-dot" />
            <p>{hero.badge}</p>
          </motion.div>

          <motion.div
            className="hero-logo-container"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={isDark ? "/innovex-logo-dark.png" : "/innovex-logo-light.png"}
              alt="INNOVEX"
              className="hero-logo-img"
            />
          </motion.div>

          <motion.h2 className="jobName" variants={itemVariants}>
            {hero.job}
          </motion.h2>

          <motion.p className="litlleInfo" variants={itemVariants}>
            {hero.info}
          </motion.p>

          {/* Quick Tech Highlights Badge Row */}
          <motion.div className="hero-tech-pills" variants={itemVariants}>
            {[
              { Icon: SiPython, label: "Python" },
              { Icon: SiDjango, label: "Django" },
              { Icon: SiReact, label: "React" },
              { Icon: SiNextdotjs, label: "Next.js" },
              { Icon: SiTypescript, label: "TypeScript" },
              { Icon: SiTailwindcss, label: "Tailwind" },
              { Icon: SiSupabase, label: "Supabase" },
              { Icon: SiPostgresql, label: "PostgreSQL" },
            ].map(({ Icon, label }) => (
              <motion.span
                key={label}
                className="tech-pill"
                whileHover={{ y: -3, scale: 1.04 }}
                transition={{ duration: 0.2 }}
              >
                <Icon /> {label}
              </motion.span>
            ))}
          </motion.div>

          <motion.div className="heroBtns" variants={itemVariants}>
            <motion.a
              href="#portfolio"
              className="heroBtn heroBtn-primary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
            >
              {hero.projectsBtn || t.hero.projectsBtn}{" "}
              <i className="fas fa-arrow-right" />
            </motion.a>
            <motion.a
              href="#contact"
              className="heroBtn heroBtn-secondary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
            >
              {hero.contactBtn || t.hero.contactBtn}{" "}
              <LuSend />
            </motion.a>
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            {heroStats.map((s, i) => (
              <motion.div
                key={`${s.n}-${s.l}-${i}`}
                className="stat-chip"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <main>
        {/* SERVICES SECTION */}
        <section id="services" className="servicesSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{servicesBlock.badge || t.services.badge}</p>
              </div>

              <h2 className="sectionTitle">{servicesBlock.title || t.services.title}</h2>
              <p className="sectionLead">{servicesBlock.lead || t.services.lead}</p>
            </motion.div>

            <motion.div
              className="servicesGrid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {(servicesBlock.items || t.services.items || []).map((srv, idx) => (
                <motion.div
                  key={srv.title}
                  className="service-card-cell"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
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
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* TECH STACK SECTION */}
        <section id="tech-stack" className="techStackSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{t.techStack.badge}</p>
              </div>

              <h2 className="sectionTitle">{t.techStack.title}</h2>
              <p className="sectionLead">{t.techStack.lead}</p>
            </motion.div>

            <motion.div
              className="techStackGrid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {techCategories.map((cat) => {
                const CatIcon = cat.icon;
                return (
                  <motion.div
                    key={cat.key}
                    className="techCategoryCard"
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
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
                              <motion.div
                                className="techItemRow"
                                key={it.name}
                                whileHover={{ x: 4 }}
                                transition={{ duration: 0.15 }}
                              >
                                <div className="techItemLeft">
                                  <span className="techItemIcon" style={{ color: it.color }}>
                                    <ItemIcon />
                                  </span>
                                  <span className="techItemName">{it.name}</span>
                                </div>
                                <span className="techItemTag">{it.tag}</span>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </Glass>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="aboutSection" className="aboutSection">
          <div className="container about-grid">
            <motion.div
              className="about-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease }}
            >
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
            </motion.div>

            <motion.div
              className="about-content"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
            >
              <div className="condition">
                <p>{about.badge || t.about.badge}</p>
              </div>

              <h2 className="sectionTitle left-align">{about.title || t.about.title}</h2>

              <p className="infoText">{about.p1 || t.about.p1}</p>
              <p className="infoText">{about.p2 || t.about.p2}</p>

              <div className="about-highlights-grid">
                {(about.highlights || t.about.highlights || []).map((hl) => (
                  <motion.div
                    key={hl.title}
                    className="highlight-card"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.15 }}
                  >
                    <h4>
                      <LuSparkles className="highlight-icon" /> {hl.title}
                    </h4>
                    <p>{hl.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* TEAM MEMBERS SECTION */}
        <section id="team" className="teamSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{teamBlock.badge || t.team.badge}</p>
              </div>

              <h2 className="sectionTitle">{teamBlock.title || t.team.title}</h2>
              <p className="sectionLead">{teamBlock.lead || t.team.lead}</p>
            </motion.div>

            <motion.div
              className="teamGrid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {(teamBlock.members || t.team.members || []).map((member) => (
                <motion.div
                  key={member.name}
                  className="team-card-cell"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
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
                          <motion.a
                            href={member.github}
                            target="_blank"
                            rel="noreferrer"
                            className="team-icon-link"
                            aria-label="GitHub"
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <LuGithub />
                          </motion.a>
                        )}
                        {member.telegram && (
                          <motion.a
                            href={member.telegram}
                            target="_blank"
                            rel="noreferrer"
                            className="team-icon-link"
                            aria-label="Telegram"
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <FaTelegramPlane />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </Glass>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE / MILESTONES SECTION */}
        <section id="experience" className="experienceSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{experienceBlock.badge || t.experience.badge}</p>
              </div>

              <h2 className="sectionTitle">{experienceBlock.title || t.experience.title}</h2>
            </motion.div>

            <div className="timeline">
              <div className="timeline-line" />
              {(experienceBlock.items || []).map((exp, i) => (
                <motion.article
                  key={`${exp.role}-${i}`}
                  className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease }}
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
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO / CASE STUDIES SECTION */}
        <section id="portfolio" className="portfolioSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{portfolioMeta.badge || t.portfolio.badge}</p>
              </div>

              <h2 className="sectionTitle">{portfolioMeta.title || t.portfolio.title}</h2>
              <p className="projectInfo lead">{portfolioMeta.lead || t.portfolio.lead}</p>
            </motion.div>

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

            <motion.div
              className="porfolioBlock"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {projectsLoading && <PortfolioSkeleton count={3} />}
              {!projectsLoading && filteredProjects.length === 0 && (
                <p className="projectInfo lead" style={{ width: "100%" }}>
                  {t.portfolio.empty}
                </p>
              )}
              {!projectsLoading &&
                filteredProjects.map((item) => (
                  <motion.div
                    key={item.id}
                    className="portfolio-cell"
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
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
                              <motion.a
                                href={item.live}
                                target="_blank"
                                rel="noreferrer"
                                className="liveLink"
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                              >
                                <LuExternalLink />
                                <span>Live Demo</span>
                              </motion.a>
                            )}
                          </div>
                        </div>
                      </article>
                    </Glass>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contactSection">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionHeaderVariants}
            >
              <div className="condition">
                <p>{contactMeta.badge || t.contact.badge}</p>
              </div>

              <h2 className="sectionTitle">{contactMeta.title || t.contact.title}</h2>
              <p className="contact-lead">{contactMeta.lead || t.contact.lead}</p>
            </motion.div>

            <motion.div
              className="contact-links"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease }}
            >
              <motion.a href={`mailto:${EMAIL}`} whileHover={{ y: -2 }}>
                <HiOutlineMail className="contact-link-icon" /> {EMAIL}
              </motion.a>
              <motion.a href={`tel:${PHONE}`} whileHover={{ y: -2 }}>
                <FaBolt className="contact-link-icon" /> {PHONE_DISPLAY}
              </motion.a>
              <motion.a href={TELEGRAM_URL} target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
                <FaTelegramPlane className="contact-link-icon" /> t.me/innovex_team
              </motion.a>
              <motion.a href={GITHUB_URL} target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
                <FaGithub className="contact-link-icon" /> github.com/{GITHUB_HANDLE}
              </motion.a>
            </motion.div>

            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
