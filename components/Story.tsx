
import Link from 'next/link'

export default function Story() {
  return (
    <section className="bg-cafe-bg py-12 md:py-[92px] reveal" id="story">
      <div className="wrap grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[8vw] items-center">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">کمی درباره ما</div>
          <h2 className="text-[28px] sm:text-[32px] md:text-[48px] leading-[1.15] md:leading-[1.1] font-bold text-cafe-ink">
            داستان <em className="not-italic text-cafe-rose">ما.</em>
          </h2>
        </div>
        <div>
          <p className="text-xs md:text-[13px] text-cafe-espresso2 leading-[1.95] md:leading-[2]">
            قهوه خوب فقط درباره یک فنجان نیست؛ درباره کشاورزانی است که آن را پرورش می‌دهند، دست‌هایی که آن را برشته می‌کنند و گرمایی که در دل شب‌های یخ‌زده دور میز ساخته می‌شود.
          </p>
          <h3 className="text-base md:text-lg font-bold mt-4 md:mt-[22px] mb-2 text-cafe-ink">
            در آورا، قهوه پناهگاه گرما در سرمای قطب است.
          </h3>
          <p className="text-xs md:text-[13px] text-cafe-espresso2 leading-[1.95] md:leading-[2]">
            ما به‌صورت مستقیم با تولیدکنندگان کار می‌کنیم، در دسته‌های کوچک رُست می‌کنیم و تلاش می‌کنیم هر بار حضورتان در کافه تجربه‌ای شخصی و ماندگار باشد.
          </p>
        </div>
      </div>

                <Link
            href="/story"
            className="inline-flex mr-60
            items-center justify-center gap-2 mt-5 md:mt-6 px-4 md:px-5 py-2.5 md:py-3 text-[11px] font-bold rounded-md bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[44px]"
          >
            اطلاعات بیشتر داستان ←
          </Link>
    </section>
  )
}