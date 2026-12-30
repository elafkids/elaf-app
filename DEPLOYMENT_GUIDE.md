# DEPLOYMENT_GUIDE

## النشر
1. المصدر: `index.html` (كل الكود) → `node build.js` → `site/app.js` + `site/i18n.build.js` + `site/index.html`.
2. `site/index.html` يحمل `app.js?v=<md5 أول 8>` و`i18n.js?v=<hash>` — تغيير الكود يغيّر الرقم تلقائيًا.
3. النشر عبر محرر GitHub على المستودع `elafkids/elaf-app`: i18n.js ثم app.js ثم index.html (بهذا الترتيب).
4. تأكيد النشر: `https://api.github.com/repos/elafkids/elaf-app/contents/<file>` يعرض الحجم الصحيح، ثم استعلام الموقع مع `?cb=` حتى يظهر رقم النسخة الجديد (بناء Pages يأخذ 30 ثانية – 12 دقيقة).

## قاعدة البيانات
- تغييرات SQL تُنفذ في محرر SQL في Supabase وتُسجل في DATABASE_MIGRATIONS.md.
- لا تعديل مباشر على بيانات المستخدمين في الاختبار.

## استرجاع
- الملفات: تاريخ git في المستودع.
- قاعدة البيانات: نسخة يومية من Supabase (خطة مجانية) — يجب أخذ نسخة قبل أي تغيير مؤثر.
