// Static fallback + shared constants. Live data comes from /api/* (mock/*.json).
// Do not treat MENU_ITEMS etc. as runtime data.
import type { MenuItem, Combo, OriginCard, Review, FaqItem } from './types'

export const IMG = {
  v60: '/images/v60.jpg',
  latte: '/images/latte.jpg',
  cold: '/images/cold.jpg',
  tea: '/images/tea.jpg',
  pastry: '/images/pastry.jpg',
  cheesecake: '/images/cheesecake.jpg',
  tiramisu: '/images/tiramisu.jpg',
  avocado: '/images/avocado.jpg',
  panini: '/images/panini.jpg',
  caesar: '/images/caesar.jpg',
  cafeSnow: '/images/cafe-snow.jpg',
  cafeNight: '/images/cafe-night.jpg',
  cafeAmbiance: '/images/cafe-ambiance.jpg',
  matcha: '/images/matcha.jpg',
}



export const TICKER_ITEMS = [
  'برشته\u200Cکاری روزانه · سرو تازه در فضای کلاسیک',
  'سفارش\u200Cگیری باز است · تا ۲۴:۰۰',
  'کد تخفیف ویژه: AURA10 (۱۰٪ تخفیف)',
]

export const MENU_ITEMS: MenuItem[] = [
  { id: 1, cat: 'brew', catTitle: 'دم\u200Cآوری تخصصی', name: 'قهوه دمی V60 اتیوپی', desc: 'نت\u200Cهای طعمی یاس، هلو و عسل طبیعی', price: 165000, img: IMG.v60, tag: 'پیشنهاد باریستا', available: true },
  { id: 2, cat: 'brew', catTitle: 'دم\u200Cآوری تخصصی', name: 'کمکس تک\u200Cخاستگاه کلمبیا', desc: 'دم\u200Cآوری شفاف با عطر کارامل و مرکبات', price: 185000, img: IMG.v60, tag: '', available: true },
  { id: 3, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'لته وانیل ماداگاسکار', desc: 'دبل شات عربیکا با شیر بخارداده\u200Cشده', price: 135000, img: IMG.latte, tag: 'پرفروش', available: true },
  { id: 4, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'اسپرسو دبل کلاسیک', desc: 'رُست مدیوم-دارک با کرمای مخملی', price: 95000, img: IMG.latte, tag: '', available: true },
  { id: 5, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'کورتادو اسپانیایی', desc: 'تعادل دقیق اسپرسو دبل و شیر گرم', price: 115000, img: IMG.latte, tag: '', available: true },
  { id: 6, cat: 'cold', catTitle: 'نوشیدنی سرد', name: 'آیس آمریکانو', desc: 'دبل اسپرسو روی یخ شفاف', price: 110000, img: IMG.cold, tag: '', available: true },
  { id: 7, cat: 'cold', catTitle: 'نوشیدنی سرد', name: 'آیس ماچا لته', desc: 'ماچای تشریفاتی ژاپن با شیر جو دوسر', price: 175000, img: IMG.matcha, tag: 'شیر گیاهی', available: true },
  { id: 8, cat: 'tea', catTitle: 'دمنوش و چای', name: 'دمنوش به و زعفران', desc: 'دم\u200Cنوش آرام\u200Cبخش به تازه، زعفران و گل\u200Cسرخ', price: 125000, img: IMG.tea, tag: 'بدون کافئین', available: true },
  { id: 9, cat: 'tea', catTitle: 'دمنوش و چای', name: 'چای ماسالای اصیل', desc: 'چای سیاه ادویه\u200Cدار با شیر و دارچین', price: 130000, img: IMG.tea, tag: '', available: true },
  { id: 10, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'کروسان بادام برشته', desc: 'پخت روز با کره فرانسوی و کرم بادام', price: 145000, img: IMG.pastry, tag: 'تازه', available: true },
  { id: 11, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'تیرامیسو کلاسیک', desc: 'بیسکوییت ساوویاردی آغشته به اسپرسو', price: 165000, img: IMG.tiramisu, tag: '', available: true },
  { id: 12, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'چیزکیک سن\u200Cسباستین', desc: 'بافت خامه\u200Cای کاراملی با سس شکلات', price: 175000, img: IMG.cheesecake, tag: 'ناموجود', available: false },
  { id: 13, cat: 'food', catTitle: 'صبحانه و غذا', name: 'تست آووکادو خمیرترش', desc: 'نان خمیرترش دست\u200Cساز، آووکادو و لیمو', price: 210000, img: IMG.avocado, tag: 'گیاهی', available: true },
  { id: 14, cat: 'food', catTitle: 'صبحانه و غذا', name: 'پنی\u200Cنی مرغ و پستو', desc: 'فیله مرغ گریل، سس پستو و موزارلا', price: 265000, img: IMG.panini, tag: 'گرم', available: true },
  { id: 15, cat: 'food', catTitle: 'صبحانه و غذا', name: 'سالاد سزار گریل', desc: 'کاهو رسمی، مرغ گریل، پارمزان و کروتان', price: 285000, img: IMG.caesar, tag: '', available: true },
]

