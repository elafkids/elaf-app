# DATABASE_MIGRATIONS

كل تغيير على قاعدة البيانات يُسجل هنا بالترتيب. المشروع: `uzzxgotfvnhwltdgutzr`.

## 30 ديسمبر 2026
1. `messages.once boolean default false` — رسالة تُفتح مرة واحدة.
2. `messages.once_opened_at timestamptz` — وقت الفتح.
3. دالة `open_once_message(p_id uuid) returns boolean` — SECURITY DEFINER: تسمح لعضو المحادثة (غير المرسل) بوسم الرسالة كمفتوحة مرة واحدة، وتزيل `media_url`، ولا تسمح بالتكرار.
4. `messages.fwd boolean` — علامة «تم التوجيه».
5. `messages.expires_at timestamptz` + تريجر `trg_msg_expiry` + `conversation_settings.ttl_seconds`.
6. `message_stars`, `message_pins`, `message_hides`, `conversation_members.theme`, `conversation_members.nickname`.
7. دوال: `set_chat_look`, `set_msg_expiry`, `purge_expired_messages`, `list_chats`, `my_requests` (محدثة لتتجاهل المنتهية).

> ملاحظة: لا تُنفذ تغييرات مدمرة. أي `alter` جديد يُضاف هنا بنفس اللحظة.

## 30 ديسمبر 2026 — P0 (حدود المعدل + حدود الملفات)

8. جدول `public.rate_limits (id bigserial, actor uuid, bucket text, at timestamptz)` + فهرس `rate_limits_actor_bucket_at`. RLS مفعّل بدون سياسات (دوال فقط).
9. دالة `rl_hit(p_actor uuid, p_bucket text, p_max int, p_window interval)` — تعدّ المحاولات في النافذة الزمنية وترفض بـ `check_violation` مع رسالة عربية واضحة.
10. دالة `rl_guard()` — تريجر عام يقرأ اسم الجدول ويطبق: `friends` = 20 طلب/ساعة لكل مُرسل، `calls` = 20 مكالمة/ساعة لكل متصل، `conversations` = 40 محادثة/ساعة لكل مُنشئ.
11. تريجرات: `trg_rl_friends` (before insert on friends)، `trg_rl_calls` (before insert on calls)، `trg_rl_conv` (before insert on conversations).
12. حدود حجم الملفات في التخزين: `avatars` = 5MB، `media` = 50MB، `status_media` = 50MB (بدون تقييد أنواع، حتى لا نكسر رفع أي نوع شغال).

> ملاحظة: كل ما سبق إضافي (additive). لم يُحذف أو يُعدّل أي جدول أو دالة قائمة.

## 2026-12-30 — Channels (broadcast lists)
Applied to the live project.
- `conversations`: added `is_channel boolean not null default false`, `channel_public boolean not null default false`, `channel_about text`.
- `messages` INSERT policy `msg_insert` replaced (it was: `sender_id = auth.uid() AND is_member(conversation_id)`). The new check keeps that and adds: for a channel conversation, the sender must have `role = 'admin'` in `conversation_members`. Non-channel conversations behave exactly as before. Verified: admin insert 201, non-member insert 403, member-without-admin insert 403, member read 200.
- New functions: `create_channel(p_title, p_public)` (creates the conversation, makes the caller admin), `join_channel(p_conv)` (public channels only, joins as member), `channel_set_role(p_conv, p_user, p_admin)` (admins only), `list_public_channels()` (discovery list).
- If a function is not found right after creation, run `notify pgrst, 'reload schema';` — the REST layer caches function signatures.
- Prepared SQL kept at `migrations/2026-12-30_channels.sql`.
