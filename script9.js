/* ============================================ */
/* دسته‌بندی‌ها                                 */
/* ============================================ */
const categories = [
    { id: 'kif', name: 'کیف', image: 'kif picture/ChatGPT Image Aug 31, 2026, 09_08_10 PM.png' },
    { id: 'shal', name: 'شال', image: 'kif picture/ChatGPT Image Aug 31, 2026, 09_05_58 PM.png' },
    { id: 'roosari', name: 'روسری', image: 'kif picture/ChatGPT Image Aug 31, 2026, 09_10_15 PM.png' },
    { id: 'accessory', name: 'اکسسوری', image: 'kif picture/ChatGPT Image Aug 31, 2026, 09_13_28 PM.png' }
];

/* ============================================ */
/* لیست محصولات                                 */
/* ============================================ */
const products = [

    /* ========== کیف (10 تا) ========== */
    {
        id: 1,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif1/400/400',
        title: 'کیف دستی طرح میو میو مشکی',
        description: 'فوق العاده شیک 👌🥰\nدر سه رنگ 🖤🤍💓\nبند بلند قابل تنظیم ✅\nجنس یراق و رویه وارداتی ✅',
        price: '۱,۷۹۸,۰۰۰ تومان',
        views: 2
    },
    {
        id: 2,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif2/400/400',
        title: 'کیف دستی طرح میو میو کرمی',
        description: 'فوق العاده شیک 🤩\nبند بلند هم داره ✅\nدو رنگ ترند و تابستونی ✅',
        price: '۱,۳۹۸,۰۰۰ تومان',
        views: 0
    },
    {
        id: 3,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif3/400/400',
        title: 'کیف پاسپورتی',
        description: 'هم برای روزمره هم مهمونی شیک و کاربردیه\nگوشی داخلش جا میشه\nدو قسمت مجزا داره\nپنج رنگ شیک',
        price: '۸۹۰,۰۰۰ تومان',
        views: 1
    },
    {
        id: 4,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif4/400/400',
        title: 'کیف پچ زنجیری کوچک',
        description: 'کیف پچ کوچک و شیک با بند زنجیری\nمناسب برای مجالس\nجیب داخلی و زیپ محکم',
        price: '۳۷۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 5,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif5/400/400',
        title: 'کیف دوشی زنانه',
        description: 'کیف دوشی بزرگ با بند قابل تنظیم\nجنس چرم مصنوعی باکیفیت\nمناسب برای استفاده روزمره',
        price: '۱,۱۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 6,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif6/400/400',
        title: 'کیف کراس‌بادی مینی',
        description: 'کیف کراس‌بادی کوچک و شیک\nبند چرمی قابل تنظیم\nمناسب برای خرید و پیاده‌روی',
        price: '۹۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 7,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif7/400/400',
        title: 'کیف کلایچی زنانه',
        description: 'کیف کلایچی با طراحی مدرن\nفضای داخلی جادار\nزیپ محکم و دوخت عالی',
        price: '۱,۲۸۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 8,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif8/400/400',
        title: 'کیف مجلسی طلایی',
        description: 'کیف مجلسی با رنگ طلایی\nمناسب برای عروسی و مهمانی\nزنجیر دسته بلند',
        price: '۱,۶۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 9,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif9/400/400',
        title: 'کیف لپ‌تاپ زنانه',
        description: 'کیف لپ‌تاپ با رویه مخمل\nمحافظ داخلی نرم\nمناسب لپ‌تاپ ۱۴ اینچ',
        price: '۱,۴۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 10,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif10/400/400',
        title: 'کیف دستی ساده مشکی',
        description: 'کیف دستی ساده و مینیمال\nمناسب برای محیط کار\nدوخت تمیز و یراق باکیفیت',
        price: '۷۸۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 11,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif10/400/400',
        title: 'کیف دستی ساده مشکی',
        description: 'کیف دستی ساده و مینیمال\nمناسب برای محیط کار\nدوخت تمیز و یراق باکیفیت',
        price: '۷۸۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 12,
        category: 'kif',
        image: 'https://picsum.photos/seed/kif10/400/400',
        title: 'کیف دستی ساده مشکی',
        description: 'کیف دستی ساده و مینیمال\nمناسب برای محیط کار\nدوخت تمیز و یراق باکیفیت',
        price: '۷۸۰,۰۰۰ تومان',
        views: 0
    },

    /* ========== شال (10 تا) ========== */
    {
        id: 13,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal1/400/400',
        title: 'شال حریر دور دانتل',
        description: 'لطافت حریر، ظرافت دانتل ✨\nیه انتخاب خاص برای خانم‌ها 🤎\nسبک، خوش‌استایل و مناسب مجلسی 🌿',
        price: '۱۸۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 14,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal2/400/400',
        title: 'شال ابریشم گلدوزی',
        description: 'شال ابریشم با گلدوزی دستی\nبسیار نرم و لطیف\nمناسب برای استایل‌های خاص',
        price: '۳۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 15,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal3/400/400',
        title: 'شال حریر ساده کرمی',
        description: 'شال حریر ساده و شیک\nرنگ کرمی ملایم\nقابلیت ست با هر استایلی',
        price: '۱۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 16,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal4/400/400',
        title: 'شال پشمی زمستانی',
        description: 'شال پشمی گرم و نرم\nمناسب برای فصل سرما\nرنگ‌بندی متنوع',
        price: '۲۱۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 17,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal5/400/400',
        title: 'شال نخ‌دار رنگی',
        description: 'شال نخ‌دار با رنگ‌های شاد\nطرح خاص و متفاوت\nمناسب جوانان',
        price: '۱۷۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 18,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal6/400/400',
        title: 'شال حریر طرح‌دار',
        description: 'شال حریر با طرح‌های زیبا\nکیفیت بالا و دوخت عالی\nمناسب مهمانی و مجالس',
        price: '۲۴۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 19,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal7/400/400',
        title: 'شال لینن تابستانی',
        description: 'شال لینن نرم و خنک\nمناسب فصل بهار و تابستان\nرنگ‌های پاستلی',
        price: '۱۹۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 20,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal8/400/400',
        title: 'شال کشمیر لوکس',
        description: 'شال کشمیر اصل و لوکس\nبسیار نرم و گرم\nهدیه‌ای خاص برای عزیزان',
        price: '۵۸۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 21,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal9/400/400',
        title: 'شال ساتن مجلسی',
        description: 'شال ساتن با براقیت ملایم\nمناسب استایل‌های مجلسی\nرنگ‌بندی شیک',
        price: '۲۶۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 22,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal10/400/400',
        title: 'شال حریر مشکی ساده',
        description: 'شال حریر مشکی ساده و کلاسیک\nهر استایلی رو کامل میکنه\nکیفیت عالی',
        price: '۱۶۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 23,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal10/400/400',
        title: 'شال حریر مشکی ساده',
        description: 'شال حریر مشکی ساده و کلاسیک\nهر استایلی رو کامل میکنه\nکیفیت عالی',
        price: '۱۶۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 24,
        category: 'shal',
        image: 'https://picsum.photos/seed/shal10/400/400',
        title: 'شال حریر مشکی ساده',
        description: 'شال حریر مشکی ساده و کلاسیک\nهر استایلی رو کامل میکنه\nکیفیت عالی',
        price: '۱۶۵,۰۰۰ تومان',
        views: 0
    },

    /* ========== روسری (10 تا) ========== */
    {
        id: 25,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo1/400/400',
        title: 'روسری ابریشم ساده',
        description: 'روسری ابریشم نرم و لطیف\nرنگ‌بندی متنوع\nمناسب استفاده روزمره',
        price: '۱۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 26,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo2/400/400',
        title: 'روسری جیکارد طرح‌دار',
        description: 'روسری جیکارد با طرح‌های خاص\nبافت ظریف و زیبا\nمناسب استایل‌های شیک',
        price: '۱۸۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 27,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo3/400/400',
        title: 'روسری حریر گل‌دار',
        description: 'روسری حریر با طرح گل\nبسیار شیک و زنانه\nمناسب مهمانی',
        price: '۲۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 28,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo4/400/400',
        title: 'روسری ساتن تیره',
        description: 'روسری ساتن با رنگ‌های تیره\nبراقیت ملایم\nقابلیت ست آسان',
        price: '۱۴۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 29,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo5/400/400',
        title: 'روسری نخ‌دار بهاری',
        description: 'روسری نخ‌دار با طرح‌های بهاری\nرنگ‌های شاد و ملایم\nمناسب فصل بهار',
        price: '۱۳۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 30,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo6/400/400',
        title: 'روسری لینن ساده',
        description: 'روسری لینن ساده و خنک\nمناسب تابستان\nرنگ‌های پاستلی شیک',
        price: '۱۱۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 31,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo7/400/400',
        title: 'روسری ابریشم چهارگوش',
        description: 'روسری ابریشم مربعی\nطرح کلاسیک و زیبا\nمناسب استایل‌های سنتی',
        price: '۲۰۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 32,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo8/400/400',
        title: 'روسری پلیسه رنگی',
        description: 'روسری پلیسه با رنگ‌های شاد\nبافت خاص و متفاوت\nمناسب جوانان',
        price: '۹۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 33,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo9/400/400',
        title: 'روسری حریر بزرگ',
        description: 'روسری حریر سایز بزرگ\nپوشش کامل و شیک\nمناسب استایل‌های رسمی',
        price: '۲۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 34,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo10/400/400',
        title: 'روسری ساتن گل‌کوچک',
        description: 'روسری ساتن با طرح گل کوچک\nظریف و زنانه\nرنگ‌بندی متنوع',
        price: '۱۶۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 35,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo10/400/400',
        title: 'روسری ساتن گل‌کوچک',
        description: 'روسری ساتن با طرح گل کوچک\nظریف و زنانه\nرنگ‌بندی متنوع',
        price: '۱۶۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 36,
        category: 'roosari',
        image: 'https://picsum.photos/seed/roo10/400/400',
        title: 'روسری ساتن گل‌کوچک',
        description: 'روسری ساتن با طرح گل کوچک\nظریف و زنانه\nرنگ‌بندی متنوع',
        price: '۱۶۰,۰۰۰ تومان',
        views: 0
    },

    /* ========== اکسسوری (10 تا) ========== */
    {
        id: 37,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc31/400/400',
        title: 'گردنبند چرم با آویز فلزی',
        description: 'گردنبند چرم طبیعی با آویز برنجی\nطراحی مینیمال و شیک\nمناسب ست با لباس‌های کژوال',
        price: '۲۳۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 38,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc32/400/400',
        title: 'دستبند چرم مردانه',
        description: 'دستبند چرم طبیعی با بند استیل\nطراحی کلاسیک و مردانه\nمناسب برای هدیه',
        price: '۱۸۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 39,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc33/400/400',
        title: 'انگشتر استیل طرح پروانه',
        description: 'انگشتر استیل ضد زنگ\nآبکاری تیتانیوم\nبدون تغییر رنگ',
        price: '۱۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 40,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc34/400/400',
        title: 'گردنبند مروارید مصنوعی',
        description: 'گردنبند مروارید با ظاهر طبیعی\nبند رشته‌ای مقاوم\nمناسب مجالس',
        price: '۱۹۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 41,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc35/400/400',
        title: 'ساعت مچی استیل زنانه',
        description: 'ساعت مچی استیل با بند ضد حساسیت\nصفحه شیشه‌ای مقاوم\nطراحی شیک و مدرن',
        price: '۸۹۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 42,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc36/400/400',
        title: 'هندزفری بلوتوثی بی‌سیم',
        description: 'کیفیت صدای فوق‌العاده\nباتری ماندگار تا ۲۴ ساعت\nمقاوم در برابر آب',
        price: '۴۵۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 43,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc37/400/400',
        title: 'آینه جیبی تزئینی',
        description: 'آینه جیبی با قاب فلزی\nطرح‌های تزئینی زیبا\nهدیه‌ای جذاب برای بانوان',
        price: '۶۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 44,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc38/400/400',
        title: 'حلقه نور رینگ لایت کوچک',
        description: 'رینگ لایت قابل حمل\n۳ سطح تنظیم روشنایی\nمناسب عکاسی سلفی',
        price: '۱۶۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 45,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc39/400/400',
        title: 'گلس سرامیک فول کاور',
        description: 'مقاومت ۹H در برابر خش\nضد اثر انگشت\nنصب آسان بدون حباب',
        price: '۹۵,۰۰۰ تومان',
        views: 0
    },
    {
        id: 46,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc40/400/400',
        title: 'شارژر همراه ۱۰۰۰۰ میلی‌آمپر',
        description: 'دو خروجی USB\nطراحی slim و سبک\nشارژ سریع با امنیت بالا',
        price: '۳۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 47,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc40/400/400',
        title: 'شارژر همراه ۱۰۰۰۰ میلی‌آمپر',
        description: 'دو خروجی USB\nطراحی slim و سبک\nشارژ سریع با امنیت بالا',
        price: '۳۲۰,۰۰۰ تومان',
        views: 0
    },
    {
        id: 48,
        category: 'accessory',
        image: 'https://picsum.photos/seed/acc40/400/400',
        title: 'شارژر همراه ۱۰۰۰۰ میلی‌آمپر',
        description: 'دو خروجی USB\nطراحی slim و سبک\nشارژ سریع با امنیت بالا',
        price: '۳۲۰,۰۰۰ تومان',
        views: 0
    }
 
    
];

