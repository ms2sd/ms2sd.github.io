// Language for the About and Privacy pages: English on every visit, the toggle changes this visit only.
var PAGES_TEXT = {
  en: {
    navHome: 'Home', navAbout: 'About', navPrivacy: 'Privacy', contact: 'Contact',
    foot: 'Khafeef for Android. Everything stays on your phone.', switchLabel: 'العربية'
  },
  ar: {
    navHome: 'الرئيسية', navAbout: 'عن التطبيق', navPrivacy: 'الخصوصية', contact: 'تواصل',
    foot: 'خفيف لأندرويد. كل حاجة على موبايلك.', switchLabel: 'English'
  }
};
var PAGE_COPY = {
  privacy: {
    en: {
      docTitle: 'Privacy · Khafeef',
      h1: 'Privacy',
      lede: 'What this site and the app do with your data.',
      s1h: 'This website',
      s1p: 'The site is static pages hosted on GitHub Pages. There is no account, no form and no sign-up, and we run no analytics of our own. GitHub keeps ordinary server logs for every visit, such as the address a request came from, the file requested and the browser name, and uses them for security and for traffic totals. That is the only record a visit leaves here.',
      s2h: 'The Khafeef app',
      s2p: 'The app works on your phone and nowhere else. There is no account and nothing to sign in to. Links you paste are opened on the phone, the media you pick is saved straight into your gallery, and your photos, videos and documents are never uploaded to us or to anyone else. The app has its own privacy page inside it, under Settings.',
      s2bh: 'WhatsApp data',
      s2bp: 'The WhatsApp features read only what you point them at, on your phone. Imported chats come from an export you make in WhatsApp yourself. WhatsApp files are read from the phone\'s own media list, and from WhatsApp\'s folders only when you grant file access. If you turn on notification access, the app records the WhatsApp messages that arrive after that moment (sender, text, time, and for a photo, video or voice note only the label that one arrived) into its own storage on the phone, so a message you later delete in WhatsApp is still readable here. Nothing from WhatsApp is uploaded anywhere, no other app\'s notifications are read, and turning the switch off stops the recording.',
      s3h: 'Ads',
      s3p: 'The app shows ads through Google AdMob. Google may use a device identifier to serve and measure them. Turning on the premium unlock in the app stops every ad request. If ads are ever switched on for this website as well, Google and its partners may use cookies to show ads based on your earlier visits to this and other sites; you can turn that off in Google Ads Settings, and Google explains the data it uses in its own policy.',
      s4h: 'Changes and contact',
      s4p: 'If this policy changes, the date under it changes with it. For anything about your data, write to khafeef.app@gmail.com and you will get an answer.',
      stamp: 'Last updated 25 December 2026'
    },
    ar: {
      docTitle: 'الخصوصية · خفيف',
      h1: 'الخصوصية',
      lede: 'الموقع والتطبيق بيعملوا إيه في بياناتك.',
      s1h: 'الموقع ده',
      s1p: 'الموقع صفحات ثابتة مستضافة على GitHub Pages. مفيش حساب ولا فورم ولا تسجيل، ومفيش تحليلات من عندنا. GitHub بتحفظ سجلات السيرفر العادية لكل زيارة، زي العنوان اللي جاي منه الطلب والملف المطلوب واسم المتصفح، وبتستخدمها للأمان وإحصائيات الزيارات. ده التسجيل الوحيد اللي بتسيبه الزيارة.',
      s2h: 'تطبيق خفيف',
      s2p: 'التطبيق بيشتغل على موبايلك وبس. مفيش حساب ولا تسجيل دخول. اللينكات اللي بتلصقها بتتفتح على الموبايل، والملفات اللي بتختارها بتتحفظ في المعرض على طول، وصورك وفيديوهاتك ومستنداتك مش بتترفع لينا ولا لأي حد. وفي التطبيق صفحة خصوصية جواه في الإعدادات.',
      s2bh: 'بيانات واتساب',
      s2bp: 'خصائص واتساب بتقرا اللي انت بتوجهها ليه بس، وعلى موبايلك. الشاتات المستوردة بتيجي من تصدير انت بتعمله من واتساب بنفسك. ملفات واتساب بتتقرا من فهرس الميديا بتاع الموبايل، ومن فولدرز واتساب بس لما تدّي صلاحية الملفات. ولو شغّلت صلاحية الإشعارات، التطبيق يسجل رسايل واتساب اللي توصل بعد اللحظة دي (المرسل والنص والوقت، وللصور والفيديو والصوت بيسجل بس إن حاجة وصلت) في مخزنه على الموبايل، عشان الرسالة اللي تمسحها بعدين من واتساب تفضل مقروءة هنا. مفيش أي حاجة من واتساب بتترفع لأي مكان، ومش بيقرا إشعارات أي تطبيق تاني، وإطفاء المفتاح بيوقف التسجيل.',
      s3h: 'الإعلانات',
      s3p: 'التطبيق بيعرض إعلانات عن طريق Google AdMob، وجوجل ممكن تستخدم معرّف الجهاز لعرضها وقياسها. لو فعّلت النسخة المدفوعة في التطبيق مفيش أي طلب إعلان بيتبعت. ولو الإعلانات اشتغلت على الموقع ده كمان، جوجل وشركاؤها ممكن يستخدموا الكوكيز لعرض إعلانات على أساس زياراتك السابقة للموقع ده ولغيره؛ تقدر تقفل ده من إعدادات إعلانات جوجل، وجوجل شارحة البيانات اللي بتستخدمها في سياستها.',
      s4h: 'التغييرات والتواصل',
      s4p: 'لو السياسة دي اتغيرت، التاريخ اللي تحتها بيتغير معاها. ولأي حاجة عن بياناتك ابعت على khafeef.app@gmail.com وهتلاقي رد.',
      stamp: 'آخر تحديث ٢٥ ديسمبر ٢٠٢٦'
    }
  },
  about: {
    en: {
      docTitle: 'About Khafeef',
      h1: 'About Khafeef',
      lede: 'A small Android app for a phone that keeps running out of room.',
      s1h: 'What it does',
      s1p: 'Khafeef saves the WhatsApp statuses you want to keep. It makes photos and videos smaller before you send them, pulls the sound out of a video as an MP3, downloads a public video or photo from a link, and clears the cache that fills your storage. It also shows the biggest files and the duplicates on your phone, and reports the real size of your apps.',
      s2h: 'Who makes it',
      s2p: 'MS2, one developer. No company behind it, and no account to create. The app works on your device and keeps your files there.',
      s3h: 'Get it',
      s3p: 'Khafeef is an Android APK, installed from this site. It runs on Android 7 and up, on 32-bit and 64-bit phones and tablets.',
      dl: 'Download Khafeef',
      s4h: 'Talk to me',
      s4p: 'Something broken, an idea, or a line that reads wrong: write to khafeef.app@gmail.com. Arabic or English, either is fine, and you will get an answer.'
    },
    ar: {
      docTitle: 'عن خفيف',
      h1: 'عن خفيف',
      lede: 'تطبيق أندرويد صغير لموبايل مساحته دايمًا بتخلص.',
      s1h: 'بيعمل إيه',
      s1p: 'خفيف بيحفظ حالات واتساب اللي عايز تسيبها. بيصغّر الصور والفيديوهات قبل ما تبعتها، بيطلع صوت الفيديو MP3، بينزّل فيديو أو صورة من لينك عام، وبيفضّي الكاش اللي بيملا مساحتك. وكمان بيوريك أكبر الملفات والمكرر على موبايلك، وبيقولك الحجم الحقيقي للتطبيقات.',
      s2h: 'مين اللي عامله',
      s2p: 'MS2، مطوّر واحد. مفيش شركة وراه ومفيش حساب تعمله. التطبيق بيشتغل على جهازك وبيسيب ملفاتك عليه.',
      s3h: 'نزّله',
      s3p: 'خفيف ملف APK لأندرويد، بتثبته من الموقع ده. بيشتغل على أندرويد ٧ وأحدث، على موبايلات وتابلتات ٣٢ و٦٤ بت.',
      dl: 'نزّل خفيف',
      s4h: 'كلّمني',
      s4p: 'حاجة بايظة، فكرة، أو سطر طالع غلط: ابعت على khafeef.app@gmail.com. عربي أو إنجليزي، الاتنين تمام، وهتلاقي رد.'
    }
  }
};
function applyPageLang(lang) {
  var which = document.documentElement.getAttribute('data-page') || 'about';
  var dict = Object.assign({}, PAGES_TEXT[lang] || PAGES_TEXT.en, (PAGE_COPY[which][lang] || PAGE_COPY[which].en));
  var html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (dict.docTitle) document.title = dict.docTitle;
  document.querySelectorAll('[data-i18n]').forEach(function (node) {
    var key = node.getAttribute('data-i18n');
    if (dict[key] !== undefined) node.innerHTML = dict[key];
  });
  document.getElementById('lang').textContent = dict.switchLabel;
}
try { localStorage.removeItem('khafeef-lang'); } catch (error) {}
applyPageLang('en');
document.getElementById('lang').addEventListener('click', function () {
  applyPageLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});
