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

Workflow پس از push به شاخهٔ `tiromcool-promptverse-ai-hub` به‌طور خودکار اجرا می‌شود. در صورت نیاز دسترسی Pages را از تنظیمات مخزن روی **GitHub Actions** قرار دهید. مسیرهای ایستا و نمونه‌محتوا در زمان build تولید می‌شوند؛ تغییر محتوا نیاز به build و deploy مجدد دارد.

## وضعیت و محدودیت‌ها

این نسخه شامل صفحهٔ اصلی فارسی، تم روشن/تاریک، کتابخانه و جزئیات نمونهٔ پرامپت، دایرکتوری‌های ابزار/ایجنت/اخبار/کشفیات/مقالات و جستجوی ایستاست. GitHub Pages فقط محتوای استاتیک ارائه می‌دهد؛ پایگاه‌داده، CMS مدیریتی، احراز هویت، ذخیره‌سازی، زمان‌بندی و endpointهای سرور در آن اجرا نمی‌شوند.

ویژگی‌های زیر هنوز به سرویس بیرونی و credentials نیاز دارند:

- Supabase برای دیتابیس، احراز هویت، Storage و RLS
- Google OAuth
- کلیدهای OpenAI، Anthropic، Google AI یا API سازگار
- سرویس تولید تصویر

این خدمات در برنامه پیکربندی نشده‌اند و تا فراهم‌شدن credentials فعال فرض نمی‌شوند.
