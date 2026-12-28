import type { MenuItem, Combo, OriginCard, Review, FaqItem } from './types'

const U = {
  v60: 'https://lh3.googleusercontent.com/aida/ALJJyrC4RoBjUJmRb17Lqbd0gnkotl6W-wc__U0ZkJdbaEMVpPLpoRbH6lvifughErrcJlT2TesJXvjW4P_KSUsInTcDrGIRyX54LFoT2xq_f7VxliTK2NrTI8NLGE9RRYhkywaexCgnGzRdVfPnd1fRUE13FLqLe1kjlksoHKlCS2vDG_aFn4xZe2LO_uwbxy2lepk5XyHWcU83jMHHvbxqh6RogyOH_UT9gIWahT3g7vxXxqdoktnHAw',
  latte: 'https://lh3.googleusercontent.com/aida/ALJJyrATwNuKLOqyd-7Ha3nq7lmM5rWBLuhAxWmU-ZxZM4Xrxa-NlJV0CxR7m2ayOuUKn7BiNpirl3YbOUmiDHoAAgW2cKDlhICbVIX1UDAR5Ox7ILKaXbI1qoYAon1OfgLYdIjWwBf3d32QeB4FhPhCuvvlxMRumFBKaBzGQLQj0Gx3ZBltXunCRJepbM-lkUl9hGHqz2yliz7GS7MjAKNjrUSICn-uSgVB8sUL3BltrMTEGqz-MajBug',
  cold: 'https://lh3.googleusercontent.com/aida/ALJJyrDHalBTq-twJThyLo5JaJKyRPFyKBx0WnctzjHZcZSfKIDlnQMKAlZwbbkfaLHew3zvGrNDo80WABb4eslv2StrP2AUXMR30Fanr5T0zDOq5mP1enxyAEHMJR8qrGDb1vdyiYGyKOBTKPLGEREAqHNtlBXXZRMO4u04L7t0y6wJmBxbwXq_3n7UNTMZPfQr9RWskTKDRJwNdcC6m4oIq4UCiR4RuMQrtIlNZrlGeHMFv4Jdl-mxi08d',
  tea: 'https://lh3.googleusercontent.com/aida/ALJJyrCqWSS0x8V7RU23ZorUB9dQgP8T2kc8eHpZcMajZx_OCNPHkJbuI6knRVpR4uPehsp2V_cPbEmg0PlNEsPqbCNZoFz6MPg88fXOZYsIK5l2viaXDuvb9Q0yXvq0ADo1VdX_bcQrEHbdOyWsH6l40PPGU0ip9SgFFVjGHkvKQ7hk0ooV-482-Xfb4I44bbPXqvBkXpMDJ52xISfR23IYT1pjRkzKXNFPzsg06cmxY5YInhsaog',
  pastry: 'https://lh3.googleusercontent.com/aida/ALJJyrDwMh2TaIJFPjqQauzfF7ik9be52Vu3L3HHZCna5sOrIXgU8_rlstjPTgejgUR02PdPiwwYlVxUO2V4DqODyTrlOn9QOd0c5QlzwvD3KCyLOlcUmqno99qCReBkgZOFhXxnHcmhgtSYO6nZLl3Nh6mObgf5VlGNVfjvy_FpHgb372BI49t2LaGLGQMKMQNKi_YGh7n_HdjyuhK60J5DgsHn4KSsfMKBeg9M808NmcwgkRI3xNiv52umTfU',
  cheesecake: 'https://lh3.googleusercontent.com/aida/ALJJyrBZywxGyCA-29gcdC-uaONA7eSokJ423h11oXxaLMbSFs-Iomo6LAWQaGe0lsJQ5oaGDlgR1eXhK4otIGEuyAMAZeT2vSifQCKE6bdmkXRkTnyF2DBR3UMDvKIQdl1gOYWP3Xb2QSamiufPTCSY08xvPiU3T0lPZ_WmIZCjFnhu6BpVqEfTUySSbG938RU2UsiTeJdWHS_A1bxnE3BIdG2okT1yqxVwSFnNDnwXNd9DzE7HDcqwbC8eDEEN',
  tiramisu: 'https://lh3.googleusercontent.com/aida/ALJJyrCYdv55zBi26v9u-7f9YRNYtLQu_HnbpFFiA7TIWkuwC9r144HXzn_eeRSCQeAJJWgZxlK-VReXPqkc7kQWCB-sc5KXcLkwl63DEprqL2s3OVzYVnYz8c7JIhstb2McbnOzDNDfII4CrWufjvmISm940Y3lE6Cwnt-AzqPXCHsVrTBnpPI8RRxkKfX9acY_jeVF6PupkcgmA8x_ned6EnAg2QhNQtv-yCA2usy_U9LCtRZFO0LZpROF',
  avocado: 'https://lh3.googleusercontent.com/aida/ALJJyrC3mWyfIc24V5XexDn9Rl1D-FzBEi3OoBgkuF4XAjQeEgsD-fAoZUblBp7Ex8y2e8MPDqKYlatdHRoNLde8X3tg0nXXd54jcqq6kPL6ZeJ7CZe75Q8_1G5-INsvdyXWmTXZ5501X0sJRVfXyWawBu8nBpPpR3fftNr_Z5anNhjKPcSDCNJF20RaiMvBzEjIAPMdKq5LkEtfVvH5pbDYjmZFBH9vUtzy2arydzs9OOAgAfNiIMtN7Q',
  panini: 'https://lh3.googleusercontent.com/aida/ALJJyrCRdJsph5Nfg_VQ06-tLPMgrmya8S6eGpLhontN3pV3Tt5cyLaOvv7Sf2ig_It81CirZeZr1EXpQ3fFv-LzsomMxCARYXO4Mkmp6QBIRqLsVzoh3h9ofp28nRoPwyt-t-IhW3XZ05NZ7nIA3jTCVjZdfhRi2jvP2bFn6LB8-DX-tXgvCKo7QKPuPQmr4P4rTnY-EvuKBN-QcQKBZKnzvnWsO7YjuwfczKEXsZ0SXa6syVhSdM32gXDzCg',
  caesar: 'https://lh3.googleusercontent.com/aida/ALJJyrC2nqryKH_xbXqYUxFZbl83rjRYNdYkSHhE41BYD0x__-cYzKOv3rM3x8yLNFnKsf3D4ZgwyOozRL5x2m7jTz6svxYo5I2WIcS7rzNc2YulvI_wv7GKfDk_7ieZvz4C8s8JVmonsaKrNkt_55_RVmJO7aNc6GL5m07-FbpUVA2bF5hRR91FIaapZpc1O53RUeYlaQT1f44vZhvPza_m-9lim3J-r2p-a5E2g5MXy7eYAOUtBcuK',
  cafeSnow: 'https://lh3.googleusercontent.com/aida/ALJJyrBqwv8vWNiF6wHABCuja6TaKUZ1lNl9z5AolVFnO_DuZpjEDEIo9srG-oz3wdAPbRCt8k1sAXHy7-n1KdP-2w5Utl8YqIFXz2mHm5DiKeJPpCuWyaLh-MrOtaFXEyucCxnvXGMk0KgwNRJ2Nnrg2G_I52DGrHdkrrXMnZ2m9b00kq_7MVhiGq3Vr9g4hKmgr93DMDKSxT6z3II9-tzHwM6usdhAQT26QIs-4s6SsNLX_R2UNvmRgBov9cg',
  cafeNight: 'https://lh3.googleusercontent.com/aida/ALJJyrAN8ucyKWNGNaQxNye2kft_VBL-5_-ltKLwtEAFibyghs9YTxGMTq5p38ufTgi1cqVYJF6vOEO77AGxNtJAD7qJVq7-hfYKPK_Xz8KHiT9dmTZsnJ_zIiUjzyyNeagzUgNaI9gb1B1vtLjguGfkPckh-O-kV8Feq8oGTVhn42xuspWOQY_SaSH7VdJGP4BflcfUtNUHLaEYDZsnMmVM6q_YYZGDTNHWpu7EbjAp2fydjY_nWEodoUEy8Fll1A',
  cafeAmbiance: 'https://lh3.googleusercontent.com/aida/ALJJyrAMoqDLEMaDBBMI4_iOK8OAKPAyqHFJLq9lMcux2h0M5NNQakJXRbIBmb3VZy5vjpPUzrHGbSRSDXtxeb1NvedKVAIIQnZk9Xuc5pks9P7vF3o8hehTzVmf37CT8PM9R_57OjerDpHXYCZUFZwQs3PzMflrdAaamLCzasUlo__NA-zgD0ZBha-pJ0PqbVGnkVnWDrfppMqDJElGMzRGQhnc2gBge8h_QVNKBjppS3xPOQRMxRbnqwJi',
  matcha: 'https://lh3.googleusercontent.com/aida/ALJJyrAPWUvETmwGPII53DV3nlHtUZHsks88GChwt6QIF7rZ-fUzknF3X3Qak_YP0Igi248r9s8uEZhTfQlGQCzXQ-jmK8XGqZRqTyg19FJQXWJ7xgnFzakRaqAawKIb2xUlJ9QnAAESswiQwMutXvnKO06oxHau2cfAK8l4W2dFqkbWEAm1yPJvMzynuECbTH7Wn3rqEZyl0xexh_VQ-tKAsBmu8NW-4H9871yNStjvp9IYFtiPWgs',
}

