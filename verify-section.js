const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch()
  const VPS = [
    ['320', 320, 640, true], ['360', 360, 740, true], ['375', 375, 812, true], ['390', 390, 844, true], ['414', 414, 896, true],
    ['768', 768, 1024, true], ['1024', 1024, 768, false], ['1440', 1440, 900, false],
  ]
  for (const [name, w, h, mobile] of VPS) {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile })
    const p = await c.newPage()
    const errs = []
    p.on('pageerror', e => errs.push(e.message))
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
    await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' })
    await p.waitForTimeout(1800)
    // scroll to the menu section
    await p.evaluate(() => document.getElementById('coffee')?.scrollIntoView({ behavior: 'instant' }))
    await p.waitForTimeout(700)

    const res = await p.evaluate(() => {
      const vw = document.documentElement.clientWidth
      const out = { overflow: false, chips: [], chipCut: [], orderBtns: [], searchW: null, availOwnRow: false, details: {} }
      const doc = document.documentElement
      if (doc.scrollWidth > doc.clientWidth + 1) out.overflow = true
      // category buttons: data-cat
      const chips = [...document.querySelectorAll('[data-cat]')]
      out.chips = chips.map(ch => {
        const r = ch.getBoundingClientRect()
        const clipped = r.left < -1 || r.right > vw + 1
        // check text not cut: scrollWidth vs clientWidth
        const cut = ch.scrollWidth > ch.clientWidth + 1
        return { cat: ch.getAttribute('data-cat'), left: Math.round(r.left), right: Math.round(r.right), clipped, cut, text: ch.textContent.trim().slice(0, 24) }
      })
      out.chipCut = chips.filter(ch => ch.scrollWidth > ch.clientWidth + 1).map(ch => ch.textContent.trim().slice(0, 24))
      // order type buttons: two buttons in the order-type grid
      const orderDiv = [...document.querySelectorAll('div')].find(d => d.className.includes('inline-grid'))
      if (orderDiv) {
        out.orderBtns = [...orderDiv.querySelectorAll('button')].map(b => {
          const r = b.getBoundingClientRect()
          return { t: b.textContent.trim().slice(0, 20), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) }
        })
      }
      // search form: should be full width
      const form = document.querySelector('form[role="search"]')
      if (form) {
        const r = form.getBoundingClientRect()
        out.searchW = { left: Math.round(r.left), right: Math.round(r.right), vw }
      }
      // availability button: own row (below search). Check its top > search bottom
      const availBtn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'فقط موجودها')
      if (availBtn) {
        const a = availBtn.getBoundingClientRect()
        if (form) { const f = form.getBoundingClientRect(); out.availOwnRow = a.top >= f.bottom - 1 }
      }
      return out
    })
    const allChipsVisible = res.chips.length === 8 && res.chips.every(c => !c.clipped)
    const noCut = res.chipCut.length === 0
    const ok = !res.overflow && allChipsVisible && noCut && res.searchW && res.searchW.right <= res.searchW.vw + 1 && res.availOwnRow
    console.log(`\n== ${name} (vw=${w}) == overflow=${res.overflow} chipsVisible(all8=${allChipsVisible}) textCut=${noCut ? 'no' : res.chipCut.join(',')} searchRight=${res.searchW && res.searchW.right} availOwnRow=${res.availOwnRow}`)
    if (res.chips.length !== 8) console.log('   chip count:', res.chips.length)
    if (res.orderBtns.length !== 2) console.log('   order buttons:', res.orderBtns.length)
    if (errs.length) console.log('   ERRORS:', errs.slice(0, 2))
    if (!ok) { console.log('   FAIL'); console.log('   chips:', JSON.stringify(res.chips)); console.log('   search:', JSON.stringify(res.searchW)); console.log('   orderBtns:', JSON.stringify(res.orderBtns)); console.log('   availOwnRow:', res.availOwnRow) }
    await c.close()
  }
  await b.close()
})()