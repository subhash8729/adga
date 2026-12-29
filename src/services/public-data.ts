import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  DEFAULT_ARTICLES,
  DEFAULT_COURSES,
  DEFAULT_COURSE_CATEGORIES,
  DEFAULT_NEWSFLASH,
  DEFAULT_RESOURCES,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/defaults";
import type {
  Article,
  ArticleCategory,
  Course,
  CourseBatch,
  CourseCategory,
  NewsflashItem,
  ResourceItem,
  SiteSettings,
} from "@/types/database";

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SITE_SETTINGS;
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_SITE_SETTINGS;
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...data };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getActiveNewsflash(): Promise<NewsflashItem[]> {
  if (!isSupabaseConfigured()) return DEFAULT_NEWSFLASH;
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_NEWSFLASH;
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("newsflash")
      .select("*")
      .eq("is_active", true)
      .order("priority", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return DEFAULT_NEWSFLASH;
    return (data as NewsflashItem[]).filter((item) => {
      if (item.start_date && item.start_date > now) return false;
      if (item.expiry_date && item.expiry_date < now) return false;
      return true;
    });
  } catch {
    return DEFAULT_NEWSFLASH;
  }
}

export async function getPublishedCourses(): Promise<Course[]> {
  if (!isSupabaseConfigured()) return DEFAULT_COURSES;
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_COURSES;
    const { data, error } = await supabase
      .from("courses")
      .select("*, category:course_categories(*)")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return DEFAULT_COURSES;
    return data as Course[];
  } catch {
    return DEFAULT_COURSES;
  }
}

export async function getActiveCourseCategories(): Promise<CourseCategory[]> {
  if (!isSupabaseConfigured()) return DEFAULT_COURSE_CATEGORIES;
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_COURSE_CATEGORIES;
    const { data, error } = await supabase
      .from("course_categories")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_COURSE_CATEGORIES;
    return data as CourseCategory[];
  } catch {
    return DEFAULT_COURSE_CATEGORIES;
  }
}

export async function getCourseBySlug(
  slug: string
): Promise<{ course: Course; batches: CourseBatch[] } | null> {
  if (!isSupabaseConfigured()) {
    const course = DEFAULT_COURSES.find((c) => c.slug === slug);
    return course ? { course, batches: [] } : null;
  }
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      const course = DEFAULT_COURSES.find((c) => c.slug === slug);
      return course ? { course, batches: [] } : null;
    }
    const { data: course, error } = await supabase
      .from("courses")
      .select("*, category:course_categories(*)")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();
    if (error || !course) {
      const fallback = DEFAULT_COURSES.find((c) => c.slug === slug);
      return fallback ? { course: fallback, batches: [] } : null;
    }
    const { data: batches } = await supabase
      .from("course_batches")
      .select("*")
      .eq("course_id", course.id)
      .eq("is_active", true)
      .order("start_date", { ascending: true });
    return {
      course: course as Course,
      batches: (batches as CourseBatch[]) ?? [],
    };
  } catch {
    const fallback = DEFAULT_COURSES.find((c) => c.slug === slug);
    return fallback ? { course: fallback, batches: [] } : null;
  }
}

export async function getPublishedArticles(options?: {
  search?: string;
  categorySlug?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ articles: Article[]; total: number; categories: ArticleCategory[] }> {
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.max(1, Math.min(24, options?.pageSize ?? 9));

  if (!isSupabaseConfigured()) {
    let list = [...DEFAULT_ARTICLES];
    if (options?.search) {
      const q = options.search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          (a.short_description || "").toLowerCase().includes(q)
      );
    }
    if (options?.categorySlug && options.categorySlug !== "all") {
      list = list.filter((a) => a.category?.slug === options.categorySlug);
    }
    const start = (page - 1) * pageSize;
    return {
      articles: list.slice(start, start + pageSize),
      total: list.length,
      categories: DEFAULT_ARTICLES.map((a) => a.category).filter(
        Boolean
      ) as ArticleCategory[],
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return { articles: DEFAULT_ARTICLES, total: DEFAULT_ARTICLES.length, categories: [] };
    }
    const now = new Date().toISOString();

    const { data: categories } = await supabase
      .from("article_categories")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    let query = supabase
      .from("articles")
      .select("*, category:article_categories(*)", { count: "exact" })
      .or(`status.eq.published,and(status.eq.scheduled,scheduled_at.lte.${now})`)
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (options?.search?.trim()) {
      const q = options.search.trim().replace(/[%,]/g, "");
      query = query.or(`title.ilike.%${q}%,short_description.ilike.%${q}%`);
    }

    if (options?.categorySlug && options.categorySlug !== "all") {
      const cat = (categories as ArticleCategory[] | null)?.find(
        (c) => c.slug === options.categorySlug
      );
      if (cat) {
        query = query.eq("category_id", cat.id);
      } else {
        return {
          articles: [],
          total: 0,
          categories: (categories as ArticleCategory[]) ?? [],
        };
      }
    }

    const from = (page - 1) * pageSize;
    const { data, count, error } = await query.range(from, from + pageSize - 1);

    if (error || !data) {
      return {
        articles: DEFAULT_ARTICLES,
        total: DEFAULT_ARTICLES.length,
        categories: (categories as ArticleCategory[]) ?? [],
      };
    }

    return {
      articles: data as Article[],
      total: count ?? data.length,
      categories: (categories as ArticleCategory[]) ?? [],
    };
  } catch {
    return { articles: DEFAULT_ARTICLES, total: DEFAULT_ARTICLES.length, categories: [] };
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("articles")
      .select("*, category:article_categories(*)")
      .eq("slug", slug)
      .or(`status.eq.published,and(status.eq.scheduled,scheduled_at.lte.${now})`)
      .maybeSingle();
    if (error || !data) {
      return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
    }
    return data as Article;
  } catch {
    return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
}

export async function getActiveResources(): Promise<ResourceItem[]> {
  if (!isSupabaseConfigured()) return DEFAULT_RESOURCES;
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_RESOURCES;
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return DEFAULT_RESOURCES;
    return data as ResourceItem[];
  } catch {
    return DEFAULT_RESOURCES;
  }
}
