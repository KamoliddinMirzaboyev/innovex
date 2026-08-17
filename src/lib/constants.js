/** INNOVEX TEAM — Rasmiy jamoa kontaktlari */
export const TEAM_NAME = "INNOVEX";
export const TEAM_FULL_NAME = "INNOVEX TEAM";
export const TEAM_TAGLINE = "Zamonaviy Dasturlash va Raqamli Yechimlar Jamoasi";

export const GITHUB_URL = "https://github.com/innovex-dev";
export const GITHUB_HANDLE = "innovex-dev";
export const TELEGRAM_URL = "https://t.me/innovex_team";
export const TELEGRAM_BOT_URL = "https://t.me/innovex_contact_bot";
export const EMAIL = "contact@innovex.dev";
export const PHONE = "+998901234567";
export const PHONE_DISPLAY = "+998 90 123 45 67";
export const LINKEDIN_URL = "https://www.linkedin.com/company/innovex-team";

/** SEO — Vercel domain yoki custom domain (.env da o'zgartiring) */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://innovex.vercel.app"
).replace(/\/$/, "");
export const SITE_NAME = "INNOVEX TEAM";
export const SITE_TITLE =
  "INNOVEX TEAM | Full-Stack Web & Mobile Dasturlash Jamoasi — Django, Python, React, Next.js, TypeScript";
export const SITE_DESCRIPTION =
  "INNOVEX TEAM — Professional dasturchilar jamoasi. Python & Django backend, React & Next.js frontend, TypeScript, Tailwind CSS, Supabase va PostgreSQL asosida yuqori sifatli veb-ilovalar, CRM/ERP tizimlar va mobil servislar ishlab chiqish.";
export const SITE_KEYWORDS = [
  "INNOVEX",
  "INNOVEX TEAM",
  "Dasturlash jamoasi",
  "Software Development Agency",
  "Python Django dasturchi",
  "React Next.js TypeScript",
  "Fullstack jamoa",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "CRM ERP ishlab chiqish",
  "Web dasturlash O'zbekiston",
  "Veb sayt buyurtma qilish",
  "Startap yaratish",
  "IT Services Uzbekistan",
].join(", ");
export const SITE_LOGO = "/innovex-logo.svg";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

/** Web3Forms public access key */
export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY ||
  "bfd7231f-54f0-4183-a53b-8d992f43ae37";

/**
 * Admin panel login (UI)
 * Login: admin
 * Parol: innovex2026
 */
export const ADMIN_LOGIN = "admin";
export const ADMIN_PASSWORD = "innovex2026";
export const ADMIN_AUTH_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL || "admin@innovex.dev";
