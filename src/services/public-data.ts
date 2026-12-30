import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getPublicSupabaseClient } from "@/lib/supabase/public";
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

const PUBLIC_REVALIDATE_SECONDS = 60;

const fetchSiteSettingsCached = unstable_cache(
  async (): Promise<SiteSettings> => {
    const supabase = getPublicSupabaseClient();
    if (!supabase) return DEFAULT_SITE_SETTINGS;
    try {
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
  },
  ["public-site-settings"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["site-settings"] }
);

/**
 * Deduplicated per-request via React cache() and cached across requests
 * without reading cookies(), so layout.tsx and PublicShell share one fast hit.
 */
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  return fetchSiteSettingsCached();
});

const fetchActiveNewsflashCached = unstable_cache(
  async (): Promise<NewsflashItem[]> => {
    const supabase = getPublicSupabaseClient();
    if (!supabase) return DEFAULT_NEWSFLASH;
    try {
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
  },
  ["public-newsflash"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["newsflash"] }
);

export async function getActiveNewsflash(): Promise<NewsflashItem[]> {
  return fetchActiveNewsflashCached();
}

/**
 * Courses and course categories are served 100% statically from DEFAULT_COURSES
 * and DEFAULT_COURSE_CATEGORIES — zero database round-trips for maximum speed.
 */
export async function getPublishedCourses(): Promise<Course[]> {
  return DEFAULT_COURSES.filter((c) => c.is_active).sort(
    (a, b) => a.display_order - b.display_order
  );
}

export async function getActiveCourseCategories(): Promise<CourseCategory[]> {
  return DEFAULT_COURSE_CATEGORIES.filter((c) => c.is_active).sort(
    (a, b) => a.display_order - b.display_order
  );
}

export async function getCourseBySlug(
  slug: string
): Promise<{ course: Course; batches: CourseBatch[] } | null> {
  const course = DEFAULT_COURSES.find(
    (c) => c.is_active && c.slug === slug
  );
  return course ? { course, batches: [] } : null;
}

const fetchPublishedArticlesCached = unstable_cache(
  async (
    search: string,
    categorySlug: string,
    page: number,
    pageSize: number
  ): Promise<{ articles: Article[]; total: number; categories: ArticleCategory[] }> => {
    const supabase = getPublicSupabaseClient();
    if (!supabase) {
      let list = [...DEFAULT_ARTICLES];
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            (a.short_description || "").toLowerCase().includes(q)
        );
      }
      if (categorySlug && categorySlug !== "all") {
        list = list.filter((a) => a.category?.slug === categorySlug);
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

      if (search.trim()) {
        const q = search.trim().replace(/[%,]/g, "");
        query = query.or(`title.ilike.%${q}%,short_description.ilike.%${q}%`);
      }

      if (categorySlug && categorySlug !== "all") {
        const cat = (categories as ArticleCategory[] | null)?.find(
          (c) => c.slug === categorySlug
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
      return {
        articles: DEFAULT_ARTICLES,
        total: DEFAULT_ARTICLES.length,
        categories: [],
      };
    }
  },
  ["public-articles"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["articles"] }
);

export async function getPublishedArticles(options?: {
  search?: string;
  categorySlug?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ articles: Article[]; total: number; categories: ArticleCategory[] }> {
  const page = Math.max(1, options?.page ?? 1);
  const pageSize = Math.max(1, Math.min(24, options?.pageSize ?? 9));
  return fetchPublishedArticlesCached(
    options?.search ?? "",
    options?.categorySlug ?? "all",
    page,
    pageSize
  );
}

const fetchArticleBySlugCached = unstable_cache(
  async (slug: string): Promise<Article | null> => {
    const supabase = getPublicSupabaseClient();
    if (!supabase) {
      return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
    }
    try {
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
  },
  ["public-article-by-slug"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["articles"] }
);

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return fetchArticleBySlugCached(slug);
}

const fetchActiveResourcesCached = unstable_cache(
  async (): Promise<ResourceItem[]> => {
    const supabase = getPublicSupabaseClient();
    if (!supabase) return DEFAULT_RESOURCES;
    try {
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
  },
  ["public-resources"],
  { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["resources"] }
);

export async function getActiveResources(): Promise<ResourceItem[]> {
  return fetchActiveResourcesCached();
}