export const COMBOS: Combo[] = [
  { id: 1, badge: '۱۵٪ تخفیف ست', title: 'پکیج شب برفی', desc: 'لاته وانیل ماداگاسکار با شیر بخارداده\u200Cشده به همراه کروسان بادام برشته و داغ تنور.', oldPrice: 260000, newPrice: 220000, img: IMG.pastry, cartName: 'پکیج شب برفی (لاته وانیل + کروسان)' },
  { id: 2, badge: 'محبوب\u200Cترین انتخاب', title: 'ست کاپینگ دونفره', desc: 'دو فنجان قهوه دمی V60 اتیوپی با نت\u200Cهای یاس و عسل به همراه یک اسلایس چیزکیک سن\u200Cسباستین.', oldPrice: 465000, newPrice: 395000, img: IMG.cheesecake, cartName: 'ست کاپینگ دونفره (۲× V60 + چیزکیک)' },
]

export const ORIGINS: OriginCard[] = [
  { region: 'اتیوپی · یرگاچف', altitude: 'ارتفاع ۲۱۰۰ متر', name: 'واشِد گُدِب', desc: 'اسیدیته درخشان و لطیف با رایحه گل یاس، هلو سفید و پس\u200Cطعم عسل طبیعی.', roastLevel: 'لایت تا مدیوم', roastPercent: 42, tags: ['مناسب V60', 'کمکس', 'بسته ۲۵۰ گرم'] },
  { region: 'کلمبیا · هویلا', altitude: 'ارتفاع ۱۸۵۰ متر', name: 'پینک بوربن', desc: 'بادی مخملی و شیرینی طبیعی شکر قهوه\u200Cای همراه با نت\u200Cهای پرتقال خونی و کارامل.', roastLevel: 'مدیوم متعادل', roastPercent: 65, tags: ['اسپرسو تک\u200Cخاستگاه', 'آئروپرس', 'بسته ۲۵۰ گرم'] },
  { region: 'گواتمالا · آنتیگوا', altitude: 'ارتفاع ۱۶۵۰ متر', name: 'لا فولیا', desc: 'طعم عمیق شکلات تلخ ۷۰٪، فندق بوداده و بافتی غلیظ و ماندگار برای شب\u200Cهای سرد.', roastLevel: 'مدیوم دارک', roastPercent: 82, tags: ['اسپرسو بار', 'موکاپات', 'بسته ۲۵۰ گرم'] },
]

export const REVIEWS: Review[] = [
  { stars: '★★★★★', text: '«نورپردازی نئون آبی در کنار گرمای قهوه\u200Cهای دمی V60 فضای منحصربه\u200Cفردی ساخته. برای کار شبانه و جلسه همیشه میز ۴ فرشته را رزرو می\u200Cکنم.»', author: 'سارا محمدی', meta: 'شعبه فرشته · مهمان ثابت' },
  { stars: '★★★★★', text: '«چیزکیک سن\u200Cسباستین با سس شکلات گرم و کورتادو بهترین ترکیب زمستانی اینجاست. سفارش از روی میز هم خیلی سریع به دستمان رسید.»', author: 'امیرحسین رضایی', meta: 'شعبه الهیه · سفارش حضوری' },
  { stars: '★★★★★', text: '«کیفیت دانه\u200Cهای رُست هفتگی فوق\u200Cالعاده است. هر بار بسته ۲۵۰ گرمی کلمبیا را می\u200Cگیرم و باریستاها دقیق متناسب با آسیاب من تنظیم می\u200Cکنند.»', author: 'نیلوفر کریمی', meta: 'عضو باشگاه آورا' },
]

export const FAQS: FaqItem[] = [
  { q: 'آیا میزهای کافه برای کار با لپ\u200Cتاپ و مطالعه مناسب هستند؟', a: 'بله، تمامی میزهای سالن اصلی دارای پریز برق اختصاصی و اینترنت پرسرعت مهمان (Aura_Cafe_Guest) هستند. همچنین بخش تراس سرپوشیده با گرمایش زمستانی برای گفتگوهای دوستانه در نظر گرفته شده است.' },
  { q: 'سفارش بیرون\u200Cبر در هوای سرد چگونه بسته\u200Cبندی می\u200Cشود؟', a: 'نوشیدنی\u200Cهای داغ در لیوان\u200Cهای دوجداره حرارتی با درب قفل\u200Cشونده و هولدر عایق ارسال می\u200Cشوند تا تا ۴۵ دقیقه دمای مطلوب خود را حفظ کنند.' },
  { q: 'آیا امکان خرید دانه قهوه با آسیاب دلخواه وجود دارد؟', a: 'تمامی دانه\u200Cهای رُست هفتگی در بسته\u200Cهای ۲۵۰ گرمی و ۱ کیلویی به\u200Cصورت دانه کامل یا آسیاب\u200Cشده دقیق برای اسپرسوساز خانگی، موکاپات، V60 و فرنچ\u200Cپرس عرضه می\u200Cشوند.' },
  { q: 'چطور از تخفیف\u200Cهای باشگاه مشتریان آورا استفاده کنم؟', a: 'با هر سفارش حضوری یا آنلاین امتیاز قطبی دریافت می\u200Cکنید و می\u200Cتوانید از بخش «باشگاه» در بالای صفحه یا کد تخفیف فصلی AURA10 هنگام تسویه استفاده کنید.' },
]

export const BRANCHES = [
  { name: 'فرشته', address: 'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸' },
  { name: 'الهیه', address: 'تهران، الهیه، خیابان چناران، پلاک ۹' },
  { name: 'شهرک غرب', address: 'تهران، شهرک غرب، بلوار دادمان، پلاک ۴۲' },
]

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'همه موارد',
  espresso: 'اسپرسو بار',
  brew: 'دم‌آوری تخصصی',
  cold: 'نوشیدنی سرد',
  tea: 'دمنوش و چای',
  pastry: 'کیک و شیرینی',
  food: 'صبحانه و غذا',
}