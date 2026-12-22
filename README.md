# EN APP

منصة شخصية لتعلم الإنقليزي (ويب + iOS + Android بكود واحد عن طريق Expo).
الخطة الكاملة: [docs/PLAN.md](docs/PLAN.md)

## اللي موجود الحين (المرحلة 1)

- **اختبار تحديد المستوى** التكيّفي: 20 سؤال (قواعد، مفردات، قراءة، استماع) من بنك 48 سؤال، يعطيك درجة من 100 ومستوى من A1 إلى C2.
- **القراءة**: نصوص حسب المستوى. اضغط أي كلمة: ترجمتها، نطقها، ترجمة جملتها، وأضفها لقائمة. وزر لترجمة النص كامل، وزر يقرأ النص بصوت.
- **الصق نصك**: أي نص إنقليزي يصير درس قراءة.
- **قوائمي**: أكثر من قائمة كلمات، مع الترجمة والجملة الأصلية.

كل البيانات محفوظة على جهازك حاليًا.

## التشغيل

```bash
npm install
npm run web        # يفتح في المتصفح
npm start          # امسح الكود بتطبيق Expo Go على جوالك
```

## الفحص

```bash
npm test           # اختبارات المنطق (تقسيم الجمل، محرك اختبار المستوى)
npm run typecheck
```

## هيكل المشروع

- `src/app/` الشاشات (Expo Router)
- `src/components/` النص التفاعلي ونافذة الكلمة وعناصر الواجهة
- `src/lib/` المنطق: اختبار المستوى، الترجمة، التخزين، النطق، تقسيم النص
- `src/content/` بنك أسئلة الاختبار ونصوص القراءة
- `tests/` اختبارات المنطق

## Web app (installable on phones)

Every push to `main` builds the web version and publishes it to GitHub Pages
(`.github/workflows/deploy-web.yml`): https://abdullahalattas000-bulf.github.io/EN-APP/

Build it locally with `npm run build:web -- /EN-APP` (output in `dist/`).
It is a PWA: on iPhone open the link in Safari → Share → "Add to Home Screen";
on Android open it in Chrome → ⋮ → "Install app".

## Android app

`.github/workflows/android.yml` builds an installable APK on every push to `main`
(artifact `en-app-arm64-v8a`) and opens the main screens on an emulator to check them.
