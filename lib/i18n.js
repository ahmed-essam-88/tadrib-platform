export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'TADRIB', tagline: 'Workplace skills, taught in short courses',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'Courses', about: 'About', admin: 'Instructor' },
    enroll: { waBtn: 'Send my details on WhatsApp', waHello: 'Hello Ahmed, my enrolment number is', waMine: 'My name and phone', title: 'Enrol in this course', intro: 'Request your place and get an enrolment number. What you type stays in your browser: this site does not receive or save it. After you press the button your details go to Ahmed privately over WhatsApp. Nothing is charged automatically.', name: 'Full name', phone: 'Phone number', ref: 'Transfer reference (optional)', note: 'Anything we should know', pay: 'Payment, if any, is a transfer to 01203151804 (Vodafone Cash / InstaPay), confirmed by hand. Send the receipt on WhatsApp, not on this site.', submit: 'Get my enrolment number', done: 'Enrolment received', doneBody: 'Your place is requested. Press the button to send your details to Ahmed on WhatsApp with this number. The site does not keep them.', number: 'Enrolment number' },
    hero: { kicker: 'Learn at your own pace', title: 'Skills you can use on Monday', sub: 'Every course is a short curriculum you can work through in order. Track what you finish, take the quiz at the end of a lesson, and keep your progress on this device.', cta: 'Browse courses' },
    search: { label: 'Search courses', placeholder: 'Search by title, topic or level', button: 'Search' },
    filters: { all: 'All', categories: 'Categories', results: 'courses', resultsOne: 'course' },
    course: { lessons: 'lessons', minutes: 'min', start: 'Start course', continue: 'Continue', curriculum: 'Curriculum', level: 'Level', free: 'Free', back: 'Back to courses', by: 'Instructor', includes: 'What is inside' },
    lesson: { next: 'Next lesson', prev: 'Previous lesson', done: 'Mark as complete', completed: 'Completed', progress: 'Your progress', quiz: 'Check your understanding', submit: 'Check answers', score: 'Score', correct: 'Correct', wrong: 'Not quite', retry: 'Try again', back: 'Back to course' },
    about: { title: 'About TADRIB', p1: 'MANHAJ is a small learning platform: a catalogue you can search, course pages with a real curriculum, a reading view for each lesson, and quizzes that score themselves.', p2: 'Progress is kept in your browser, not on a server. Nothing is charged: enrolment is a manual step and any payment is a transfer, confirmed by hand.', built: 'Built and maintained by', contact: 'Contact and enrolment' },
    admin: { title: 'Instructor area', login: 'Sign in', email: 'Owner email', password: 'Password', enrolments: 'Enrolments', courses: 'Courses', newCourse: 'Add a course', newLesson: 'Add a lesson', course: 'Course', titleEn: 'Title (English)', titleAr: 'Title (Arabic)', descEn: 'Short description', bodyEn: 'Lesson text', minutes: 'Minutes', category: 'Category', save: 'Save', empty: 'No enrolments yet.', pending: 'Pending', confirmed: 'Confirmed', markConfirmed: 'Mark confirmed', markPending: 'Mark pending' },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
  },
  ar: {
    dir: 'rtl', brand: 'تدريب', tagline: 'مهارات شغل في كورسات قصيرة',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'الكورسات', about: 'عن المنصة', admin: 'المدرّس' },
    enroll: { waBtn: 'ابعت بياناتي على واتساب', waHello: 'السلام عليكم، رقم تسجيلي', waMine: 'اسمي وموبايلي', title: 'سجّل في الكورس', intro: 'اطلب مكانك وخد رقم تسجيل. اللي بتكتبه بيفضل في متصفحك والموقع مش بيستلمه ولا بيحفظه. بعد ما تدوس الزرار بياناتك بتروح لأحمد على واتساب في رسالة خاصة. مفيش أي خصم تلقائي.', name: 'الاسم بالكامل', phone: 'رقم الموبايل', ref: 'رقم التحويل (اختياري)', note: 'أي حاجة محتاجين نعرفها', pay: 'أي دفع يكون تحويل على 01203151804 (فودافون كاش / إنستاباي) ويتأكد يدويًا. ابعت صورة التحويل على واتساب مش على الموقع.', submit: 'خد رقم التسجيل', done: 'وصلنا تسجيلك', doneBody: 'طلبنا مكانك. دوس الزرار تبعت بياناتك لأحمد على واتساب مع الرقم ده. الموقع مش بيحتفظ بيها.', number: 'رقم التسجيل' },
    hero: { kicker: 'اتعلم بالراحة', title: 'مهارات تستخدمها بكرة في الشغل', sub: 'كل كورس منهج قصير تمشي فيه بالترتيب. تابع اللي خلصته، حل كويز آخر كل درس، وتقدمك محفوظ على الجهاز.', cta: 'اتفرج على الكورسات' },
    search: { label: 'ابحث في الكورسات', placeholder: 'ابحث بالعنوان أو الموضوع أو المستوى', button: 'بحث' },
    filters: { all: 'الكل', categories: 'الأقسام', results: 'كورس' },
    course: { lessons: 'درس', minutes: 'دقيقة', start: 'ابدأ الكورس', continue: 'كمل', curriculum: 'المنهج', level: 'المستوى', free: 'مجاني', back: 'رجوع للكورسات', by: 'المدرّس', includes: 'الكورس فيه إيه' },
    lesson: { next: 'الدرس اللي بعده', prev: 'الدرس اللي قبله', done: 'علّم كمكتمل', completed: 'مكتمل', progress: 'تقدمك', quiz: 'اختبر فهمك', submit: 'صحّح الإجابات', score: 'النتيجة', correct: 'صح', wrong: 'مش مظبوط', retry: 'حاول تاني', back: 'رجوع للكورس' },
    about: { title: 'عن تدريب', p1: 'منهج منصة تعليم صغيرة: كتالوج فيه بحث، صفحات كورسات بمنهج حقيقي، صفحة قراءة لكل درس، وكويزات بتصحح نفسها.', p2: 'تقدمك محفوظ في المتصفح مش على سيرفر. مفيش أي مبلغ بيتخصم: التسجيل خطوة يدوية وأي دفع يكون تحويل ويتأكد يدويًا.', built: 'من صنع', contact: 'التواصل والتسجيل' },
    admin: { title: 'منطقة المدرّس', login: 'دخول', email: 'إيميل المالك', password: 'كلمة السر', enrolments: 'التسجيلات', courses: 'الكورسات', newCourse: 'إضافة كورس', newLesson: 'إضافة درس', course: 'الكورس', titleEn: 'العنوان (إنجليزي)', titleAr: 'العنوان (عربي)', descEn: 'وصف قصير', bodyEn: 'نص الدرس', minutes: 'دقايق', category: 'القسم', save: 'حفظ', empty: 'مفيش تسجيلات لسه.', pending: 'في الانتظار', confirmed: 'مؤكد', markConfirmed: 'تأكيد', markPending: 'إرجاع للانتظار' },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
  },
};

export const categories = [
  { id: 'web', en: 'Web', ar: 'ويب' },
  { id: 'data', en: 'Data', ar: 'بيانات' },
  { id: 'business', en: 'Business', ar: 'أعمال' },
  { id: 'design', en: 'Design', ar: 'تصميم' },
  { id: 'language', en: 'Language', ar: 'لغة' },
  { id: 'creative', en: 'Creative', ar: 'إبداع' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