/* ============================================ */
/* ✏️ آیدی ایتای شما - برای خرید نهایی کالا      */
/* ============================================ */
const EITAA_ID = 'hana_accessory';

/* ============================================ */
/* عناصر صفحه                                   */
/* ============================================ */
const pageLogin = document.getElementById('page-login');
const loginModal = document.getElementById('login-modal');
const btnLoginTrigger = document.getElementById('btn-login-trigger');
const mainHeader = document.getElementById('main-header');
const displayUsername = document.getElementById('display-username');
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMobile = document.getElementById('nav-mobile');
const productsGridHome = document.getElementById('products-grid-home');
const productsGridPage = document.getElementById('products-grid-page');
const pageHome = document.getElementById('page-home');
const pageProducts = document.getElementById('page-products');
const pageAbout = document.getElementById('page-about');
const pageContact = document.getElementById('page-contact');
const pageDetail = document.getElementById('page-detail');
const pageOrders = document.getElementById('page-orders');
const detailImage = document.getElementById('detail-image');
const detailTitle = document.getElementById('detail-title');
const detailDesc = document.getElementById('detail-desc');
const detailPrice = document.getElementById('detail-price');
const btnFinalBuy = document.getElementById('btn-final-buy');

/* متغیرهای مربوط به پروفایل و سفارشات */
const headerLoginTrigger = document.getElementById('header-login-trigger');
const btnGotoLogin = document.getElementById('btn-goto-login');
const headerUser = document.getElementById('header-user');
const profileMenu = document.getElementById('profile-menu');
const btnGoOrders = document.getElementById('btn-go-orders');
const btnLogout = document.getElementById('btn-logout');
const ordersList = document.getElementById('orders-list');

