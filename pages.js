// Language for the About and Privacy pages: English on every visit, the toggle changes this visit only.
var PAGES_TEXT = {
  en: {
    navHome: 'Home', navAbout: 'About', navPrivacy: 'Privacy', contact: 'Contact',
    foot: 'Khafeef · Android · everything stays on your phone', switchLabel: 'العربية'
  },
  ar: {
    navHome: 'الرئيسية', navAbout: 'عن التطبيق', navPrivacy: 'الخصوصية', contact: 'تواصل',
    foot: 'خفيف · أندرويد · كل حاجة على موبايلك', switchLabel: 'English'
  }
};
var PAGE_COPY = {
  privacy: {
    en: {
      docTitle: 'Khafeef — Privacy',
      h1: 'Privacy',
      lede: 'What this site and the app do with your data, in plain words.',
      s1h: 'This website',
      s1p: 'The site is static pages hosted on GitHub Pages. There is no account, no form and no sign-up, and we run no analytics of our own. GitHub keeps ordinary server logs for every visit, such as the address a request came from, the file requested and the browser name, and uses them for security and for traffic totals. That is the only record a visit leaves here.',
      s2h: 'The Khafeef app',
      s2p: 'The app works on your phone and nowhere else. There is no account and nothing to sign in to. Links you paste are opened on the phone, the media you pick is saved straight into your gallery, and your photos, videos and documents are never uploaded to us or to anyone else. The app has its own privacy page inside it, under Settings.',
      s3h: 'Ads',
      s3p: 'The app shows ads through Google AdMob. Google may use a device identifier to serve and measure them. Turning on the premium unlock in the app stops every ad request. If ads are ever switched on for this website as well, Google and its partners may use cookies to show ads based on your earlier visits to this and other sites; you can turn that off in Google Ads Settings, and Google explains the data it uses in its own policy.',
      s4h: 'Changes and contact',
      s4p: 'If this policy changes, the date under it changes with it. For anything about your data, write to khafeef.app@gmail.com and you will get an answer.',
      stamp: 'Last updated 25 December 2026'
    },
    ar: {
      docTitle: 'خفيف — الخصوصية',
      h1: 'الخصوصية',
      lede: 'الموقع والتطبيق بيعملوا إيه في بياناتك، بكلام واضح.',
      s1h: 'الموقع ده',
      s1p: 'الموقع صفحات ثابتة مستضافة على GitHub Pages. مفيش حساب ولا فورم ولا تسجيل، ومفيش تحليلات من عندنا. GitHub بتحفظ سجلات السيرفر العادية لكل زيارة، زي العنوان اللي جاي منه الطلب والملف المطلوب واسم المتصفح، وبتستخدمها للأمان وإحصائيات الزيارات. ده التسجيل الوحيد اللي بتسيبه الزيارة.',
      s2h: 'تطبيق خفيف',
      s2p: 'التطبيق بيشتغل على موبايلك وبس. مفيش حساب ولا تسجيل دخول. اللينكات اللي بتلصقها بتتفتح على الموبايل، والملفات اللي بتختارها بتتحفظ في المعرض على طول، وصورك وفيديوهاتك ومستنداتك مش بتترفع لينا ولا لأي حد. وفي التطبيق صفحة خصوصية جواه في الإعدادات.',
      s3h: 'الإعلانات',
      s3p: 'التطبيق بيعرض إعلانات عن طريق Google AdMob، وجوجل ممكن تستخدم معرّف الجهاز لعرضها وقياسها. لو فعّلت النسخة المدفوعة في التطبيق مفيش أي طلب إعلان بيتبعت. ولو الإعلانات اشتغلت على الموقع ده كمان، جوجل وشركاؤها ممكن يستخدموا الكوكيز لعرض إعلانات على أساس زياراتك السابقة للموقع ده ولغيره؛ تقدر تقفل ده من إعدادات إعلانات جوجل، وجوجل شارحة البيانات اللي بتستخدمها في سياستها.',
      s4h: 'التغييرات والتواصل',
      s4p: 'لو السياسة دي اتغيرت، التاريخ اللي تحتها بيتغير معاها. ولأي حاجة عن بياناتك ابعت على khafeef.app@gmail.com وهتلاقي رد.',
      stamp: 'آخر تحديث ٢٥ ديسمبر ٢٠٢٦'
    }
  },
  about: {
    en: {
      docTitle: 'Khafeef — About',
      h1: 'About Khafeef',
      lede: 'A small Android app for a phone that keeps running out of room.',
      s1h: 'What it does',
      s1p: 'Khafeef saves the WhatsApp statuses you want to keep, shrinks photos and videos before you send them, takes the sound out of a video as a real MP3, downloads a public video or photo from a link, and clears the cache that quietly eats your space. It shows you the biggest files and the duplicates on your phone, and it reads the real size of your installed apps.',
      s2h: 'Who makes it',
      s2p: 'It is made by MS2, one developer, for phones that fill up. There is no company behind it and no account to create: the app does its work on your device and keeps your files there.',
      s3h: 'Get it',
      s3p: 'The app is an Android APK, installed from this site. It runs on Android 7 and up, on both 32-bit and 64-bit phones and tablets.',
      dl: 'Download Khafeef',
      s4h: 'Talk to me',
      s4p: 'Bug, idea, or something that looks wrong: write to khafeef.app@gmail.com. Arabic or English, either is fine, and you will get an answer.'
    },
    ar: {
      docTitle: 'خفيف — عن التطبيق',
      h1: 'عن خفيف',
      lede: 'تطبيق أندرويد صغير لموبايل مساحته دايمًا بتخلص.',
      s1h: 'بيعمل إيه',
      s1p: 'خفيف بيحفظ حالات واتساب اللي عايز تسيبها، بيصغّر الصور والفيديوهات قبل ما تبعتها، بيطلع صوت الفيديو MP3 حقيقي، بينزّل فيديو أو صورة من لينك عام، وبينضّف الكاش اللي بياكل مساحتك من غير ما تحس. وبيوريك أكبر الملفات والمكرر على موبايلك، وبيقرا الحجم الحقيقي للتطبيقات المثبتة.',
      s2h: 'مين اللي عامله',
      s2p: 'عامله MS2، مطوّر واحد، للموبايلات اللي بتتملي. مفيش شركة وراه ومفيش حساب تعمله: التطبيق بيشتغل على جهازك وبيسيب ملفاتك عليه.',
      s3h: 'نزّله',
      s3p: 'التطبيق APK لأندرويد، بيتنزّل من الموقع ده. بيشتغل على أندرويد ٧ وأحدث، على موبايلات وتابلتات ٣٢ و٦٤ بت.',
      dl: 'نزّل خفيف',
      s4h: 'كلّمني',
      s4p: 'مشكلة، فكرة، أو حاجة باينة غلط: ابعت على khafeef.app@gmail.com. بالعربي أو الإنجليزي، والرد هيوصلك.'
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
