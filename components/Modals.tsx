'use client'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'

function ModalShell({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  const { openModalId, closeModal } = useApp()
  if (openModalId !== id) return null
  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(45,33,28,0.6)] backdrop-blur-[8px] flex items-end justify-center md:grid md:place-items-center md:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal()
      }}
    >
      <div className="w-full max-w-full md:w-[min(480px,100%)] md:max-w-[480px] bg-cafe-card border-t border-cafe-line-soft md:border md:border-cafe-line-soft shadow-[0_-8px_32px_rgba(45,33,28,0.22)] md:shadow-[0_20px_50px_rgba(45,33,28,0.22)] p-5 md:p-6 flex flex-col gap-4 max-h-[88vh] md:max-h-[90vh] overflow-y-auto rounded-t-xl md:rounded-none">
        <div className="flex justify-between items-center gap-3">
          <h3 className="text-lg font-bold text-cafe-ink">{title}</h3>
          <button
            type="button"
            className="w-[34px] h-[34px] border border-cafe-line bg-cafe-bg text-cafe-espresso2 cursor-pointer grid place-items-center text-base hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
            onClick={closeModal}
            aria-label="بستن"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function Modals() {
  const {
    favorites,
    toggleFav,
    quickAdd,
    closeModal,
    modalItem,
    modalQty,
    changeModalQty,
    sizeExtra,
    milkExtra,
    sizeLabel,
    milkLabel,
    selectSize,
    selectMilk,
    confirmModalAdd,
    userNote,
    setUserNote,
    cart,
    updateCartItem,
    clearCart,
    promoDiscount,
    promoInput,
    setPromoInput,
    applyPromo,
    payMethod,
    setPayMethod,
    orderSubmitted,
    submitOrder,
    currentBranch,
    currentTable,
    selectBranch,
    selectTable,
    reservePeople,
    reserveTime,
    setReservePeople,
    setReserveTime,
    showToast,
    jumpToCategory,
    products,
    branches,
    orderMode,
  } = useApp()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const disc = Math.round(subtotal * promoDiscount)
  const finalTotal = subtotal - disc
  const favItems = products.filter((x) => favorites.has(x.id))
  const modalTotal = modalItem ? (modalItem.price + sizeExtra + milkExtra) * modalQty : 0

  return (
    <>
      {/* Favorites Modal */}
      <ModalShell id="fav-modal" title="علاقه‌مندی‌های شما">
        <ul className="list-none flex flex-col gap-3 border-y border-cafe-line py-3.5 max-h-[200px] overflow-y-auto">
          {favItems.length === 0 ? (
            <li className="text-center text-cafe-muted text-xs">
              هنوز موردی به علاقه‌مندی‌ها اضافه نشده است
            </li>
          ) : (
            favItems.map((item) => (
              <li key={item.id} className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-11 h-11 object-cover border border-cafe-line"
                  />
                  <div>
                    <div className="text-[13px] font-semibold text-cafe-ink">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-cafe-rose tabular-nums">
                      {toFa(item.price)} تومان
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    className="px-2.5 py-1.5 text-[11px] border border-cafe-line-strong bg-cafe-card text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                    onClick={() => quickAdd(item.id)}
                  >
                    + سبد
                  </button>
                  <button
                    type="button"
                    aria-label={`حذف ${item.name} از علاقه‌مندی‌ها`}
                    className="w-7 h-7 border border-cafe-line bg-cafe-card text-cafe-rose"
                    onClick={() => toggleFav(item.id)}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
        <button
          type="button"
          className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center justify-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
          onClick={() => {
            closeModal()
            jumpToCategory('fav')
          }}
        >
          نمایش در منوی اصلی
        </button>
      </ModalShell>

      {/* Product Customization Modal */}
      <ModalShell id="product-modal" title="شخصی‌سازی سفارش">
        {modalItem && (
          <>
            <div className="flex gap-3.5 items-center">
              <img
                src={modalItem.img}
                alt={modalItem.name}
                className="w-[68px] h-[68px] object-cover border border-cafe-line"
              />
              <div>
                <h4 className="text-base mb-1 text-cafe-ink font-bold">
                  {modalItem.name}
                </h4>
                <span className="text-xs text-cafe-rose font-bold tabular-nums">
                  {toFa(modalItem.price)} تومان
                </span>
              </div>
            </div>
            <p className="text-xs text-cafe-muted leading-[1.7]">{modalItem.desc}</p>

            <div>
              <div className="text-[11px] font-bold mb-2 text-cafe-ink">
                انتخاب سایز
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    sizeLabel === 'متوسط'
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectSize(0, 'متوسط')}
                >
                  متوسط (استاندارد)
                </button>
                <button
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    sizeLabel === 'بزرگ'
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectSize(25000, 'بزرگ')}
                >
                  بزرگ (+۲۵,۰۰۰ ت)
                </button>
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold mb-2 text-cafe-ink">
                نوع شیر (اختیاری)
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    milkLabel === 'شیر معمولی'
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectMilk(0, 'شیر معمولی')}
                >
                  شیر معمولی
                </button>
                <button
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    milkLabel === 'شیر جو'
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectMilk(30000, 'شیر جو')}
                >
                  شیر جو (+۳۰)
                </button>
                <button
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    milkLabel === 'شیر بادام'
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectMilk(35000, 'شیر بادام')}
                >
                  شیر بادام (+۳۵)
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="pm-note"
                className="block text-[11px] text-cafe-muted mb-1.5"
              >
                توضیحات برای باریستا
              </label>
              <input
                id="pm-note"
                type="text"
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-cafe-bg border border-cafe-line text-cafe-ink text-xs outline-none focus:border-cafe-rose"
                placeholder="مثلاً کم‌شکر یا دمای ملایم..."
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-3 border border-cafe-line bg-cafe-bg px-2.5 py-1.5">
                <button
                  type="button"
                  className="w-7 h-7 border border-cafe-line bg-cafe-card text-cafe-rose font-bold"
                  onClick={() => changeModalQty(-1)}
                >
                  -
                </button>
                <span className="text-[13px] font-bold tabular-nums text-cafe-ink">
                  {toFa(modalQty)}
                </span>
                <button
                  type="button"
                  className="w-7 h-7 border border-cafe-line bg-cafe-card text-cafe-rose font-bold"
                  onClick={() => changeModalQty(1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="flex-1 justify-center px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] tabular-nums"
                onClick={confirmModalAdd}
              >
                افزودن • {toFa(modalTotal)} تومان
              </button>
            </div>
          </>
        )}
      </ModalShell>

      {/* Cart & Checkout Modal */}
      <ModalShell
        id="cart-modal"
        title={`سبد سفارش شما (${
          orderMode === 'dinein' ? `حضوری • میز ${currentTable}` : 'بیرون‌بر'
        })`}
      >
        <ul className="list-none flex flex-col gap-3 border-y border-cafe-line py-3.5 max-h-[200px] overflow-y-auto">
          {cart.length === 0 ? (
            <li className="text-center text-cafe-muted text-xs">
              سبد خرید شما خالی است
            </li>
          ) : (
            cart.map((item, idx) => (
              <li key={idx} className="flex justify-between items-center gap-3">
                <div>
                  <div className="text-[13px] font-semibold text-cafe-ink">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-cafe-muted tabular-nums">
                    {toFa(item.price)} تومان{item.note ? ' • ' + item.note : ''}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="w-7 h-7 border border-cafe-line bg-cafe-card text-cafe-rose font-bold"
                    onClick={() => updateCartItem(idx, -1)}
                  >
                    -
                  </button>
                  <span className="text-xs font-bold tabular-nums text-cafe-ink">
                    {toFa(item.qty)}
                  </span>
                  <button
                    type="button"
                    className="w-7 h-7 border border-cafe-line bg-cafe-card text-cafe-rose font-bold"
                    onClick={() => updateCartItem(idx, 1)}
                  >
                    +
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

        <div className="flex gap-2">
          <input
            type="text"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            className="flex-1 px-3.5 py-2.5 bg-cafe-bg border border-cafe-line text-cafe-ink text-xs outline-none focus:border-cafe-rose"
            placeholder="کد تخفیف (مثلاً AURA10)"
          />
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            onClick={() => applyPromo()}
          >
            اعمال
          </button>
        </div>

        <div>
          <div className="text-[11px] font-bold mb-2 text-cafe-ink">روش پرداخت</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                payMethod === 'online'
                  ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                  : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
              }`}
              onClick={() => setPayMethod('online')}
            >
              پرداخت آنلاین بانکی
            </button>
            <button
              type="button"
              className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                payMethod === 'pos'
                  ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                  : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
              }`}
              onClick={() => setPayMethod('pos')}
            >
              کارت‌خوان سر میز
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-xs">
          <div className="flex justify-between items-center text-cafe-muted">
            <span>جمع کل</span>
            <span className="tabular-nums">{toFa(subtotal)} تومان</span>
          </div>
          {disc > 0 && (
            <div className="flex justify-between items-center text-cafe-muted">
              <span>تخفیف</span>
              <span className="tabular-nums text-cafe-rose">
                {toFa(disc)} - تومان
              </span>
            </div>
          )}
          <div className="flex justify-between items-center text-cafe-ink font-bold text-[15px] pt-1.5 border-t border-cafe-line">
            <span>مبلغ قابل پرداخت</span>
            <span className="tabular-nums text-cafe-rose">
              {toFa(finalTotal)} تومان
            </span>
          </div>
        </div>

        {orderSubmitted && (
          <div className="p-3 border border-cafe-rose bg-cafe-bg text-xs leading-[1.8]">
            <strong className="text-cafe-rose block">سفارش شما ثبت شد</strong>
            سفارش شما به باریستا ارسال شد و در حال آماده‌سازی است.
            <div className="grid grid-cols-3 gap-2 mt-2.5">
              <div className="p-2 border border-cafe-rose bg-cafe-bg text-[10px] text-center text-cafe-rose font-bold">
                ✓ ثبت سفارش
              </div>
              <div className="p-2 border border-cafe-rose bg-cafe-bg text-[10px] text-center text-cafe-rose font-bold">
                ♨ آماده‌سازی
              </div>
              <div className="p-2 border border-cafe-line bg-cafe-bg text-[10px] text-center text-cafe-muted">
                ✦ تحویل میز
              </div>
            </div>
          </div>
        )}

        {/* لینک به صفحه‌ی کامل سبد خرید */}
        <Link
          href="/cart"
          onClick={closeModal}
          className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition inline-flex items-center justify-center gap-2"
        >
          بررسی کامل سفارش در صفحه سبد خرید →
        </Link>

        <div className="flex gap-2.5">
          <button
            type="button"
            className="px-4 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            onClick={() => clearCart()}
          >
            خالی کردن
          </button>
          {!orderSubmitted && (
            <button
              type="button"
              className="flex-1 justify-center px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
              onClick={submitOrder}
            >
              تأیید و ارسال سفارش
            </button>
          )}
        </div>
      </ModalShell>

      {/* Reserve Modal */}
      <ModalShell id="reserve-modal" title="رزرو میز در کافه آورا">
        <div>
          <div className="text-[11px] font-bold mb-2 text-cafe-ink">تعداد نفرات</div>
          <div className="grid grid-cols-3 gap-2">
            {['۲ نفر', '۴ نفر', '۶+ نفر'].map((p) => (
              <button
                key={p}
                type="button"
                className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                  reservePeople === p
                    ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                    : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                }`}
                onClick={() => setReservePeople(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-bold mb-2 text-cafe-ink">
            بازه زمانی امشب
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['۱۸:۰۰', '۲۰:۰۰', '۲۲:۰۰'].map((t) => (
              <button
                key={t}
                type="button"
                className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                  reserveTime === t
                    ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                    : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                }`}
                onClick={() => setReserveTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <input
          type="text"
          className="w-full px-3.5 py-2.5 bg-cafe-bg border border-cafe-line text-cafe-ink text-xs outline-none focus:border-cafe-rose"
          placeholder="نام و شماره تماس شما (مثلاً ۰۹۱۲...)"
        />
        <button
          type="button"
          className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
          onClick={() => {
            closeModal()
            showToast('رزرو میز شما با موفقیت ثبت شد')
          }}
        >
          تأیید رزرو میز
        </button>
      </ModalShell>

      {/* Branch & Table Modal */}
      <ModalShell id="branch-modal" title="انتخاب شعبه و شماره میز">
        <div>
          <div className="text-[11px] font-bold mb-2 text-cafe-ink">شعبه کافه آورا</div>
          <div className="grid grid-cols-3 gap-2">
            {branches.length === 0 ? (
              <div className="col-span-3 text-center text-cafe-muted text-xs py-2">
                در حال بارگذاری...
              </div>
            ) : (
              branches.map((b) => (
                <button
                  key={b.name}
                  type="button"
                  className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                    currentBranch === b.name
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                      : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                  }`}
                  onClick={() => selectBranch(b.name)}
                >
                  {b.name}
                </button>
              ))
            )}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-bold mb-2 text-cafe-ink">شماره میز</div>
          <div className="grid grid-cols-3 gap-2">
            {['۲', '۴', '۷'].map((n) => (
              <button
                key={n}
                type="button"
                className={`px-2 py-[9px] text-[11px] font-semibold border cursor-pointer text-center ${
                  currentTable === n
                    ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                    : 'bg-cafe-bg border-cafe-line text-cafe-espresso2'
                }`}
                onClick={() => selectTable(n)}
              >
                میز {n}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
          onClick={() => {
            closeModal()
            showToast('شعبه و میز به‌روزرسانی شد')
          }}
        >
          تأیید انتخاب
        </button>


                <Link
          href="/branch"
          onClick={closeModal}
          className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition inline-flex items-center justify-center gap-2"
        >
          مشاهده نقشه کامل میزها →
        </Link>
    
      </ModalShell>

      {/* Service & Wi-Fi Modal */}
      <ModalShell id="service-modal" title="سرویس میز و وای‌فای">
        <div className="p-3.5 bg-cafe-bg border border-cafe-line flex justify-between items-center gap-3">
          <div>
            <div className="text-[11px] text-cafe-muted">
              شبکه: Aura_Cafe_Guest
            </div>
            <div className="text-sm font-bold text-cafe-rose mt-1">Aura@2026</div>
          </div>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
            onClick={() => showToast('رمز وای‌فای کپی شد')}
          >
            کپی رمز
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center justify-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            onClick={() => {
              showToast('درخواست سالن‌دار ثبت شد')
              closeModal()
            }}
          >
            فراخوانی سالن‌دار
          </button>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center justify-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            onClick={() => {
              showToast('درخواست صورت‌حساب ارسال شد')
              closeModal()
            }}
          >
            درخواست صورت‌حساب
          </button>
        </div>
        <Link
  href="/service"
  onClick={closeModal}
  className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink hover:border-cafe-rose hover:bg-cafe-rose-soft transition inline-flex items-center justify-center gap-2"
>
  صفحه‌ی کامل سرویس میز و وای‌فای →
</Link>
      </ModalShell>

      {/* Loyalty / OTP Modal */}
      <ModalShell id="loyalty-modal" title="باشگاه مشتریان کافه آورا">
        <p className="text-xs text-cafe-muted leading-[1.8]">
          با شماره موبایل وارد شوید تا امتیاز خریدها و نوشیدنی‌های همیشگی‌تان ذخیره شود.
        </p>
        <input
          type="tel"
          className="w-full px-3.5 py-2.5 bg-cafe-bg border border-cafe-line text-cafe-ink text-xs outline-none focus:border-cafe-rose tabular-nums"
          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
        />
        <button
          type="button"
          className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
          onClick={() => {
            showToast('کد تأیید پیامکی ارسال شد')
            closeModal()
          }}
        >
          دریافت کد ورود (OTP)
        </button>
      </ModalShell>

      {/* Cafe Info Modal */}
      <ModalShell id="info-modal" title="اطلاعات کافه آورا">
        <p className="text-xs text-cafe-muted leading-[1.8]">
          {branches.find((b) => b.name === currentBranch)?.address ||
            'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸'}
        </p>
        <p className="text-xs text-cafe-muted leading-[1.8]">
          ساعات کاری: همه‌روزه از ۸:۰۰ تا ۲۴:۰۰
        </p>
        <p className="text-xs text-cafe-rose">تلفن تماس: ۰۲۱-۲۲۰۰۴۸۱۰</p>
      </ModalShell>
    </>
  )
}