/* متغیرهای مربوط به محصول جاری و سفارشات */
let currentProduct = null;
let orderItems = JSON.parse(localStorage.getItem('hana_orders') || '[]');
let generatedOtp = '';

/* ============================================ */
/* توابع کمکی سبد خرید و وضعیت سفارش           */
/* ============================================ */
function saveOrders() {
    localStorage.setItem('hana_orders', JSON.stringify(orderItems));
}

function getStatusHtml(order, index) {
    let statusText = '';
    let statusClass = '';
    let btnHtml = '';

    if (order.status === 'sent') {
        statusText = 'محصول فرستاده شد';
        statusClass = 'status-sent';
        btnHtml = `<button class="order-status-btn" data-index="${index}" data-new-status="delivered">تغییر وضعیت به: به دست خریدار رسید</button>`;
    } else if (order.status === 'delivered') {
        statusText = 'محصول به دست خریدار رسید';
        statusClass = 'status-delivered';
    } else {
        statusText = 'خرید انجام شد و منتظر فروشنده باشید !';
        statusClass = 'status-pending';
        btnHtml = `<button class="order-status-btn" data-index="${index}" data-new-status="sent">تغییر وضعیت به: ارسال شد</button>`;
    }

    return `<span class="order-status ${statusClass}">${statusText}</span>${btnHtml}`;
}

