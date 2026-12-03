"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseClient, type ContentKind, type ContentRecord } from "@/lib/supabase";
import { sitePath } from "@/lib/sitePath";

type Draft = {
  type: ContentKind;
  title: string;
  slug: string;
  summary: string;
  cover_image: string;
  category: string;
  body: string;
  status: "draft" | "published";
  featured: boolean;
  tags: string;
};

const emptyDraft: Draft = {
  type: "articles", title: "", slug: "", summary: "", cover_image: "", category: "", body: "", status: "draft", featured: false, tags: "",
};

const typeNames: Record<ContentKind, string> = {
  prompts: "پرامپت", tools: "ابزار", agents: "ایجنت", news: "خبر", discoveries: "کشفیات", articles: "مقاله / آموزش",
};

function slugFromTitle(title: string) {
  const transliteration: Record<string, string> = {
    ا: "a", آ: "a", ب: "b", پ: "p", ت: "t", ث: "s", ج: "j", چ: "ch", ح: "h", خ: "kh",
    د: "d", ذ: "z", ر: "r", ز: "z", ژ: "zh", س: "s", ش: "sh", ص: "s", ض: "z", ط: "t",
    ظ: "z", ع: "a", غ: "gh", ف: "f", ق: "q", ک: "k", ك: "k", گ: "g", ل: "l", م: "m",
    ن: "n", و: "v", ه: "h", ی: "y", ي: "y", ء: "", ئ: "y", ؤ: "v", "‌": " ",
  };
  const converted = Array.from(title.toLocaleLowerCase("fa")).map((char) => transliteration[char] ?? char).join("");
  return converted.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `post-${Date.now()}`;
}

