"use client";

import { FormEvent, useState } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { sitePath } from "@/lib/sitePath";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const client = getSupabaseClient();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    if (!client) {
      setMessage("اتصال Supabase هنوز پیکربندی نشده است؛ ورود فعلاً در دسترس نیست.");
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: profile, error: profileError } = await client
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();
      if (profileError) throw profileError;
      if (!profile || !["owner", "admin"].includes(profile.role)) {
        await client.auth.signOut();
        setMessage("این حساب دسترسی مدیریت سایت ندارد. با مالک سایت تماس بگیرید.");
        return;
      }
      window.location.assign(sitePath("/admin/"));
    } catch (error) {
      setMessage(error instanceof Error ? `ورود انجام نشد: ${error.message}` : "ورود انجام نشد؛ ایمیل و گذرواژه را بررسی کنید.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="admin-email">ایمیل مدیر</label>
        <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="admin-password">گذرواژه</label>
        <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
        {message && <p className="form-message" role="alert">{message}</p>}
        {!client && <p className="form-hint">برای فعال‌کردن ورود، ابتدا متغیرهای عمومی Supabase را در تنظیمات انتشار وارد کنید.</p>}
        <button className="btn btn-primary" type="submit" disabled={busy || !client}>{busy ? "در حال ورود…" : "ورود به داشبورد"}</button>
      </form>
      <p className="form-hint">حساب مدیر باید توسط مالک سایت در Supabase ایجاد و مجوز مدیریت آن تنظیم شود. ثبت‌نام عمومی غیرفعال است.</p>
    </>
  );
}