function renderOrders() {
    ordersList.innerHTML = '';
    if (orderItems.length === 0) {
        ordersList.innerHTML = `
            <div class="orders-empty">
                <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
                <p style="font-size: 1.1rem; font-weight: 700;">سفارشی ثبت نشده است!</p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem;">با زدن دکمه "خرید نهایی کالا" در صفحه محصولات، سفارشات شما اینجا نمایش داده می‌شود.</p>
            </div>
        `;
        return;
    }

    orderItems.forEach(function (order, index) {
        var itemDiv = document.createElement('div');
        itemDiv.className = 'order-item';
        itemDiv.style.animationDelay = (index * 0.1) + 's';
        
        itemDiv.innerHTML = `
            <img src="${order.image}" alt="${order.title}" class="order-item-img">
            <div class="order-item-info">
                <h3 class="order-item-title">${order.title}</h3>
                <p class="order-item-price">${order.price}</p>
                ${getStatusHtml(order, index)}
            </div>
            <div class="order-actions">
                <button class="order-btn plus" data-index="${index}">+</button>
                <span class="order-count">${order.count}</span>
                <button class="order-btn ${order.count === 1 ? 'remove' : ''}" data-index="${index}">−</button>
            </div>
        `;
        
        ordersList.appendChild(itemDiv);
    });
}