export default function AdminDashboard() {
  const client = getSupabaseClient();
  const [session, setSession] = useState<Session | null>(null);
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [items, setItems] = useState<ContentRecord[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadContent = useCallback(async () => {
    if (!client) return;
    const { data, error: queryError } = await client.from("content_items").select("*").order("created_at", { ascending: false });
    if (queryError) throw queryError;
    setItems((data ?? []) as ContentRecord[]);
  }, [client]);

  const verifySession = useCallback(async (current: Session | null) => {
    setSession(current);
    if (!client || !current) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    const { data: profile, error: profileError } = await client.from("profiles").select("role").eq("id", current.user.id).maybeSingle();
    if (profileError) {
      setError(`بررسی دسترسی ناموفق بود: ${profileError.message}`);
      setAuthorized(false);
      setLoading(false);
      return;
    }
    const isAdmin = Boolean(profile && ["owner", "admin"].includes(profile.role));
    setAuthorized(isAdmin);
    if (isAdmin) {
      try {
        await loadContent();
      } catch (loadError) {
        setError(loadError instanceof Error ? `بارگذاری محتوا ناموفق بود: ${loadError.message}` : "بارگذاری محتوا ناموفق بود.");
      }
    }
    setLoading(false);
  }, [client, loadContent]);

  useEffect(() => {
    if (!client) {
      setLoading(false);
      return;
    }
    client.auth.getSession().then(({ data, error: authError }) => {
      if (authError) setError(`بررسی نشست ناموفق بود: ${authError.message}`);
      void verifySession(data.session);
    });
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, current) => {
      void verifySession(current);
    });
    return () => subscription.unsubscribe();
  }, [client, verifySession]);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!client || !session || !authorized) return;
    setBusy(true);
    setMessage("");
    setError("");
    const payload = {
      type: draft.type,
      title: draft.title.trim(),
      slug: draft.slug.trim() || slugFromTitle(draft.title),
      summary: draft.summary.trim(),
      category: draft.category.trim(),
      cover_image: draft.cover_image.trim() || null,
      body: draft.body,
      status: draft.status,
      featured: draft.featured,
      tags: draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      published_at: draft.status === "published" ? new Date().toISOString() : null,
    };
    try {
      const result = editing
        ? await client.from("content_items").update(payload).eq("id", editing)
        : await client.from("content_items").insert({ ...payload, created_by: session.user.id });
      if (result.error) throw result.error;
      setDraft(emptyDraft);
      setEditing(null);
      await loadContent();
      setMessage("محتوا ذخیره شد؛ محتوای منتشرشده در فهرست عمومی نمایش داده می‌شود.");
    } catch (saveError) {
      setError(saveError instanceof Error ? `ذخیره انجام نشد: ${saveError.message}` : "ذخیره انجام نشد؛ اطلاعات را بررسی کنید.");
    } finally {
      setBusy(false);
    }
  };

  const edit = (item: ContentRecord) => {
    setEditing(item.id);
    setDraft({ ...item, cover_image: item.cover_image ?? "", tags: item.tags.join(", ") });
    setMessage("");
    setError("");
  };

  const remove = async (item: ContentRecord) => {
    if (!client || !window.confirm(`محتوای «${item.title}» حذف شود؟`)) return;
    setBusy(true);
    setError("");
    try {
      const { error: deleteError } = await client.from("content_items").delete().eq("id", item.id);
      if (deleteError) throw deleteError;
      await loadContent();
      setMessage("محتوا حذف شد.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? `حذف انجام نشد: ${deleteError.message}` : "حذف محتوا انجام نشد.");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!client) return;
    const { error: signOutError } = await client.auth.signOut();
    if (signOutError) setError(`خروج انجام نشد: ${signOutError.message}`);
    else window.location.assign(sitePath("/login/"));
  };

  if (!client) return <SetupNotice />;
  if (loading) return <main className="container admin-page"><p>در حال بررسی نشست و مجوز مدیریت…</p></main>;
  if (!session) return <AccessNotice title="برای ورود به داشبورد وارد شوید" href={sitePath("/login/")} label="رفتن به صفحهٔ ورود" />;
  if (!authorized) return <AccessNotice title="این حساب مجوز مدیریت سایت را ندارد" href={sitePath("/")} label="بازگشت به سایت" />;

  return (
    <main className="container admin-page">
      <header className="admin-header">
        <div><span className="eyebrow">مدیریت محتوا</span><h1>داشبورد پرامپت‌ورس</h1><p>{session.user.email}</p></div>
        <button className="btn btn-secondary" onClick={signOut}>خروج</button>
      </header>
      <div className="admin-layout">
        <section className="admin-editor">
          <h2>{editing ? "ویرایش محتوا" : "افزودن محتوای جدید"}</h2>
          <form onSubmit={save} className="content-form">
            <label>نوع محتوا<select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as ContentKind })}>{Object.entries(typeNames).map(([value, name]) => <option value={value} key={value}>{name}</option>)}</select></label>
            <label>عنوان<input required maxLength={180} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value, slug: draft.slug || slugFromTitle(event.target.value) })} /></label>
            <label>نشانی (slug)<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} /><small>فقط حروف لاتین کوچک، عدد و خط تیره؛ برای لینک صفحه استفاده می‌شود.</small></label>
            <label>خلاصه<input maxLength={500} value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} /></label>
            <label>نشانی تصویر کاور<input dir="ltr" value={draft.cover_image} onChange={(event) => setDraft({ ...draft, cover_image: event.target.value })} placeholder="https://..." /><small>اختیاری؛ نشانی کامل تصویر با نسبت ۱۶:۹.</small></label>
            <div className="form-row">
              <label>دسته‌بندی<input value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></label>
              <label>برچسب‌ها<input value={draft.tags} onChange={(event) => setDraft({ ...draft, tags: event.target.value })} placeholder="با ویرگول جدا کنید" /></label>
            </div>
            <label>متن محتوا<textarea rows={8} value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></label>
            <div className="form-row">
              <label>وضعیت<select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as Draft["status"] })}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
              <label className="checkbox-label"><input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} /> محتوای ویژه</label>
            </div>
            {message && <p className="form-success" role="status">{message}</p>}
            {error && <p className="form-message" role="alert">{error}</p>}
            <div className="form-actions"><button className="btn btn-primary" disabled={busy}>{busy ? "در حال ذخیره…" : editing ? "ذخیرهٔ تغییرات" : "ذخیرهٔ محتوا"}</button>{editing && <button type="button" className="btn btn-secondary" onClick={() => { setEditing(null); setDraft(emptyDraft); }}>لغو ویرایش</button>}</div>
          </form>
        </section>
        <section className="admin-content-list">
          <div className="admin-list-heading"><h2>محتوا</h2><span>{items.length} مورد</span></div>
          {items.map((item) => (
            <article className="admin-content-item" key={item.id}>
              <div><span className={`status-badge ${item.status}`}>{item.status === "published" ? "منتشرشده" : "پیش‌نویس"}</span><small>{typeNames[item.type]}{item.featured ? " · ویژه" : ""}</small><h3>{item.title}</h3><span className="admin-slug">{item.slug}</span></div>
              <div className="item-actions"><button onClick={() => edit(item)}>ویرایش</button>{item.status === "published" && <a href={sitePath(`/content/?type=${item.type}&slug=${encodeURIComponent(item.slug)}`)} target="_blank" rel="noreferrer">نمایش</a>}<button className="danger-action" disabled={busy} onClick={() => void remove(item)}>حذف</button></div>
            </article>
          ))}
          {items.length === 0 && <p className="empty-state">هنوز محتوایی در پایگاه داده نیست؛ اولین مورد را از فرم کناری اضافه کنید.</p>}
        </section>
      </div>
    </main>
  );
}

function SetupNotice() {
  return <AccessNotice title="اتصال Supabase هنوز تنظیم نشده است" body="برای فعال‌کردن ورود و داشبورد، آدرس پروژه و کلید عمومی anon را به‌عنوان GitHub Actions Secrets اضافه کنید و migration پایگاه داده را اجرا کنید." href={sitePath("/login/")} label="بازگشت به ورود" />;
}

function AccessNotice({ title, body, href, label }: { title: string; body?: string; href: string; label: string }) {
  return <main className="container admin-page"><section className="access-notice"><h1>{title}</h1>{body && <p>{body}</p>}<a className="btn btn-secondary" href={href}>{label}</a></section></main>;
}
