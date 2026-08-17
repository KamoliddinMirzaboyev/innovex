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

export function columnMissing(error) {
  const m = (error?.message || "").toLowerCase();
  return m.includes("column") && (m.includes("does not exist") || m.includes("schema cache"));
}

export function youtubeEmbedUrl(url) {
  if (!url) return null;
  const str = String(url).trim();
  const m = str.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i
  );
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

/** Admin panel orqali to'ldiriladi — mock loyihalar olib tashlandi */
export const DEFAULT_PROJECTS = [];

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
    return [];
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data?.length) {
      return [];
    }

    return data.map(normalizeProject);
  } catch {
    return [];
  }
}

export async function fetchProjectBySlugOrId(slugOrId) {
  if (!slugOrId) return null;

  if (!isSupabaseConfigured || !supabase) {
    return null;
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
      return null;
    }

    return normalizeProject(data);
  } catch {
    return null;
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