/* ============================================ */
/* سیستم ثبت نام ۴ مرحله‌ای                     */
/* ============================================ */
function goToStep(stepNumber) {
    document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.step').forEach(el => { el.classList.remove('active'); el.classList.remove('done'); });
    document.querySelectorAll('.step-line').forEach(el => el.classList.remove('done'));

    document.getElementById('step-' + stepNumber).classList.add('active');
    
    for (let i = 1; i < stepNumber; i++) {
        document.getElementById('step-ind-' + i).classList.add('done');
        if (document.getElementById('line-' + i)) document.getElementById('line-' + i).classList.add('done');
    }
    document.getElementById('step-ind-' + stepNumber).classList.add('active');
}

/* مرحله ۱: شماره موبایل */
document.getElementById('input-phone').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
});
/* رفتن به مرحله بعد با زدن اینتر */
document.getElementById('input-phone').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-step-1-next').click();
    }
});

document.getElementById('btn-step-1-next').addEventListener('click', function() {
    const phone = document.getElementById('input-phone').value.trim();
    const err = document.getElementById('error-phone');
    if (phone.length !== 11 || !phone.startsWith('09')) { 
        err.textContent = 'شماره باید ۱۱ رقم و با 09 شروع شود.'; 
        return; 
    }
    err.textContent = '';
    
    /* ✏️ تولید کد تصادفی (فعلاً نمایشی تا زمان گرفتن هاست) */
    generatedOtp = Math.floor(10000 + Math.random() * 90000).toString();
    document.getElementById('fake-otp-code').textContent = generatedOtp;
    document.getElementById('show-phone').textContent = phone;
    goToStep(2);
});

/* مرحله ۲: کد امنیتی */
document.getElementById('input-otp').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
});
/* رفتن به مرحله بعد با زدن اینتر */
document.getElementById('input-otp').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-step-2-next').click();
    }
});

document.getElementById('btn-step-2-next').addEventListener('click', function() {
    const otp = document.getElementById('input-otp').value.trim();
    const err = document.getElementById('error-otp');
    if (otp !== generatedOtp) { 
        err.textContent = 'کد وارد شده اشتباه است.'; 
        return; 
    }
    err.textContent = '';
    goToStep(3);
});

/* مرحله ۳: آدرس و کد پستی */
document.getElementById('input-postal').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
});
/* رفتن به مرحله بعد با زدن اینتر روی فیلد آدرس */
document.getElementById('input-address').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-step-3-next').click();
    }
});

document.getElementById('btn-step-3-next').addEventListener('click', function() {
    const postal = document.getElementById('input-postal').value.trim();
    const address = document.getElementById('input-address').value.trim();
    const errP = document.getElementById('error-postal');
    const errA = document.getElementById('error-address');
    
    errP.textContent = ''; errA.textContent = '';
    if (postal.length !== 10) { 
        errP.textContent = 'کد پستی باید دقیقاً ۱۰ رقم باشد.'; 
        return; 
    }
    if (address.length < 5) { 
        errA.textContent = 'لطفاً آدرس کامل را وارد کنید.'; 
        return; 
    }
    goToStep(4);
});

