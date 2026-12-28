import { IMG } from '@/lib/data'

export default function Hero() {
  return (
    <section className="wrap flex flex-col gap-7 pt-10 pb-12 md:grid md:grid-cols-[.94fr_1.06fr] md:gap-[5vw] md:items-center md:min-h-[600px] md:pt-[72px] md:pb-20">
      <div className="hero-anim">
        <div className="text-[10px] md:text-[11px] text-cafe-rose font-semibold after:content-[''] after:inline-block after:w-4 md:after:w-[18px] after:h-px after:bg-cafe-rose after:align-middle after:ml-2 md:after:ml-2.5 mb-3 md:mb-5">
          قهوه تخصصی · رُستری تخصصی و فضای کلاسیک · از ۱۳۹۸
        </div>
        <div className="mb-3.5 md:mb-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-cafe-line-soft bg-cafe-card text-[10px] text-cafe-espresso2">
            <span className="w-[7px] h-[7px] rounded-full bg-cafe-sage ring-[3px] ring-cafe-sage/18" />
            سفارش‌گیری باز است • تا ۲۴:۰۰
          </span>
        </div>
        <h1 className="text-[46px] sm:text-[54px] md:text-[clamp(54px,6.2vw,86px)] font-extrabold leading-[1.06] md:leading-[1.04] mb-4 md:mb-6 text-cafe-ink tracking-[-0.02em]">
          از <em className="not-italic text-cafe-rose">دانه</em>
          <br />
          تا فنجان.
        </h1>
        <p className="text-[13px] md:text-sm leading-[1.95] md:leading-[2.05] text-cafe-espresso2 max-w-[490px]">
          در دل سرمای شب‌های قطبی، قهوه تخصصی، دمنوش، کیک و غذاهای گرم کافه را تازه سرو می‌کنیم.
        </p>
        <div className="flex gap-2 md:gap-3 mt-[22px] md:mt-[26px] flex-wrap">
          <a className="px-4 md:px-5 py-2.5 md:py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[44px]" href="#coffee">
            مشاهده منو ←
          </a>
          <a className="px-4 md:px-5 py-2.5 md:py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center justify-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-h-[44px]" href="#visit">
            اطلاعات شعبه
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3.5 mt-6 md:flex md:gap-8 md:mt-9">
          <div><b className="block text-lg md:text-[21px] font-bold text-cafe-ink">۱۸+</b><small className="block text-[10px] md:text-[11px] text-cafe-muted mt-1">تک‌خاستگاه</small></div>
          <div><b className="block text-lg md:text-[21px] font-bold text-cafe-ink">۱۵</b><small className="block text-[10px] md:text-[11px] text-cafe-muted mt-1">آیتم منوی روز</small></div>
          <div><b className="block text-lg md:text-[21px] font-bold text-cafe-ink">۱۲۰+</b><small className="block text-[10px] md:text-[11px] text-cafe-muted mt-1">همکار کافه</small></div>
          <div><b className="block text-lg md:text-[21px] font-bold text-cafe-ink">۴.۹★</b><small className="block text-[10px] md:text-[11px] text-cafe-muted mt-1">امتیاز مشتریان</small></div>
        </div>
      </div>

      <div className="hero-anim-2 grid grid-cols-[1.2fr_.8fr] grid-rows-2 gap-2 md:gap-2.5 h-[300px] sm:h-[360px] md:h-[470px]">
        <div className="row-span-2 relative overflow-hidden bg-cafe-photo border border-cafe-line-soft shadow-[0_10px_28px_rgba(45,33,28,0.08)] hover:border-cafe-rose transition">
          <img src={IMG.latte} alt="لاته" className="absolute inset-0 w-full h-full object-cover brightness-[.95] contrast-[1.02] saturate-[.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(38,25,20,0.82)] via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-2 md:top-3 left-2 md:left-3 z-[2] bg-cafe-rose text-cafe-card px-2 md:px-2.5 py-1 md:py-1.5 text-[9px] md:text-[10px] font-bold shadow-[0_4px_12px_rgba(45,33,28,0.25)]">رُست تازه روز</span>
          <span className="absolute bottom-2 md:bottom-3 right-2.5 md:right-3.5 z-[1] text-[9px] md:text-[10px] font-semibold text-cafe-card">گرمای فنجان</span>
        </div>
        <div className="relative overflow-hidden bg-cafe-photo border border-cafe-line-soft shadow-[0_10px_28px_rgba(45,33,28,0.08)] hover:border-cafe-rose transition">
          <img src={IMG.cafeSnow} alt="فضای کافه" className="absolute inset-0 w-full h-full object-cover brightness-[.95] contrast-[1.02] saturate-[.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(38,25,20,0.82)] via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-2 md:bottom-3 right-2.5 md:right-3.5 z-[1] text-[9px] md:text-[10px] font-semibold text-cafe-card">فضای کافه</span>
        </div>
        <div className="relative overflow-hidden bg-cafe-photo border border-cafe-line-soft shadow-[0_10px_28px_rgba(45,33,28,0.08)] hover:border-cafe-rose transition">
          <img src={IMG.v60} alt="کاپینگ" className="absolute inset-0 w-full h-full object-cover brightness-[.95] contrast-[1.02] saturate-[.95]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(38,25,20,0.82)] via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-2 md:bottom-3 right-2.5 md:right-3.5 z-[1] text-[9px] md:text-[10px] font-semibold text-cafe-card">کاپینگ</span>
        </div>
      </div>
    </section>
  )
}