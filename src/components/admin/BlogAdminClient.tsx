"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { FieldHelp } from "@/components/admin/FieldHelp";
import {
  createBlog,
  deleteBlog,
  getAllBlogsAdmin,
  updateBlog,
  uploadBlogMedia,
  type BlogInput,
  type BlogPost,
} from "@/lib/blog";

const EMPTY_FORM: BlogInput = {
  slug: "",
  status: "draft",
  category: "genel",
  title_tr: "",
  title_en: "",
  excerpt_tr: "",
  excerpt_en: "",
  content_tr: "",
  content_en: "",
  cover_image_url: null,
  video_url: null,
  seo_title_tr: null,
  seo_title_en: null,
  seo_description_tr: null,
  seo_description_en: null,
  author_name: "Yüksel Teknik Proje",
  published_at: null,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function BlogAdminClient() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BlogInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"image" | "video" | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    loadPosts();
  }, [session]);

  async function loadPosts() {
    setLoadingPosts(true);
    try {
      const data = await getAllBlogsAdmin();
      setPosts(data);
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Yazılar yüklenemedi." });
    } finally {
      setLoadingPosts(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setPosts([]);
  }

  function startNew() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setMessage(null);
  }

  function startEdit(post: BlogPost) {
    setEditingId(post.id);
    setForm({
      slug: post.slug,
      status: post.status,
      category: post.category,
      title_tr: post.title_tr,
      title_en: post.title_en,
      excerpt_tr: post.excerpt_tr,
      excerpt_en: post.excerpt_en,
      content_tr: post.content_tr,
      content_en: post.content_en,
      cover_image_url: post.cover_image_url,
      video_url: post.video_url,
      seo_title_tr: post.seo_title_tr,
      seo_title_en: post.seo_title_en,
      seo_description_tr: post.seo_description_tr,
      seo_description_en: post.seo_description_en,
      author_name: post.author_name,
      published_at: post.published_at,
    });
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleUpload(file: File, kind: "image" | "video") {
    setUploading(kind);
    setMessage(null);
    try {
      const url = await uploadBlogMedia(file, kind === "image" ? "images" : "videos");
      setForm((prev) => ({
        ...prev,
        [kind === "image" ? "cover_image_url" : "video_url"]: url,
      }));
      setMessage({ type: "ok", text: `${kind === "image" ? "Görsel" : "Video"} yüklendi.` });
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Yükleme başarısız." });
    } finally {
      setUploading(null);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const payload: BlogInput = {
        ...form,
        slug: form.slug.trim() || slugify(form.title_tr),
      };

      if (editingId) {
        await updateBlog(editingId, payload);
        setMessage({ type: "ok", text: "Blog yazısı güncellendi." });
      } else {
        await createBlog(payload);
        setMessage({ type: "ok", text: "Yeni blog yazısı oluşturuldu." });
        setForm(EMPTY_FORM);
      }
      await loadPosts();
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Kayıt sırasında hata oluştu." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Bu blog yazısını silmek istediğinize emin misiniz?")) return;
    try {
      await deleteBlog(id);
      if (editingId === id) startNew();
      await loadPosts();
      setMessage({ type: "ok", text: "Yazı silindi." });
    } catch (err) {
      setMessage({ type: "err", text: err instanceof Error ? err.message : "Silme işlemi başarısız." });
    }
  }

  if (authLoading) {
    return <div className="mx-auto max-w-md px-6 py-20 text-sm text-ink-muted">Yükleniyor...</div>;
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-md px-6 py-20">
        <h1 className="font-display text-2xl font-semibold text-ink">Blog Admin Girişi</h1>
        <p className="mt-2 text-sm text-ink-muted">İçerik eklemek ve düzenlemek için hesabınızla giriş yapın.</p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4 border border-hairline bg-paper-2 p-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-ink-muted">E-posta</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-ink-muted">Şifre</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          {authError ? <p className="text-xs text-red-600">{authError}</p> : null}
          <button
            type="submit"
            className="w-full bg-basalt px-4 py-2.5 text-sm font-medium text-on-basalt hover:opacity-90"
          >
            Giriş Yap
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Blog Yönetimi</h1>
          <p className="text-xs text-ink-muted">{session.user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {editingId ? (
            <button
              type="button"
              onClick={startNew}
              className="border border-hairline px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper-2"
            >
              + Yeni Yazı
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleLogout}
            className="border border-hairline px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper-2"
          >
            Çıkış Yap
          </button>
        </div>
      </div>

      {message ? (
        <div
          className={`mt-4 border px-4 py-3 text-sm ${message.type === "ok"
              ? "border-emerald-700/30 bg-emerald-500/10 text-emerald-900"
              : "border-red-700/30 bg-red-500/10 text-red-800"
            }`}
        >
          {message.text}
        </div>
      ) : null}

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <h2 className="text-lg font-semibold text-ink">{editingId ? "Yazıyı Düzenle" : "Yeni Blog Yazısı"}</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-5 border border-hairline bg-paper-2 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Durum
                  <FieldHelp
                    title="Yayın Durumu"
                    description="Yazının sitede ziyaretçilere görünüp görünmeyeceğini belirler. 'Taslak' seçiliyse yazı sadece bu panelde görünür, kimse okuyamaz. 'Yayında' yaptığınızda sitedeki Blog sayfasında ve Google arama sonuçlarında yer alır."
                    example="Yazıyı hazırlarken Taslak bırakın, bitince Yayında yapın."
                  />
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as "draft" | "published" })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                >
                  <option value="draft">Taslak</option>
                  <option value="published">Yayında</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Kategori
                  <FieldHelp
                    title="Kategori"
                    description="Yazının hangi konuyla ilgili olduğunu belirten kısa etikettir. Blog kartlarının üstünde küçük bir başlık olarak görünür ve okuyucuların yazının konusunu hızlıca anlamasını sağlar."
                    example="genel, geoteknik, yapi-tasarimi, santiye"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="genel, yapi, geoteknik..."
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Başlık (TR) *
                  <FieldHelp
                    title="Türkçe Başlık"
                    description="Yazının Türkçe ana başlığıdır. Blog listesinde, yazı sayfasının en üstünde ve tarayıcı sekmesinde görünür. Kısa, net ve ilgi çekici olması önerilir."
                    example="154 kV Trafo Merkezlerinde Zemin Etüdü Önemi"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={form.title_tr}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title_tr: nextTitle,
                      slug: editingId ? prev.slug : slugify(nextTitle),
                    }));
                  }}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Başlık (EN) *
                  <FieldHelp
                    title="İngilizce Başlık"
                    description="Sitenin İngilizce (/en/blog) versiyonunda görünecek ana başlıktır. Türkçe başlıkla aynı anlamda olmalıdır."
                    example="Importance of Geotechnical Studies in 154 kV Substations"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={form.title_en}
                  onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  URL Slug *
                  <FieldHelp
                    title="Web Adresi (URL Slug)"
                    description="Yazının internet tarayıcısındaki adresidir. Türkçe başlığı yazdığınızda otomatik oluşur. Boşluk, Türkçe karakter (ğ, ü, ş, ı, ö, ç) ve büyük harf içermez; kelimeler tire (-) ile ayrılır."
                    example="zemin-etudu-onemi (Adres: /tr/blog/zemin-etudu-onemi olur)"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Yazar
                  <FieldHelp
                    title="Yazar Adı"
                    description="Yazının altında veya üstünde görünecek yazar ya da ekip adıdır. Varsayılan olarak şirket adı gelir, isterseniz mühendis adı da yazabilirsiniz."
                    example="Yüksel Teknik Proje"
                  />
                </label>
                <input
                  type="text"
                  value={form.author_name}
                  onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Özet (TR)
                  <FieldHelp
                    title="Türkçe Özet"
                    description="Blog listeleme sayfasındaki kartlarda başlığın hemen altında görünen 1-2 cümlelik kısa tanıtım yazısıdır. Okuyucunun yazıya tıklamasını sağlar."
                    example="Yüksek gerilim trafo merkezlerinde temel tasarımı öncesinde yapılan zemin etütlerinin kritik adımları."
                  />
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt_tr}
                  onChange={(e) => setForm({ ...form, excerpt_tr: e.target.value })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Özet (EN)
                  <FieldHelp
                    title="İngilizce Özet"
                    description="İngilizce blog sayfasındaki kartlarda görünen 1-2 cümlelik kısa tanıtım yazısıdır."
                  />
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt_en}
                  onChange={(e) => setForm({ ...form, excerpt_en: e.target.value })}
                  className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-muted">
                İçerik (TR) *
                <FieldHelp
                  title="Türkçe Ana İçerik"
                  description="Blog yazısının tam metnidir. Paragraflar arasında bir boş satır (iki kez Enter) bırakırsanız sitede her paragraf ayrı ve okunaklı görünür."
                />
              </label>
              <textarea
                rows={6}
                required
                value={form.content_tr}
                onChange={(e) => setForm({ ...form, content_tr: e.target.value })}
                className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-muted">
                İçerik (EN) *
                <FieldHelp
                  title="İngilizce Ana İçerik"
                  description="Blog yazısının İngilizce tam metnidir. Paragraflar arasında bir boş satır bırakarak yazabilirsiniz."
                />
              </label>
              <textarea
                rows={6}
                required
                value={form.content_en}
                onChange={(e) => setForm({ ...form, content_en: e.target.value })}
                className="mt-1 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Kapak Görseli
                  <FieldHelp
                    title="Kapak Görseli"
                    description="Blog kartında ve yazının en üstünde görünen ana fotoğraftır. Bilgisayarınızdan dosya seçtiğinizde otomatik yüklenir; isterseniz dışarıdan bir görsel linki (URL) de yapıştırabilirsiniz. Yatay (16:9) görseller en iyi sonucu verir."
                  />
                </label>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading === "image"}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload(file, "image");
                  }}
                  className="mt-1 block w-full text-xs text-ink-muted"
                />
                <input
                  type="url"
                  placeholder="veya görsel URL'si"
                  value={form.cover_image_url ?? ""}
                  onChange={(e) => setForm({ ...form, cover_image_url: e.target.value || null })}
                  className="mt-2 w-full border border-hairline bg-paper px-3 py-1.5 text-xs text-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-muted">
                  Video (Opsiyonel)
                  <FieldHelp
                    title="Blog Videosu"
                    description="Yazının içine video eklemek isterseniz MP4 veya WebM formatında bir video yükleyebilir ya da video linki girebilirsiniz. Boş bırakırsanız sadece yazı ve görsel görünür."
                  />
                </label>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  disabled={uploading === "video"}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload(file, "video");
                  }}
                  className="mt-1 block w-full text-xs text-ink-muted"
                />
                <input
                  type="url"
                  placeholder="veya video URL'si"
                  value={form.video_url ?? ""}
                  onChange={(e) => setForm({ ...form, video_url: e.target.value || null })}
                  className="mt-2 w-full border border-hairline bg-paper px-3 py-1.5 text-xs text-ink"
                />
              </div>
            </div>

            <details className="border-t border-hairline pt-4">
              <summary className="cursor-pointer text-xs font-medium uppercase tracking-wider text-ink-muted">
                SEO Alanları (Opsiyonel)
                <FieldHelp
                  title="SEO (Arama Motoru) Ayarları"
                  description="Google'da arama yapıldığında çıkacak başlık ve açıklamayı özelleştirmenizi sağlar. Boş bırakırsanız sistem otomatik olarak normal başlığınızı ve özetinizi kullanır."
                />
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="SEO Başlık (TR)"
                  value={form.seo_title_tr ?? ""}
                  onChange={(e) => setForm({ ...form, seo_title_tr: e.target.value || null })}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-xs text-ink"
                />
                <input
                  type="text"
                  placeholder="SEO Başlık (EN)"
                  value={form.seo_title_en ?? ""}
                  onChange={(e) => setForm({ ...form, seo_title_en: e.target.value || null })}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-xs text-ink"
                />
                <textarea
                  rows={2}
                  placeholder="SEO Açıklama (TR)"
                  value={form.seo_description_tr ?? ""}
                  onChange={(e) => setForm({ ...form, seo_description_tr: e.target.value || null })}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-xs text-ink"
                />
                <textarea
                  rows={2}
                  placeholder="SEO Açıklama (EN)"
                  value={form.seo_description_en ?? ""}
                  onChange={(e) => setForm({ ...form, seo_description_en: e.target.value || null })}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-xs text-ink"
                />
              </div>
            </details>

            <button
              type="submit"
              disabled={saving || uploading !== null}
              className="w-full bg-basalt px-4 py-2.5 text-sm font-medium text-on-basalt hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Kaydediliyor..." : editingId ? "Değişiklikleri Kaydet" : "Blog Yazısını Oluştur"}
            </button>
          </form>
        </section>

        <section className="lg:col-span-5">
          <h2 className="text-lg font-semibold text-ink">Mevcut Yazılar ({posts.length})</h2>
          <div className="mt-4 space-y-3">
            {loadingPosts ? (
              <p className="text-sm text-ink-muted">Yükleniyor...</p>
            ) : posts.length === 0 ? (
              <p className="border border-hairline bg-paper-2 p-4 text-sm text-ink-muted">Henüz yazı yok.</p>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="border border-hairline bg-paper-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block bg-paper px-2 py-0.5 text-[11px] uppercase tracking-wider text-ink-muted">
                        {post.status === "published" ? "Yayında" : "Taslak"} • {post.category}
                      </span>
                      <h3 className="mt-1.5 font-medium text-ink">{post.title_tr}</h3>
                      <p className="text-xs text-ink-muted">/blog/{post.slug}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => startEdit(post)}
                      className="font-medium text-ink hover:underline"
                    >
                      Düzenle
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="text-red-600 hover:underline"
                    >
                      Sil
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
