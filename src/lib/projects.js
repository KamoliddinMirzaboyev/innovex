import { supabase, isSupabaseConfigured } from "./supabase";

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9\u0400-\u04ff\s-]/gi, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80) || `project-${Date.now()}`;
}

export function tableMissing(error) {
  const m = (error?.message || "").toLowerCase();
  return (
    m.includes("schema cache") ||
    m.includes("does not exist") ||
    m.includes("could not find the table") ||
    error?.code === "42P01" ||
    error?.code === "PGRST205"
  );
}

export function youtubeEmbedUrl(url) {
  if (!url) return null;
  const str = String(url).trim();
  const m = str.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i
  );
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

/** INNOVEX TEAM — default showcase loyihalari */
export const DEFAULT_PROJECTS = [
  {
    id: "innovex-joybor-crm",
    slug: "joybor-dormitory-crm",
    name: "JoyBor — Dormitory & Student CRM Platform",
    info: "Talabalar yotoqxonasini avtomatlashtirish, xonalarni band qilish, to'lovlar monitoringi va talabalar hisoboti uchun yagona bulutli boshqaruv tizimi.",
    description:
      "JoyBor loyihasi O'zbekistondagi oliygohlar va yotoqxonalar uchun maxsus ishlab chiqilgan keng ko'lamli platforma. Unda talabalar onlayn ariza topshirishi, to'lovlarni amalga oshirishi, ma'murlar esa xonalarni boshqarishi va avtomatlashtirilgan hisobotlarni olishi mumkin. Backend Python & Django REST Framework, ma'lumotlar bazasi PostgreSQL/Supabase, frontend esa React, TypeScript va Tailwind CSS bilan yaratilgan.",
    img: "/digital.jpg",
    gallery: ["/digital.jpg", "/discover.jpg"],
    category: "fullstack",
    tech: ["Python", "Django", "React", "TypeScript", "PostgreSQL", "Supabase", "Tailwind CSS"],
    github: "https://github.com/innovex-dev",
    live: "https://joybor.uz",
    youtube_url: "",
    price: "$1,800",
    for_sale: true,
    sort_order: 1,
    created_at: "2025-01-15T10:00:00.000Z",
  },
  {
    id: "innovex-ecommerce-suite",
    slug: "nextjs-ecommerce-platform",
    name: "ApexStore — Full-Stack Next.js & Django E-Commerce",
    info: "Yuqori yuklamali internet-do'kon platformasi. Kategoriya filtrlari, savatcha, online to'lov integratsiyasi (Click, Payme, Stripe) va admin boshqaruv paneli.",
    description:
      "Katta hajmdagi mahsulotlar katalogiga ega e-commerce tizimi. SSR va ISR orqali maksimal SEO ko'rsatkichlariga ega bo'lib, Next.js App Router, Tailwind CSS va Django REST API mikroservislari orqali ishlaydi. Real-vaqtdagi inventar nazorati va tezkor to'lov tizimi integratsiyalangan.",
    img: "/exclusive.jpg",
    gallery: ["/exclusive.jpg", "/greenshop.jpg"],
    category: "fullstack",
    tech: ["Next.js", "React", "Django REST", "Python", "Tailwind CSS", "PostgreSQL", "Redis"],
    github: "https://github.com/innovex-dev",
    live: "https://innovex-store.vercel.app",
    youtube_url: "",
    price: "$1,500",
    for_sale: true,
    sort_order: 2,
    created_at: "2025-02-10T12:00:00.000Z",
  },
  {
    id: "innovex-enterprise-api",
    slug: "django-enterprise-api-gateway",
    name: "CoreNexus — High-Load Django & Python API Engine",
    info: "Kompaniyalararo xavfsiz ma'lumotlar almashinuvi, JWT autentifikatsiya, Celery fon vazifalari va Redis keshlash tizimiga ega mikroservis backend arxitekturasi.",
    description:
      "Ushbu backend platformasi yuqori yuklama (10,000+ RPS) ostida barqaror ishlash uchun mo'ljallangan. Django, FastAPI, Celery va Redis asosida qurilgan bo'lib, to'liq Docker containerization, PostgreSQL indeksatsiyasi va avtomatlashtirilgan test qoplamasiga ega.",
    img: "/finsweet.jpg",
    gallery: ["/finsweet.jpg", "/devfinder.jpg"],
    category: "backend",
    tech: ["Python", "Django", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker"],
    github: "https://github.com/innovex-dev",
    live: "",
    youtube_url: "",
    price: "$2,200",
    for_sale: false,
    sort_order: 3,
    created_at: "2025-03-01T08:00:00.000Z",
  },
  {
    id: "innovex-saas-dashboard",
    slug: "modern-react-analytics-saas",
    name: "SaaS Pulse — Analytics & Business Dashboard",
    info: "Zamonaviy analitika va mijozlar hisobotlarini ko'rsatuvchi interaktiv SPA dashboard. Jonli grafiklar, eksport funksiyalari va rolni boshqarish tizimi.",
    description:
      "React 19, TypeScript, Vite va Tailwind CSS bilan yaratilgan, zamonaviy UI/UX va dark/light rejimga ega analitika platformasi. Framer Motion animatsiyalari va Supabase Auth/Row-Level Security bilan himoyalangan.",
    img: "/imagegenerator.jpg",
    gallery: ["/imagegenerator.jpg", "/planto.jpg"],
    category: "frontend",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite", "Chart.js"],
    github: "https://github.com/innovex-dev",
    live: "https://innovex-analytics.vercel.app",
    youtube_url: "",
    price: "$950",
    for_sale: true,
    sort_order: 4,
    created_at: "2025-03-12T14:00:00.000Z",
  },
];

function parseGallery(row) {
  if (Array.isArray(row.gallery)) return row.gallery.filter(Boolean);
  if (typeof row.gallery === "string" && row.gallery.trim()) {
    try {
      const j = JSON.parse(row.gallery);
      if (Array.isArray(j)) return j.filter(Boolean);
    } catch {
      return row.gallery.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  return row.img ? [row.img] : [];
}

function normalizeProject(row) {
  const gallery = parseGallery(row);
  const cover = row.img || gallery[0] || "";
  return {
    id: row.id,
    slug: row.slug || slugify(row.name),
    name: row.name ?? "",
    info: row.info ?? "",
    description: row.description ?? row.info ?? "",
    img: cover,
    gallery: gallery.length ? gallery : cover ? [cover] : [],
    category: row.category ?? "featured",
    tech: Array.isArray(row.tech) ? row.tech : [],
    github: row.github ?? "",
    live: row.live ?? "",
    youtube_url: row.youtube_url ?? "",
    price: row.price ?? "",
    for_sale: Boolean(row.for_sale),
    sort_order: row.sort_order ?? 0,
    created_at: row.created_at,
  };
}

export async function fetchProjects() {
  if (!isSupabaseConfigured || !supabase) {
    return DEFAULT_PROJECTS;
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data?.length) {
      return DEFAULT_PROJECTS;
    }

    return data.map(normalizeProject);
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function fetchProjectBySlugOrId(slugOrId) {
  if (!slugOrId) return null;

  if (!isSupabaseConfigured || !supabase) {
    const found = DEFAULT_PROJECTS.find(
      (p) => String(p.slug) === String(slugOrId) || String(p.id) === String(slugOrId)
    );
    return found || null;
  }

  try {
    let { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slugOrId)
      .maybeSingle();

    if ((!data || error) && slugOrId) {
      const byId = await supabase
        .from("projects")
        .select("*")
        .eq("id", slugOrId)
        .maybeSingle();
      if (byId.data) {
        data = byId.data;
        error = byId.error;
      }
    }

    if (error || !data) {
      const found = DEFAULT_PROJECTS.find(
        (p) => String(p.slug) === String(slugOrId) || String(p.id) === String(slugOrId)
      );
      return found || null;
    }

    return normalizeProject(data);
  } catch {
    const found = DEFAULT_PROJECTS.find(
      (p) => String(p.slug) === String(slugOrId) || String(p.id) === String(slugOrId)
    );
    return found || null;
  }
}

export async function saveProject(project) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      "Supabase ulanmagan. Loyihani saqlash uchun .env da Supabase kalitlarini kiriting."
    );
  }

  const payload = {
    name: project.name,
    slug: project.slug ? slugify(project.slug) : slugify(project.name),
    info: project.info,
    description: project.description || project.info,
    img: project.img || (project.gallery && project.gallery[0]) || "",
    gallery: project.gallery || [],
    category: project.category || "featured",
    tech: project.tech || [],
    github: project.github || "",
    live: project.live || "",
    youtube_url: project.youtube_url || "",
    price: project.price || "",
    for_sale: Boolean(project.for_sale),
    sort_order: Number(project.sort_order) || 0,
    updated_at: new Date().toISOString(),
  };

  if (project.id) {
    const { data, error } = await supabase
      .from("projects")
      .update(payload)
      .eq("id", project.id)
      .select()
      .single();
    if (error) throw error;
    return normalizeProject(data);
  } else {
    const { data, error } = await supabase
      .from("projects")
      .insert([payload])
      .select()
      .single();
    if (error) throw error;
    return normalizeProject(data);
  }
}

export async function deleteProject(id) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Supabase ulanmagan.");
  }
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw error;
  return true;
}

export const createProject = (p) => saveProject(p);
export const updateProject = (id, p) => saveProject({ ...p, id });
