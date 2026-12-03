# PROMPTVERSE

پلتفرم فارسی/RTL برای پرامپت‌ها و محتوای هوش مصنوعی.

## اجرای محلی

```powershell
npm.cmd install
npm.cmd run dev
```

سایت محلی روی `http://localhost:3000` اجرا می‌شود.

## انتشار روی GitHub Pages

Workflow فایل `.github/workflows/deploy-pages.yml` برنامه را به‌صورت سایت استاتیک build و در GitHub Pages منتشر می‌کند. آدرس پروژه:

`https://tiromcool.github.io/SPMAIPROMPT/`

Workflow پس از push به شاخهٔ `tiromcool-promptverse-ai-hub` به‌طور خودکار اجرا می‌شود. صفحات و محتوای پایگاه داده روی Supabase میزبانی می‌شوند و تغییرات محتوایی نیاز به build مجدد سایت ندارند.

## فعال‌کردن ورود و داشبورد

1. در Supabase یک پروژه ایجاد کنید و migration `supabase/migrations/20261203081500_content_cms.sql` را در SQL Editor اجرا کنید.
2. در Supabase Authentication یک کاربر مدیر بسازید؛ ثبت‌نام عمومی در سایت عمداً غیرفعال است.
3. شناسهٔ UUID کاربر را در SQL Editor به‌عنوان مالک ثبت کنید:

   ```sql
   insert into public.profiles (id, display_name, role)
   values ('AUTH_USER_UUID', 'مالک سایت', 'owner')
   on conflict (id) do update set role = 'owner';
   ```

4. در [GitHub Actions Secrets](https://github.com/tiromcool/SPMAIPROMPT/settings/secrets/actions) دو secret با نام‌های `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` بسازید. این‌ها به‌ترتیب Project URL و کلید عمومی anon از تنظیمات Supabase هستند. **service-role key یا گذرواژه را در سایت یا secret عمومی قرار ندهید.**
5. یک commit/push به شاخهٔ انتشار انجام دهید. پس از اجرای workflow، ورود و داشبورد در `/login/` و `/admin/` فعال می‌شوند.

برای اجرای محلی، همین دو مقدار را در `.env.local` (بر اساس `.env.example`) قرار دهید. دسترسی مدیریت با Supabase Auth و جدول `profiles` کنترل می‌شود؛ RLS در پایگاه داده نوشتن/ویرایش محتوا را فقط برای `owner` و `admin` مجاز می‌کند.

پس از راه‌اندازی، از «ورود» وارد شوید، در `/admin/` نوع محتوا و عنوان/متن را ثبت کنید و وضعیت را «منتشرشده» بگذارید. نوشته در فهرست عمومی همان بخش و جستجو ظاهر می‌شود؛ صفحهٔ جزئیات آن از دادهٔ Supabase بارگذاری می‌شود.

## وضعیت و محدودیت‌ها

این نسخه شامل صفحهٔ اصلی فارسی، تم روشن/تاریک، کتابخانه و جزئیات نمونهٔ پرامپت، دایرکتوری‌های ابزار/ایجنت/اخبار/کشفیات/مقالات، جستجوی نمونه، CMS اولیه و ورود ایمیلی مدیر است. GitHub Pages خودش endpoint یا سرور اجرا نمی‌کند؛ ارتباط احراز هویت و محتوا از مرورگر با Supabase و با RLS انجام می‌شود.

ویژگی‌های زیر هنوز به سرویس بیرونی و credentials نیاز دارند:

- ساخت و تنظیم پروژهٔ Supabase، اجرای migration، ایجاد حساب مالک و ثبت دو GitHub Actions Secret فوق
- Google OAuth
- کلیدهای OpenAI، Anthropic، Google AI یا API سازگار
- سرویس تولید تصویر

این خدمات تا زمان پیکربندی توسط مالک فعال نمی‌شوند. کلید anon در بستهٔ frontend قرار می‌گیرد و عمومی است؛ امنیت داده با policyهای RLS تأمین می‌شود، نه مخفی‌بودن آن.
