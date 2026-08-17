import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, useLocation } from "react-router-dom";
import { LuGithub, LuMoon, LuSun } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../../i18n/LanguageContext";
import { useTheme } from "../../theme/ThemeContext";
import {
  EMAIL,
  GITHUB_URL,
  TELEGRAM_URL,
} from "../../lib/constants";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, locale, setLocale, locales } = useLang();
  const { isDark, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const section = (hash) => (onHome ? hash : `/${hash}`);

  const links = [
    { label: t.nav.home, to: "/", type: "route" },
    { label: t.nav.services, to: section("#services"), type: "hash" },
    { label: t.nav.stack, to: section("#tech-stack"), type: "hash" },
    { label: t.nav.about, to: section("#aboutSection"), type: "hash" },
    { label: t.nav.team, to: section("#team"), type: "hash" },
    { label: t.nav.portfolio, to: section("#portfolio"), type: "hash" },
    { label: t.nav.blog, to: "/blog", type: "route" },
    { label: t.nav.contact, to: section("#contact"), type: "hash" },
  ];

  const socials = [
    { href: GITHUB_URL, icon: <LuGithub />, tooltip: "GitHub" },
    { href: TELEGRAM_URL, icon: <FaTelegramPlane />, tooltip: "Telegram" },
    {
      href: `mailto:${EMAIL}`,
      icon: <HiOutlineMail />,
      tooltip: "Email",
    },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={scrolled ? "scrolled" : ""}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        <Link to="/" className="logo" aria-label="INNOVEX TEAM">
          <motion.img
            src={isDark ? "/innovex-logo-dark.png" : "/innovex-logo-light.png"}
            alt="INNOVEX TEAM"
            className="logo-brand-img"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.15 }}
          />
        </Link>

        <div className="navLinks">
          {links.map((item) =>
            item.type === "route" ? (
              <Link key={item.to + item.label} to={item.to} className="a">
                {item.label}
              </Link>
            ) : (
              <a key={item.to + item.label} href={item.to} className="a">
                {item.label}
              </a>
            )
          )}
        </div>

        <div className="nav-right">
          <motion.button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Light mode" : "Dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
            whileTap={{ scale: 0.9 }}
          >
            {isDark ? <LuSun /> : <LuMoon />}
          </motion.button>

          <div className="lang-switch" role="group" aria-label="Language">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${locale === code ? "active" : ""}`}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="navBtns">
            {socials.map((btn) => (
              <motion.a
                key={btn.tooltip}
                href={btn.href}
                target={btn.href.startsWith("http") ? "_blank" : undefined}
                rel={btn.href.startsWith("http") ? "noreferrer" : undefined}
                className="navBtn"
                aria-label={btn.tooltip}
                title={btn.tooltip}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {btn.icon}
              </motion.a>
            ))}
          </div>

          <button
            type="button"
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-links-grid">
              {links.map((item) =>
                item.type === "route" ? (
                  <Link
                    key={item.to + item.label}
                    to={item.to}
                    className="mobile-a"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.to + item.label}
                    href={item.to}
                    className="mobile-a"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
