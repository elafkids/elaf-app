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