/* مرحله ۴: نام کاربری */
document.getElementById('input-username').addEventListener('input', function() {
    this.value = this.value.replace(/[^ا-یآئژپچکگ Loft«»\s]/g, '');
});
/* ثبت نام نهایی با زدن اینتر */
document.getElementById('input-username').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btn-final-register').click();
    }
});

document.getElementById('btn-final-register').addEventListener('click', function() {
    const username = document.getElementById('input-username').value.trim();
    const err = document.getElementById('error-username');
    if (username.length < 2) { 
        err.textContent = 'نام کاربری باید حداقل ۲ حرف فارسی باشد.'; 
        return; 
    }
    err.textContent = '';

    /* ذخیره اطلاعات کاربر در حافظه */
    const userData = {
        phone: document.getElementById('input-phone').value.trim(),
        username: username,
        postal: document.getElementById('input-postal').value.trim(),
        address: document.getElementById('input-address').value.trim()
    };

    localStorage.setItem('hana_user', JSON.stringify(userData));
    showMainSite(username);
});


/* ============================================ */
/* بررسی وضعیت لاگین و نمایش سایت               */
/* ============================================ */
/* ============================================ */
/* بررسی وضعیت لاگین و نمایش سایت               */
/* ============================================ */
/* ============================================ */
/* بررسی وضعیت لاگین و نمایش سایت               */
/* ============================================ */
function checkLogin() {
    const user = localStorage.getItem('hana_user');
    if (user) {
        /* اگه لاگین کرده بود، پروفایلش رو نشون بده */
        showMainSite(JSON.parse(user).username);
    } else {
        /* اگه لاگین نکرده بود، ببرش مستقیم صفحه اصلی */
        pageLogin.classList.add('hidden'); /* مخفی کردن صفحه خوش‌آمدگویی */
        mainHeader.classList.remove('hidden'); /* نمایش هدر */
        headerUser.classList.add('hidden'); /* مخفی کردن عکس پروفایل */
        headerLoginTrigger.classList.remove('hidden'); /* نمایش دکمه ثبت نام */
        navigateTo('home'); /* باز کردن صفحه اصلی */
    }
}

function showMainSite(username) {
    pageLogin.classList.add('hidden');
    loginModal.classList.add('hidden');
    mainHeader.classList.remove('hidden');
    headerLoginTrigger.classList.add('hidden');
    headerUser.classList.remove('hidden');
    displayUsername.textContent = username;
    navigateTo('home');
}

hamburgerBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    this.classList.toggle('open');
    navMobile.classList.toggle('show');
});

btnLoginTrigger.addEventListener('click', () => loginModal.classList.remove('hidden'));
btnGotoLogin.addEventListener('click', () => loginModal.classList.remove('hidden'));

/* بستن مودال با کلیک بیرون */
loginModal.addEventListener('click', function(e) { 
    if (e.target === loginModal) loginModal.classList.add('hidden'); 
});


/* ============================================ */
/* پروفایل، منوی کشویی و خروج از حساب          */
/* ============================================ */
headerUser.addEventListener('click', function(e) { 
    e.stopPropagation(); 
    profileMenu.classList.toggle('show'); 
});

document.addEventListener('click', function(e) { 
    if (!headerUser.contains(e.target)) profileMenu.classList.remove('show'); 
});

btnGoOrders.addEventListener('click', function() {
    profileMenu.classList.remove('show');
    renderOrders();
    navigateTo('orders');
    history.pushState(null, '', '#orders');
});

btnLogout.addEventListener('click', function() {
    profileMenu.classList.remove('show');
    localStorage.removeItem('hana_user');
    headerUser.classList.add('hidden');
    headerLoginTrigger.classList.remove('hidden');
    navigateTo('home');
});

