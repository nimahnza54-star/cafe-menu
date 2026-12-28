export default function Story() {
  return (
    <section className="bg-cafe-bg py-[92px] reveal" id="story">
      <div className="wrap grid grid-cols-2 gap-[8vw] items-center">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">کمی درباره ما</div>
          <h2 className="text-[48px] leading-[1.1] font-bold text-cafe-ink">
            داستان <em className="not-italic text-cafe-rose">ما.</em>
          </h2>
        </div>
        <div>
          <p className="text-[13px] text-cafe-espresso2 leading-[2]">
            قهوه خوب فقط درباره یک فنجان نیست؛ درباره کشاورزانی است که آن را پرورش می‌دهند، دست‌هایی که آن را برشته می‌کنند و گرمایی که در دل شب‌های یخ‌زده دور میز ساخته می‌شود.
          </p>
          <h3 className="text-lg font-bold mt-[22px] mb-2 text-cafe-ink">
            در آورا، قهوه پناهگاه گرما در سرمای قطب است.
          </h3>
          <p className="text-[13px] text-cafe-espresso2 leading-[2]">
            ما به‌صورت مستقیم با تولیدکنندگان کار می‌کنیم، در دسته‌های کوچک رُست می‌کنیم و تلاش می‌کنیم هر بار حضورتان در کافه تجربه‌ای شخصی و ماندگار باشد.
          </p>
        </div>
      </div>
    </section>
  )
}