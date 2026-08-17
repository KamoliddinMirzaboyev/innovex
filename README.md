# INNOVEX TEAM — Rasmiy Jamoa Portfoliosi

Zamonaviy va yuqori unumdorlikka ega **INNOVEX TEAM** IT jamoasi portfoliosi. Loyiha React, Next.js arxitekturasi tamoyillari, Python / Django backend integratsiyasi, TypeScript, Tailwind CSS uslubi va Supabase ma'lumotlar bazasi asosida yaratilgan.

---

## ⚡ Asosiy Texnologiyalar (Tech Stack)

- **Backend & Core**: Python 3.12, Django, Django REST Framework, FastAPI, Celery, Redis
- **Frontend & Web**: React 19, Next.js, TypeScript, Vite, Tailwind CSS, Material UI, Framer Motion
- **Database & Cloud**: Supabase (Auth, PostgreSQL, Storage, RLS), PostgreSQL, Docker, Nginx
- **Tooling & Standards**: Git & GitHub, Figma, CI/CD, Clean Architecture

---

## 🚀 O'rnatish va Ishga Tushirish

1. **Kutubxonalarni o'rnatish:**
   ```bash
   npm install
   ```

2. **Muhit o'zgaruvchilari (`.env`):**
   `.env.example` faylidan nusxa oling va `.env` faylini yarating:
   ```bash
   cp .env.example .env
   ```
   Kerakli kalitlarni kiriting:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_WEB3FORMS_KEY=your_web3forms_key
   VITE_SITE_URL=https://innovex.vercel.app
   ```

3. **Supabase SQL sozlash:**
   `supabase/innovex_schema.sql` fayli ichidagi SQL buyruqlarni Supabase Dashboard SQL Editor oynasida ishga tushiring.

4. **Dasturchi rejimida ishga tushirish:**
   ```bash
   npm run dev
   ```
   Brauzerda: `http://localhost:5173`

5. **Production Build:**
   ```bash
   npm run build
   ```

---

## 🛡️ Admin Panel

Saytdagi barcha bo'limlar, loyihalar, texnik maqolalar (blog) va sozlamalarni tahrirlash uchun maxsus Admin Panel mavjud:
- **Manzil**: `/admin` (yoki footer pastidagi matnga 7 marta bosish orqali)
- **Standart login**: `admin`
- **Standart parol**: `innovex2026`

---

## 📁 Loyiha Tuzilishi

```
innovex/
├── public/                # Statik fayllar va vektor logotip (innovex-logo.svg)
├── src/
│   ├── components/        # UI, Navbar, Footer, Contact, Seo
│   ├── i18n/              # Ko'p tillilik (UZ, EN, RU)
│   ├── lib/               # Supabase, loyihalar, bloglar, SEO, konstantalar
│   ├── pages/             # Home, Admin, Blog, ProjectDetail
│   ├── theme/             # Light / Dark mavzu boshqaruvi
│   ├── App.jsx            # Asosiy router va providerlar
│   └── main.jsx
├── supabase/              # SQL sxemalar va RLS siyosatlari
└── package.json
```

---

© 2026 **INNOVEX TEAM**. Barcha huquqlar himoyalangan.
