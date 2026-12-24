# Ludo Multiplayer — by Yahya

لعبة لودو (عربي / Français / English): تطبيق ويب يُثبَّت على الهاتف ويشتغل بدون إنترنت. أونلاين مع الأصدقاء بكود غرفة، مع دردشة نصية ومحادثة صوتية.

## الملفات (كلها في الجذر، بدون مجلدات)
index.html · config.js · sw.js · manifest.webmanifest · icon-192.png · icon-512.png · icon-maskable-512.png · apple-touch-icon.png · favicon-32.png

## النشر
Settings ← Pages ← Source: Deploy from a branch ← main / (root). ثم افتح الرابط في Chrome ← ⋮ ← Install app.
عند تعديل أي ملف غيّر `VERSION` في sw.js (مثلاً ludo-v4).

## الأونلاين والصوت
- واحد ينشئ غرفة ويرسل الكود (5 رموز)، والباقي يدخلون به. الصوت: زر «انضم للصوت» داخل صندوق الدردشة بعد بدء اللعب (يطلب إذن الميكروفون).
- يعمل عبر WebRTC (PeerJS + خادم الإشارة العمومي). يحتاج إنترنت للجميع.
- **إعداد TURN لشبكات مختلفة:** افتح `config.js` وضع مفتاح API الخاص بـ TURN Credential في `turnKey`. اسم التطبيق مضبوط مسبقاً إلى `yahya_2000`.
- للحصول على المفتاح: Metered Dashboard ← TURN Server ← Credentials ← Get credential ← Show API Key.
- استعمل فقط المفتاح الخاص بالـ TURN Credential؛ لا تستعمل Secret Key العام للحساب ولا تضعه في ملفات الموقع.
- بعد تعديل `config.js` ارفع الملف إلى جذر GitHub Pages، ثم غيّر قيمة `VERSION` في `sw.js` حتى لا يستعمل الهاتف نسخة مخزنة قديمة، وبعدها أعد تحميل الموقع.
- انتظر دقيقتين تقريباً بعد إنشاء Credential قبل الاختبار. جرّب إنشاء الغرفة من Wi‑Fi والانضمام من بيانات الهاتف.
- ملاحظة: TURN يحسّن عبور الشبكات، لكنه لا يصلح مشاكل خادم الإشارة أو انقطاع الإنترنت.
