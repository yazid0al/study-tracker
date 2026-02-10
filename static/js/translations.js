// ========================================
// TRANSLATIONS.JS - i18n Support
// ========================================

const translations = {
    en: {
        // Navbar
        'nav.dashboard': 'Dashboard',
        'nav.materials': 'Materials',
        'nav.analytics': 'Analytics',
        'nav.login': 'Login',
        'nav.signup': 'Sign Up',
        'nav.logout': 'Logout',
        'nav.greeting': 'Hi,',
        'nav.profile': 'Profile',
        'nav.semesters': 'Semesters',

        // Footer
        'footer.text': '© 2026 StudyTracker. Track your progress, achieve your goals.',

        // Landing Page
        'landing.badge': '📚 Smart Study Tracking',
        'landing.title.1': 'Master Your ',
        'landing.title.2': 'Study Habits',
        'landing.subtitle': 'Track every study session with precision timers, organize by material, and gain powerful insights into your learning patterns.',
        'landing.cta': 'Get Started Free',
        'landing.signin': 'Sign In',
        'landing.timer.label': 'Currently Studying...',
        'landing.stat.week': 'This Week',
        'landing.stat.sessions': 'Sessions',
        'landing.stat.focus': 'Focus Score',
        'landing.features.heading': 'Everything You Need to ',
        'landing.features.heading.gradient': 'Study Smarter',
        'landing.features.subheading': 'Powerful tools designed to help you build consistent study habits.',
        'landing.feature1.title': 'Stopwatch & Timer',
        'landing.feature1.desc': 'Use a free-running stopwatch for open study or set a countdown timer for focused sessions. Fullscreen mode keeps you distraction-free.',
        'landing.feature2.title': 'Material Tracking',
        'landing.feature2.desc': 'Organize sessions by subject or material. Color-coded labels make it easy to see where your time goes at a glance.',
        'landing.feature3.title': 'Analytics & Insights',
        'landing.feature3.desc': 'Visualize your study patterns with daily charts and material breakdowns. Track trends over weeks, months, or custom ranges.',
        'landing.steps.heading': 'Get Started in ',
        'landing.steps.heading.gradient': '3 Simple Steps',
        'landing.step1.title': 'Create Your Account',
        'landing.step1.desc': 'Sign up in seconds — it\'s completely free.',
        'landing.step2.title': 'Start a Session',
        'landing.step2.desc': 'Pick a material, choose stopwatch or timer, and press start.',
        'landing.step3.title': 'Review Your Progress',
        'landing.step3.desc': 'Check your analytics dashboard to see how you\'re improving.',
        'landing.cta.heading': 'Ready to Take Control of Your Study Time?',
        'landing.cta.subheading': 'Join StudyTracker and build the habits that lead to success.',
        'landing.cta.button': 'Start Tracking Now',

        // Dashboard
        'dashboard.title': 'Your Study Dashboard',
        'dashboard.subtitle': 'Track your progress and stay motivated',
        'dashboard.new_session': 'New Session',
        'dashboard.total_time': 'Total Study Time',
        'dashboard.total_sessions': 'Total Sessions',
        'dashboard.recent': 'Recent Sessions',
        'dashboard.view_analytics': 'View Analytics →',
        'dashboard.stopwatch': '⏱️ Stopwatch',
        'dashboard.timer': '⏰ Timer',
        'dashboard.empty_title': 'No sessions yet',
        'dashboard.empty_text': 'Start your first study session to begin tracking your progress!',
        'dashboard.start': 'Start Studying',

        // Session Page
        'session.material_label': 'What are you studying?',
        'session.material_placeholder': '-- Select Material (Optional) --',
        'session.stopwatch': '⏱️ Stopwatch',
        'session.timer': '⏰ Timer',
        'session.set_duration': 'Set Timer Duration',
        'session.hours': 'Hours',
        'session.minutes': 'Minutes',
        'session.seconds': 'Seconds',
        'session.start': 'Start',
        'session.pause': 'Pause',
        'session.resume': 'Resume',
        'session.stop': 'Stop & Save',
        'session.reset': 'Reset',
        'session.back': '← Back to Dashboard',
        'session.complete': 'Session Complete!',
        'session.studied_for': 'You studied for ',
        'session.view_dashboard': 'View Dashboard',
        'session.new_session': 'New Session',
        'session.ready': 'Ready to start',
        'session.in_progress': 'Session in progress...',
        'session.counting_down': 'Timer counting down...',
        'session.paused': 'Session paused',
        'session.timer_complete': 'Timer complete!',
        'session.preset_1h': '1 hour',

        // Analytics
        'analytics.title': 'Study Analytics',
        'analytics.subtitle': 'Analyze your study patterns and progress',
        'analytics.week': 'This Week',
        'analytics.month': 'This Month',
        'analytics.custom': 'Custom Range',
        'analytics.start_date': 'Start Date',
        'analytics.end_date': 'End Date',
        'analytics.apply': 'Apply',
        'analytics.total_hours': 'Total Hours',
        'analytics.sessions': 'Sessions',
        'analytics.avg_session': 'Avg. Minutes/Session',
        'analytics.daily_chart': 'Daily Study Time (minutes)',
        'analytics.material_chart': 'Material Breakdown',

        // Materials
        'materials.title': '📚 My Materials',
        'materials.subtitle': 'Manage your study subjects and materials',
        'materials.back': '← Back to Dashboard',
        'materials.add_title': 'Add New Material',
        'materials.name_label': 'Material Name',
        'materials.name_placeholder': 'e.g., Mathematics, Physics',
        'materials.color_label': 'Color',
        'materials.add_btn': 'Add Material',
        'materials.your_materials': 'Your Materials',
        'materials.sessions_suffix': 'sessions',
        'materials.empty_title': 'No materials yet',
        'materials.empty_text': 'Add your first study material above to start organizing your sessions!',
        'materials.confirm_delete': 'Are you sure you want to delete this material?',

        // Semesters
        'semesters.title': '🎓 My Semesters',
        'semesters.subtitle': 'Organize your study by semester',
        'semesters.back': '← Back to Dashboard',
        'semesters.add_title': 'Create New Semester',
        'semesters.name_label': 'Semester Name',
        'semesters.name_placeholder': 'e.g., Fall 2026, Spring 2026',
        'semesters.add_btn': 'Create Semester',
        'semesters.your_semesters': 'Your Semesters',
        'semesters.empty_title': 'No semesters yet',
        'semesters.empty_text': 'Create your first semester to organize your studies!',

        // Profile
        'profile.joined': 'Joined',
        'profile.active': 'Active',
        'profile.current_semester': 'Current Semester',
        'profile.total_hours': 'Total Hours',
        'profile.sessions': 'Total Sessions',
        'profile.materials': 'Materials Progress',
        'profile.no_materials': 'No materials studied yet',
        'profile.start_tracking': 'Start a session to track your progress!',
        'profile.start_session': 'Start Session',

        // Auth
        'auth.login_title': 'Welcome Back',
        'auth.login_subtitle': 'Sign in to continue tracking your study sessions',
        'auth.username': 'Username',
        'auth.password': 'Password',
        'auth.signin_btn': 'Sign In',
        'auth.no_account': "Don't have an account? ",
        'auth.create_one': 'Create one',
        'auth.register_title': 'Create Account',
        'auth.register_subtitle': 'Start tracking your study sessions today',
        'auth.confirm_password': 'Confirm Password',
        'auth.create_btn': 'Create Account',
        'auth.have_account': 'Already have an account? ',
        'auth.signin_link': 'Sign in',
    },
    ar: {
        // Navbar
        'nav.dashboard': 'لوحة التحكم',
        'nav.materials': 'المواد',
        'nav.analytics': 'التحليلات',
        'nav.login': 'تسجيل الدخول',
        'nav.signup': 'إنشاء حساب',
        'nav.logout': 'تسجيل الخروج',
        'nav.greeting': 'مرحباً،',
        'nav.profile': 'الملف الشخصي',
        'nav.semesters': 'الفصول الدراسية',

        // Footer
        'footer.text': '© 2026 StudyTracker. تتبع تقدمك، حقق أهدافك.',

        // Landing Page
        'landing.badge': '📚 تتبع ذكي للدراسة',
        'landing.title.1': 'أتقن ',
        'landing.title.2': 'عادات الدراسة',
        'landing.subtitle': 'تتبع كل جلسة دراسية بمؤقتات دقيقة، نظّم حسب المادة، واحصل على رؤى قوية حول أنماط تعلمك.',
        'landing.cta': 'ابدأ مجاناً',
        'landing.signin': 'تسجيل الدخول',
        'landing.timer.label': 'جارٍ الدراسة...',
        'landing.stat.week': 'هذا الأسبوع',
        'landing.stat.sessions': 'الجلسات',
        'landing.stat.focus': 'درجة التركيز',
        'landing.features.heading': 'كل ما تحتاجه لـ',
        'landing.features.heading.gradient': 'دراسة أذكى',
        'landing.features.subheading': 'أدوات قوية مصممة لمساعدتك على بناء عادات دراسية منتظمة.',
        'landing.feature1.title': 'ساعة إيقاف ومؤقت',
        'landing.feature1.desc': 'استخدم ساعة الإيقاف للدراسة المفتوحة أو اضبط مؤقتاً تنازلياً للجلسات المركزة. وضع ملء الشاشة يبقيك بعيداً عن التشتت.',
        'landing.feature2.title': 'تتبع المواد',
        'landing.feature2.desc': 'نظّم الجلسات حسب المادة. العلامات الملونة تسهل معرفة أين يذهب وقتك.',
        'landing.feature3.title': 'تحليلات ورؤى',
        'landing.feature3.desc': 'تصور أنماط دراستك بالرسوم البيانية اليومية وتحليل المواد. تتبع الاتجاهات عبر الأسابيع والأشهر.',
        'landing.steps.heading': 'ابدأ في ',
        'landing.steps.heading.gradient': '3 خطوات بسيطة',
        'landing.step1.title': 'أنشئ حسابك',
        'landing.step1.desc': 'سجّل في ثوانٍ — مجاني تماماً.',
        'landing.step2.title': 'ابدأ جلسة',
        'landing.step2.desc': 'اختر مادة، حدد ساعة إيقاف أو مؤقت، واضغط ابدأ.',
        'landing.step3.title': 'راجع تقدمك',
        'landing.step3.desc': 'تحقق من لوحة التحليلات لترى كيف تتحسن.',
        'landing.cta.heading': 'مستعد للتحكم في وقت دراستك؟',
        'landing.cta.subheading': 'انضم إلى StudyTracker وابنِ العادات التي تقود للنجاح.',
        'landing.cta.button': 'ابدأ التتبع الآن',

        // Dashboard
        'dashboard.title': 'لوحة الدراسة',
        'dashboard.subtitle': 'تتبع تقدمك وحافظ على حماسك',
        'dashboard.new_session': 'جلسة جديدة',
        'dashboard.total_time': 'إجمالي وقت الدراسة',
        'dashboard.total_sessions': 'إجمالي الجلسات',
        'dashboard.recent': 'الجلسات الأخيرة',
        'dashboard.view_analytics': '← عرض التحليلات',
        'dashboard.stopwatch': '⏱️ ساعة إيقاف',
        'dashboard.timer': '⏰ مؤقت',
        'dashboard.empty_title': 'لا توجد جلسات بعد',
        'dashboard.empty_text': 'ابدأ أول جلسة دراسية لتتبع تقدمك!',
        'dashboard.start': 'ابدأ الدراسة',

        // Session Page
        'session.material_label': 'ماذا تدرس؟',
        'session.material_placeholder': '-- اختر مادة (اختياري) --',
        'session.stopwatch': '⏱️ ساعة إيقاف',
        'session.timer': '⏰ مؤقت',
        'session.set_duration': 'اضبط مدة المؤقت',
        'session.hours': 'ساعات',
        'session.minutes': 'دقائق',
        'session.seconds': 'ثوانٍ',
        'session.start': 'ابدأ',
        'session.pause': 'إيقاف مؤقت',
        'session.resume': 'استئناف',
        'session.stop': 'إيقاف وحفظ',
        'session.reset': 'إعادة تعيين',
        'session.back': 'العودة إلى لوحة التحكم ←',
        'session.complete': 'اكتملت الجلسة!',
        'session.studied_for': 'درست لمدة ',
        'session.view_dashboard': 'عرض لوحة التحكم',
        'session.new_session': 'جلسة جديدة',
        'session.ready': 'جاهز للبدء',
        'session.in_progress': 'الجلسة قيد التقدم...',
        'session.counting_down': 'المؤقت يعد تنازلياً...',
        'session.paused': 'الجلسة متوقفة',
        'session.timer_complete': 'اكتمل المؤقت!',
        'session.preset_1h': 'ساعة',

        // Analytics
        'analytics.title': 'تحليلات الدراسة',
        'analytics.subtitle': 'حلل أنماط دراستك وتقدمك',
        'analytics.week': 'هذا الأسبوع',
        'analytics.month': 'هذا الشهر',
        'analytics.custom': 'نطاق مخصص',
        'analytics.start_date': 'تاريخ البداية',
        'analytics.end_date': 'تاريخ النهاية',
        'analytics.apply': 'تطبيق',
        'analytics.total_hours': 'إجمالي الساعات',
        'analytics.sessions': 'الجلسات',
        'analytics.avg_session': 'متوسط الدقائق/جلسة',
        'analytics.daily_chart': 'وقت الدراسة اليومي (بالدقائق)',
        'analytics.material_chart': 'توزيع المواد',

        // Materials
        'materials.title': '📚 موادي',
        'materials.subtitle': 'إدارة مواد وموضوعات الدراسة',
        'materials.back': 'العودة إلى لوحة التحكم ←',
        'materials.add_title': 'إضافة مادة جديدة',
        'materials.name_label': 'اسم المادة',
        'materials.name_placeholder': 'مثال: رياضيات، فيزياء',
        'materials.color_label': 'اللون',
        'materials.add_btn': 'إضافة مادة',
        'materials.your_materials': 'موادك',
        'materials.sessions_suffix': 'جلسات',
        'materials.empty_title': 'لا توجد مواد بعد',
        'materials.empty_text': 'أضف أول مادة دراسية أعلاه لبدء تنظيم جلساتك!',
        'materials.confirm_delete': 'هل أنت متأكد أنك تريد حذف هذه المادة؟',

        // Semesters
        'semesters.title': '🎓 فصولي الدراسية',
        'semesters.subtitle': 'نظم دراستك حسب الفصل',
        'semesters.back': 'العودة إلى لوحة التحكم ←',
        'semesters.add_title': 'إنشاء فصل دراسي جديد',
        'semesters.name_label': 'اسم الفصل',
        'semesters.name_placeholder': 'مثال: خريف 2026، ربيع 2026',
        'semesters.add_btn': 'إنشاء الفصل',
        'semesters.your_semesters': 'فصولك الدراسية',
        'semesters.empty_title': 'لا توجد فصول دراسية بعد',
        'semesters.empty_text': 'أنشئ أول فصل دراسي لتنظيم دراستك!',

        // Profile
        'profile.joined': 'انضم في',
        'profile.active': 'نشط',
        'profile.current_semester': 'الفصل الحالي',
        'profile.total_hours': 'إجمالي الساعات',
        'profile.sessions': 'إجمالي الجلسات',
        'profile.materials': 'تقدم المواد',
        'profile.no_materials': 'لم تدرس أي مواد بعد',
        'profile.start_tracking': 'ابدأ جلسة لتتبع تقدمك!',
        'profile.start_session': 'ابدأ جلسة',

        // Auth
        'auth.login_title': 'مرحباً بعودتك',
        'auth.login_subtitle': 'سجّل الدخول لمتابعة تتبع جلسات دراستك',
        'auth.username': 'اسم المستخدم',
        'auth.password': 'كلمة المرور',
        'auth.signin_btn': 'تسجيل الدخول',
        'auth.no_account': 'ليس لديك حساب؟ ',
        'auth.create_one': 'أنشئ واحداً',
        'auth.register_title': 'إنشاء حساب',
        'auth.register_subtitle': 'ابدأ تتبع جلسات دراستك اليوم',
        'auth.confirm_password': 'تأكيد كلمة المرور',
        'auth.create_btn': 'إنشاء حساب',
        'auth.have_account': 'لديك حساب بالفعل؟ ',
        'auth.signin_link': 'سجّل الدخول',
    }
};

// ========================================
// Language Switcher Logic
// ========================================

function setLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            el.textContent = t[key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) {
            el.placeholder = t[key];
        }
    });

    // Set direction and language
    const html = document.documentElement;
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
    }

    // Save preference
    localStorage.setItem('language', lang);

    // Update toggle button text (desktop & mobile)
    const toggles = document.querySelectorAll('.lang-toggle, .lang-toggle-mobile');
    toggles.forEach(toggle => {
        const langLabel = toggle.querySelector('.lang-label');
        if (langLabel) {
            langLabel.textContent = lang === 'ar' ? 'EN' : 'عر';
        }
    });
}

function getCurrentLanguage() {
    return localStorage.getItem('language') || 'en';
}

function toggleLanguage() {
    const current = getCurrentLanguage();
    const next = current === 'en' ? 'ar' : 'en';
    setLanguage(next);
}

// Apply saved language on load
document.addEventListener('DOMContentLoaded', function () {
    const saved = getCurrentLanguage();
    if (saved && saved !== 'en') {
        setLanguage(saved);
    }

    // Bind toggle buttons
    const toggles = document.querySelectorAll('.lang-toggle, .lang-toggle-mobile');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', toggleLanguage);
    });
});
