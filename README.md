# دليل نشر تطبيق «العهد» مجاناً

## 1) الاستضافة (GitHub Pages)
1. أنشئ حساباً مجانياً على github.com.
2. اضغط New repository، سمِّه `alahd`، واجعله Public، ثم Create.
3. اضغط Add file ثم Upload files، وارفع كل ملفات هذا المجلد (ما عدا هذا الدليل إن شئت)، ثم Commit.
4. من Settings ثم Pages: اختر Branch: main والمجلد root ثم Save.
5. بعد دقيقة يظهر رابط مثل `https://اسمك.github.io/alahd/`. هذا رابط التطبيق، شاركه مع أصدقائك.

## 2) السيرفر (Firebase)
1. ادخل console.firebase.google.com بحساب Google، واضغط Add project (عطّل Analytics).
2. من Project settings ثم Your apps اضغط أيقونة الويب `</>` وسجّل تطبيقاً باسم العهد.
3. انسخ قيم apiKey وauthDomain وprojectId وappId، وضعها في ملف `firebase-config.js` مكان PASTE_HERE.
4. من Build ثم Authentication ثم Sign-in method: فعّل **Anonymous**. ثم من Settings ثم Authorized domains أضف `اسمك.github.io`.
5. من Build ثم Firestore Database: Create database (وضع Production، أي منطقة قريبة).
6. من تبويب Rules الصق محتوى ملف `firestore.rules` ثم Publish.
7. أعد رفع `firebase-config.js` المعدّل إلى GitHub.

## 3) التثبيت على الجوال
- أندرويد (Chrome): القائمة ثم «إضافة إلى الشاشة الرئيسية / تثبيت التطبيق».
- آيفون (Safari): زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».

## 4) ربط الأصدقاء
من تبويب «الأصدقاء» اكتب اسمك ورمز مجموعة طويلاً وصعب التخمين (مثل `ahd-7k29xq`)، وأعطِ نفس الرمز لأصدقائك.

## ملاحظات أمان
- الرمز هو سر المجموعة، فلا تنشره علناً.
- التخزين لا يحتوي إلا اسماً وحالة الصلوات، ولا بيانات حساسة.
- لا تضع في Firebase أي مفاتيح غير المطلوبة هنا.