/* رویدادهای دکمه + و - و تغییر وضعیت سفارش */
ordersList.addEventListener('click', function(e) {
    /* تغییر وضعیت سفارش */
    if (e.target.classList.contains('order-status-btn')) {
        let index = parseInt(e.target.getAttribute('data-index'));
        let newStatus = e.target.getAttribute('data-new-status');
        orderItems[index].status = newStatus;
        saveOrders();
        renderOrders();
        return;
    }

    /* دکمه‌های تعداد + و - */
    var btn = e.target.closest('.order-btn');
    if (!btn) return;
    var index = parseInt(btn.getAttribute('data-index'));
    
    if (btn.classList.contains('plus')) { 
        orderItems[index].count += 1; 
    } else if (btn.classList.contains('remove')) { 
        orderItems.splice(index, 1); 
    } else { 
        orderItems[index].count -= 1; 
    }
    
    saveOrders();
    renderOrders();
});


/* ============================================ */
/* منوی همبرگر و ناوبری (SPA)                  */
/* ============================================ */

function navigateTo(pageName) {
    hamburgerBtn.classList.remove('open'); 
    navMobile.classList.remove('show');
    
    const allPages = [pageHome, pageProducts, pageOrders, pageAbout, pageContact, pageDetail];
    allPages.forEach(p => { if(p) p.classList.add('hidden'); });
    
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    switch(pageName) {
        case 'home': pageHome.classList.remove('hidden'); setActiveLink('home'); break;
        case 'products': pageProducts.classList.remove('hidden'); setActiveLink('products'); break;
        case 'orders': pageOrders.classList.remove('hidden'); break;
        case 'about': pageAbout.classList.remove('hidden'); setActiveLink('about'); break;
        case 'contact': pageContact.classList.remove('hidden'); setActiveLink('contact'); break;
        case 'detail': pageDetail.classList.remove('hidden'); break;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveLink(p) { 
    document.querySelectorAll('.nav-link').forEach(l => { 
        if(l.getAttribute('data-page')===p) l.classList.add('active'); 
    }); 
}

document.querySelectorAll('.nav-link, [data-page]').forEach(el => {
    el.addEventListener('click', function(e) {
        if(this.tagName === 'A') e.preventDefault();
        const p = this.getAttribute('data-page');
        if(p) { 
            navigateTo(p); 
            history.pushState(null, '', '#'+p); 
        }
    });
});

window.addEventListener('popstate', function() {
    let h = window.location.hash.replace('#','') || 'home';
    if(['home','products','orders','about','contact','detail'].includes(h)) navigateTo(h); 
    else navigateTo('home');
});

/* ============================================ */
/* دسته‌بندی‌ها                                 */
/* ============================================ */
const categoriesGrid = document.getElementById('categories-grid');
const categoriesSection = document.getElementById('categories-section');
const categoryProductsSection = document.getElementById('category-products-section');
const catTitle = document.getElementById('cat-title');
const btnBackCat = document.getElementById('btn-back-cat');

function renderCategories() {
    categoriesGrid.innerHTML = '';
    categories.forEach(function(cat) {
        var count = products.filter(function(p) { return p.category === cat.id; }).length;
        var card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = '<img src="' + cat.image + '" alt="' + cat.name + '">' +
            '<div class="category-overlay">' +
            '<div><div class="category-name">' + cat.name + '</div>' +
            '<div class="category-count">' + count + ' محصول</div></div></div>';
        card.addEventListener('click', function() {
            openCategory(cat.id, cat.name);
        });
        categoriesGrid.appendChild(card);
    });
}

function openCategory(catId, catName) {
    var filtered = products.filter(function(p) { return p.category === catId; });
    catTitle.textContent = catName;
    categoriesSection.classList.add('hidden');
    categoryProductsSection.classList.remove('hidden');
    productsGridPage.innerHTML = '';
    filtered.forEach(function(p) { productsGridPage.appendChild(createProductCard(p)); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

btnBackCat.addEventListener('click', function() {
    categoryProductsSection.classList.add('hidden');
    categoriesSection.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================ */
/* محصولات و خرید                               */
/* ============================================ */
function createProductCard(p) {
    var card = document.createElement('div'); 
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-img-wrap">
            <img src="${p.image}" alt="${p.title}" loading="lazy">
            <div class="product-views">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <span>${p.views}</span>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${p.title}</h3>
            <p class="product-price">${p.price}</p>
            <button class="product-buy-btn" data-id="${p.id}">خرید کالا</button>
        </div>`;
    return card;
}

function renderProducts(grid, list) { 
    grid.innerHTML = ''; 
    var items = list || products;
    items.forEach(p => grid.appendChild(createProductCard(p))); 
}

document.addEventListener('click', function(e) {
    var btn = e.target.closest('.product-buy-btn');
    if (btn) {
        var prod = products.find(p => p.id === parseInt(btn.getAttribute('data-id')));
        if (prod) showProductDetail(prod);
    }
});

function showProductDetail(product) {
    currentProduct = product;
    product.views += 1;
    detailImage.src = product.image; 
    detailTitle.textContent = product.title;
    detailDesc.textContent = product.description; 
    detailPrice.textContent = product.price;

    navigateTo('detail'); 
    history.pushState(null, '', '#detail');
}

/* دکمه خرید نهایی کالا → اضافه به سفارشات */
btnFinalBuy.addEventListener('click', function() {
    if (!currentProduct) return;
    
    var existIndex = orderItems.findIndex(function(i) { return i.id === currentProduct.id; });
    if (existIndex !== -1) {
        orderItems[existIndex].count += 1;
    } else {
        orderItems.push({
            id: currentProduct.id,
            title: currentProduct.title,
            price: currentProduct.price,
            image: currentProduct.image,
            count: 1,
            status: 'pending'
        });
    }
    saveOrders();
    renderOrders();
    navigateTo('orders');
    history.pushState(null, '', '#orders');
});


/* ============================================ */
/* سیستم انیمیشن اسکرول                         */
/* ============================================ */
function initScrollAnimations() {
    var grids = [productsGridHome, productsGridPage];
    grids.forEach(g => { 
        if(!g) return; 
        g.querySelectorAll('.product-card').forEach((c,i) => { 
            c.classList.add('reveal'); 
            if(i<20) c.classList.add('reveal-delay-'+(i+1)); 
        }); 
    });
    
    document.querySelectorAll('.about-card, .contact-card').forEach(c => c.classList.add('reveal-left'));
    document.querySelectorAll('.btn-back').forEach(b => b.classList.add('reveal-scale'));

    var obs = new IntersectionObserver(entries => { 
        entries.forEach(e => { 
            if(e.isIntersecting) { 
                e.target.classList.add('visible'); 
                obs.unobserve(e.target); 
            } 
        }); 
    }, { rootMargin: '0px 0px -20px 0px', threshold: 0.1 });
    
    document.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach(el => obs.observe(el));
    
    var footer = document.getElementById('main-footer');
    if(footer) { 
        var fObs = new IntersectionObserver(entries => { 
            entries.forEach(e => { 
                if(e.isIntersecting) { 
                    e.target.classList.add('footer-visible'); 
                    fObs.unobserve(e.target); 
                } 
            }); 
        }, { threshold: 0.05 }); 
        fObs.observe(footer); 
    }
}

/* افکت نور خفیف دنبال‌کننده موس */
function initMouseLightEffect() {
    document.addEventListener('mousemove', function(e) {
        document.querySelectorAll('.product-card').forEach(card => {
            var r = card.getBoundingClientRect();
            var x = ((e.clientX - r.left) / r.width) * 100;
            var y = ((e.clientY - r.top) / r.height) * 100;
            if(x >= -20 && x <= 120 && y >= -20 && y <= 120) { 
                card.style.setProperty('--mouse-x', x+'%'); 
                card.style.setProperty('--mouse-y', y+'%'); 
            }
        });
    });
}

/* ============================================ */
/* شروع سایت                                     */
/* ============================================ */
renderProducts(productsGridHome, products.slice(0, 12));
renderProducts(productsGridPage);
renderCategories();
document.addEventListener('DOMContentLoaded', function() { 
    initScrollAnimations(); 
    initMouseLightEffect(); 
});
checkLogin();

(function () {
    var hash = window.location.hash.replace('#', '');
    var user = localStorage.getItem('hana_user');
    if (user && hash) {
        var validPages = ['home', 'products', 'orders', 'about', 'contact', 'detail'];
        if (validPages.indexOf(hash) !== -1) {
            navigateTo(hash);
        }
    }
})();