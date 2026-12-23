import { supabase } from "@/lib/supabase";
import type { Locale } from "@/i18n/config";

export type BlogPost = {
  id: string;
  slug: string;
  status: "draft" | "published";
  category: string;
  title_tr: string;
  title_en: string;
  excerpt_tr: string;
  excerpt_en: string;
  content_tr: string;
  content_en: string;
  cover_image_url: string | null;
  video_url: string | null;
  seo_title_tr: string | null;
  seo_title_en: string | null;
  seo_description_tr: string | null;
  seo_description_en: string | null;
  author_name: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type BlogInput = Omit<BlogPost, "id" | "created_at" | "updated_at">;

export function getLocalizedBlogField(
  post: BlogPost,
  field: "title" | "excerpt" | "content" | "seo_title" | "seo_description",
  locale: Locale,
): string {
  const key = `${field}_${locale}` as keyof BlogPost;
  const fallbackKey = `${field}_${locale === "tr" ? "en" : "tr"}` as keyof BlogPost;
  return (post[key] as string | null) || (post[fallbackKey] as string | null) || "";
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching published blogs:", error.message);
    return [];
  }
  return (data ?? []) as BlogPost[];
}

export async function getPublishedBlogBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Error fetching blog by slug:", error.message);
    return null;
  }
  return (data as BlogPost | null) ?? null;
}

export async function getAllBlogsAdmin(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as BlogPost[];
}

export async function createBlog(input: BlogInput): Promise<BlogPost> {
  const { data, error } = await supabase
    .from("blogs")
    .insert({
      ...input,
      published_at: input.status === "published" ? input.published_at ?? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as BlogPost;
}

export async function updateBlog(id: string, input: Partial<BlogInput>): Promise<BlogPost> {
  const payload: Record<string, unknown> = {
    ...input,
    updated_at: new Date().toISOString(),
  };
  if (input.status === "published" && !input.published_at) {
    payload.published_at = new Date().toISOString();
  }

  const { data, error } = await supabase
    .from("blogs")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as BlogPost;
}

export async function deleteBlog(id: string): Promise<void> {
  const { error } = await supabase.from("blogs").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function uploadBlogMedia(file: File, folder: "images" | "videos"): Promise<string> {
  const ext = file.name.split(".").pop() || "bin";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error } = await supabase.storage.from("blog-media").upload(filePath, file, {
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("blog-media").getPublicUrl(filePath);
  return data.publicUrl;
}
