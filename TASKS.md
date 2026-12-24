# TASKS — EN APP

> يُدار هذا الملف بواسطة **Storz (مدير المشروع / Orchestrator)** لتتبع المهام وحالتها والملفات المتأثرة.

| المعرّف | المهمة | المالك | الحالة | الملفات المتأثرة |
|---|---|---|---|---|
| **T1** | دمج PR #15 (التصميم الجديد) في `main` ومزامنة الفرع المحلي | Storz | Done | `main` (PR #15) |
| **T2** | إنشاء `TASKS.md` وتحديث `AGENTS.md` بقواعد المشروع وأسلوب العمل | Storz | Done | `TASKS.md`, `AGENTS.md` |
| **T3** | تهيئة الحقول المشتركة في `store.ts` و `backup.ts` (`readingDone`, `listeningDone`, `readerFontSize`, `updateWordTranslation`) وتثبيت `@supabase/supabase-js` | Storz | Done | `package.json`, `package-lock.json`, `src/lib/store.ts`, `src/lib/backup.ts` |
| **T4** | تحديث الشريط السفلي (`الرئيسية · الكلمات · القراءة · الاستماع · الكاردز`) + إظهار شارة ✓ تم في قوائم القراءة والاستماع | Agent A | Done | `src/components/bottom-nav.tsx`, `src/app/reading/index.tsx`, `src/app/listening/index.tsx`, `src/app/words/index.tsx`, `src/app/lists/index.tsx` |
| **T5** | إضافة تحكم بحجم الخط وزر «تمت القراءة/الاستماع» في القارئ والمستمع + تحسين `WordSheet` (تنبيه الحفظ في أي قائمة + تعديل/إعادة الترجمة) | Agent B | Done | `src/components/interactive-text.tsx`, `src/components/word-sheet.tsx`, `src/app/reading/[id].tsx`, `src/app/listening/[id].tsx` |
| **T6** | بناء طبقة المزامنة السحابية مع Supabase (Auth + Sync + واجهة الإعدادات + `supabase/schema.sql` مع RLS، مع استثناء `apiKey` من المزامنة) | Agent C | Done | `src/lib/supabase.ts`, `src/lib/sync.ts`, `src/components/sync-card.tsx`, `src/app/settings.tsx`, `supabase/schema.sql`, `.github/workflows/deploy-web.yml`, `tests/sync.test.ts` |
| **T7** | مراجعة كود الوكلاء، تشغيل الاختبارات (`npm test`, `npm run typecheck`)، واختبار بناء الويب (`build:web`) | Storz | Done | `tests/backup.test.ts`, `tests/sync.test.ts` |
| **T8** | تحديث `TASKS.md` ورفع ودمج التعديلات في `main` | Storz | Done | `TASKS.md`, `main` |
| **T9** | إتاحة إضافة كلمات خاصة يدويًا داخل شاشة «قوائمي» (مع ترجمة تلقائية وجملة اختيارية وحماية الفلاش كاردز) | Storz | Done | `src/app/lists/index.tsx`, `src/app/cards/review.tsx` |