export const IMG = U

export const TICKER_ITEMS = [
  'برشته\u200Cکاری روزانه · سرو تازه در فضای کلاسیک',
  'سفارش\u200Cگیری باز است · تا ۲۴:۰۰',
  'کد تخفیف ویژه: AURA10 (۱۰٪ تخفیف)',
]

export const MENU_ITEMS: MenuItem[] = [
  { id: 1, cat: 'brew', catTitle: 'دم\u200Cآوری تخصصی', name: 'قهوه دمی V60 اتیوپی', desc: 'نت\u200Cهای طعمی یاس، هلو و عسل طبیعی', price: 165000, img: U.v60, tag: 'پیشنهاد باریستا', available: true },
  { id: 2, cat: 'brew', catTitle: 'دم\u200Cآوری تخصصی', name: 'کمکس تک\u200Cخاستگاه کلمبیا', desc: 'دم\u200Cآوری شفاف با عطر کارامل و مرکبات', price: 185000, img: U.v60, tag: '', available: true },
  { id: 3, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'لته وانیل ماداگاسکار', desc: 'دبل شات عربیکا با شیر بخارداده\u200Cشده', price: 135000, img: U.latte, tag: 'پرفروش', available: true },
  { id: 4, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'اسپرسو دبل کلاسیک', desc: 'رُست مدیوم-دارک با کرمای مخملی', price: 95000, img: U.latte, tag: '', available: true },
  { id: 5, cat: 'espresso', catTitle: 'اسپرسو بار', name: 'کورتادو اسپانیایی', desc: 'تعادل دقیق اسپرسو دبل و شیر گرم', price: 115000, img: U.latte, tag: '', available: true },
  { id: 6, cat: 'cold', catTitle: 'نوشیدنی سرد', name: 'آیس آمریکانو', desc: 'دبل اسپرسو روی یخ شفاف', price: 110000, img: U.cold, tag: '', available: true },
  { id: 7, cat: 'cold', catTitle: 'نوشیدنی سرد', name: 'آیس ماچا لته', desc: 'ماچای تشریفاتی ژاپن با شیر جو دوسر', price: 175000, img: U.matcha, tag: 'شیر گیاهی', available: true },
  { id: 8, cat: 'tea', catTitle: 'دمنوش و چای', name: 'دمنوش به و زعفران', desc: 'دم\u200Cنوش آرام\u200Cبخش به تازه، زعفران و گل\u200Cسرخ', price: 125000, img: U.tea, tag: 'بدون کافئین', available: true },
  { id: 9, cat: 'tea', catTitle: 'دمنوش و چای', name: 'چای ماسالای اصیل', desc: 'چای سیاه ادویه\u200Cدار با شیر و دارچین', price: 130000, img: U.tea, tag: '', available: true },
  { id: 10, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'کروسان بادام برشته', desc: 'پخت روز با کره فرانسوی و کرم بادام', price: 145000, img: U.pastry, tag: 'تازه', available: true },
  { id: 11, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'تیرامیسو کلاسیک', desc: 'بیسکویت ساوویاردی آغشته به اسپرسو', price: 165000, img: U.tiramisu, tag: '', available: true },
  { id: 12, cat: 'pastry', catTitle: 'کیک و شیرینی', name: 'چیزکیک سن\u200Cسباستین', desc: 'بافت خامه\u200Cای کاراملی با سس شکلات', price: 175000, img: U.cheesecake, tag: 'ناموجود', available: false },
  { id: 13, cat: 'food', catTitle: 'صبحانه و غذا', name: 'تست آووکادو خمیرترش', desc: 'نان خمیرترش دست\u200Cساز، آووکادو و لیمو', price: 210000, img: U.avocado, tag: 'گیاهی', available: true },
  { id: 14, cat: 'food', catTitle: 'صبحانه و غذا', name: 'پنی\u200Cنی مرغ و پستو', desc: 'فیله مرغ گریل، سس پستو و موزارلا', price: 265000, img: U.panini, tag: 'گرم', available: true },
  { id: 15, cat: 'food', catTitle: 'صبحانه و غذا', name: 'سالاد سزار گریل', desc: 'کاهو رسمی، مرغ گریل، پارمزان و کروتان', price: 285000, img: U.caesar, tag: '', available: true },
]

export const COMBOS: Combo[] = [
  { id: 1, badge: '۱۵٪ تخفیف ست', title: 'پکیج شب برفی', desc: 'لاته وانیل ماداگاسکار با شیر بخارداده\u200Cشده به همراه کروسان بادام برشته و داغ تنور.', oldPrice: 260000, newPrice: 220000, img: U.pastry, cartName: 'پکیج شب برفی (لاته وانیل + کروسان)' },
  { id: 2, badge: 'محبوب\u200Cترین انتخاب', title: 'ست کاپینگ دونفره', desc: 'دو فنجان قهوه دمی V60 اتیوپی با نت\u200Cهای یاس و عسل به همراه یک اسلایس چیزکیک سن\u200Cسباستین.', oldPrice: 465000, newPrice: 395000, img: U.cheesecake, cartName: 'ست کاپینگ دونفره (۲× V60 + چیزکیک)' },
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
  brew: 'دم\u200Cآوری تخصصی',
  cold: 'نوشیدنی سرد',
  tea: 'دمنوش و چای',
  pastry: 'کیک و شیرینی',
  food: 'صبحانه و غذا',
}