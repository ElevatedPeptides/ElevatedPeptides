/* ══════════════════ DIVINE REMEDIES — SITE SCRIPT ══════════════════
   Builds the header, footer and cart on every page, and runs checkout.
   You normally don't need to edit this file — change products.js instead. */
(function(){
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page = document.body.dataset.page || '';

/* ───────── header / footer ───────── */
const ICON = {
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3z"/></svg>',
  fb:'<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.2-1.4 1.6-1.4H18V1h-3.3C11 1 9.8 2.8 9.8 5.9V8H7v3.5h2.8V23H14V11.5h3.3L18 8h-4z"/></svg>',
};
const NAV = [['index.html','Home','home'],['shop.html','Shop','shop'],['about.html','Our Story','about'],['contact.html','Contact','contact']];
const freeMsg = SITE.freeShippingOver > 0 ? `Free USPS shipping on orders $${SITE.freeShippingOver}+` : 'Ships via USPS within 2–3 business days';

document.body.insertAdjacentHTML('afterbegin', `
<div class="announce">🌿 ${freeMsg} · Handcrafted in the USA</div>
<header class="site"><div class="wrap nav">
  <a class="brand" href="index.html"><img src="img/logo.png" alt=""><span>${esc(SITE.name)}</span></a>
  <ul class="menu" id="menu">${NAV.map(([h,l,k])=>`<li><a href="${h}" class="${k===page?'active':''}">${l}</a></li>`).join('')}</ul>
  <div class="nav-r">
    <button class="icon-btn" id="cartBtn" aria-label="Open cart">${ICON.bag}<span class="badge" id="cartCount"></span></button>
    <button class="icon-btn burger" id="burger" aria-label="Menu">${ICON.menu}</button>
  </div>
</div></header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="site"><div class="wrap">
  <div class="fgrid">
    <div>
      <div class="fbrand"><img src="img/logo.png" alt=""><span>${esc(SITE.name)}</span></div>
      <p>${esc(SITE.tagline)}. Plant-based skin care rooted in Native American herbal wisdom.</p>
      <div class="socials">
        <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
        <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
      </div>
    </div>
    <div><h4>Shop</h4><ul>${PRODUCTS.map(p=>`<li><a href="${p.page}.html">${esc(productLabel(p))}</a></li>`).join('')}</ul></div>
    <div><h4>Help</h4><ul>
      <li><a href="about.html">Our Story</a></li>
      <li><a href="contact.html">Contact Us</a></li>
      <li><a href="policies.html#shipping">Shipping</a></li>
      <li><a href="policies.html#returns">Returns &amp; Refunds</a></li>
      <li><a href="policies.html#privacy">Privacy</a></li>
    </ul></div>
    <div><h4>Contact</h4><ul>
      <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
      <li>Call: <a href="tel:${SITE.phoneCall.replace(/\D/g,'')}">${SITE.phoneCall}</a></li>
      <li>Text: <a href="sms:${SITE.phoneText.replace(/\D/g,'')}">${SITE.phoneText}</a></li>
      <li>${esc(SITE.hours)}</li>
    </ul></div>
  </div>
  <div class="fine">
    <span>© ${new Date().getFullYear()} Divine Remedies LLC · ${esc(SITE.address)}</span>
    <span>These statements have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure, or prevent any disease.</span>
  </div>
</div></footer>

<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Cart">
  <div class="dh"><h3>Your Cart</h3><button class="x" data-close aria-label="Close">×</button></div>
  <div class="db" id="drawerBody"></div>
  <div class="df" id="drawerFoot"></div>
</aside>

<div class="modal" id="doneModal"><div class="mbox" style="max-width:560px"><button class="x" data-close aria-label="Close">×</button><div class="sent" id="doneBody"></div></div></div>
<div class="toast" id="toast"></div>`);

$('#burger').onclick = () => $('#menu').classList.toggle('open');

/* ───────── cart ───────── */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('dr_cart') || '[]').filter(c => PRODUCTS.some(p => p.key === c.key)); } catch(e) { cart = []; }
const save = () => { try { localStorage.setItem('dr_cart', JSON.stringify(cart)); } catch(e) {} };
const prod = k => PRODUCTS.find(p => p.key === k);
const subtotal = () => cart.reduce((s,c) => s + prod(c.key).price * c.qty, 0);
const shipping = () => !cart.length ? 0 : (SITE.freeShippingOver > 0 && subtotal() >= SITE.freeShippingOver ? 0 : SITE.shippingFlat);
const r2 = n => Math.round(n * 100) / 100;

function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),2200); }

window.addToCart = function(key, qty=1){
  const p = prod(key); if (!p || !p.inStock) return;
  const c = cart.find(c => c.key === key);
  c ? c.qty += qty : cart.push({key, qty});
  save(); renderCart(); toast(`Added ${productLabel(p)} to your cart`);
};
function setQty(key, qty){
  cart = cart.map(c => c.key === key ? {...c, qty} : c).filter(c => c.qty > 0);
  save(); renderCart();
}
function openCart(){ $('#drawer').classList.add('on'); $('#overlay').classList.add('on'); }
function closeAll(){ document.querySelectorAll('.drawer.on,.overlay.on,.modal.on').forEach(e => e.classList.remove('on')); }
$('#cartBtn').onclick = openCart;
$('#overlay').onclick = closeAll;
document.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) closeAll(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

function renderCart(){
  const n = cart.reduce((s,c) => s + c.qty, 0);
  const b = $('#cartCount'); b.textContent = n || ''; b.dataset.n = n;
  const body = $('#drawerBody'), foot = $('#drawerFoot');
  const keep = {}; body.querySelectorAll('.checkout input,.checkout textarea').forEach(i => keep[i.id] = i.value);
  if (!cart.length){
    body.innerHTML = `<div class="empty"><p>Your cart is empty.</p><p style="margin-top:14px"><a class="btn" href="shop.html">Shop the Remedies</a></p></div>`;
    foot.innerHTML = ''; return;
  }
  body.innerHTML = cart.map(c => { const p = prod(c.key); return `
    <div class="citem"><img src="${p.img}" alt="">
      <div><div class="n">${esc(productLabel(p))}</div><div class="p">${money(p.price)} each</div></div>
      <div class="qty"><button data-q="${c.key}" data-d="-1" aria-label="Less">−</button><span>${c.qty}</span><button data-q="${c.key}" data-d="1" aria-label="More">+</button></div>
    </div>`; }).join('') + checkoutForm();
  Object.entries(keep).forEach(([id, v]) => { const i = document.getElementById(id); if (i) i.value = v; });
  body.querySelectorAll('[data-q]').forEach(btn => btn.onclick = () => {
    const c = cart.find(c => c.key === btn.dataset.q); setQty(c.key, c.qty + Number(btn.dataset.d));
  });
  const sub = subtotal(), ship = shipping(), left = SITE.freeShippingOver - sub;
  foot.innerHTML = `
    <div class="tot" style="font-weight:600;font-size:.95rem"><span>Subtotal</span><span>${money(sub)}</span></div>
    <div class="tot" style="font-weight:600;font-size:.95rem"><span>Shipping (USPS)</span><span>${ship ? money(ship) : 'FREE'}</span></div>
    <div class="tot"><span>Total</span><span>${money(sub + ship)}</span></div>
    <div class="shipnote">${SITE.freeShippingOver > 0 && left > 0 ? `Add ${money(left)} more for free shipping 🌿` : SITE.freeShippingOver > 0 ? 'You’ve unlocked free shipping 🌿' : ''}</div>
    <div id="payArea"></div>`;
  renderPay();
}

/* ───────── checkout ───────── */
const usePayPal = () => !!SITE.paypalClientId;
function checkoutForm(){
  if (usePayPal()) return `<div class="howto">🔒 Secure checkout by PayPal — pay with <b>any debit or credit card</b>, PayPal, or Venmo. No PayPal account needed. Your shipping address is entered at payment.</div>`;
  return `<div class="checkout">
    <h4>Your Details</h4>
    <label for="o-name">Full name *</label><input id="o-name" autocomplete="name">
    <label for="o-email">Email *</label><input id="o-email" type="email" autocomplete="email">
    <label for="o-phone">Phone</label><input id="o-phone" type="tel" autocomplete="tel">
    <label for="o-addr">Shipping address *</label><textarea id="o-addr" rows="3" autocomplete="street-address" placeholder="Street, City, State, ZIP"></textarea>
    <label for="o-notes">Notes</label><textarea id="o-notes" rows="2"></textarea>
    <div class="howto">Submit your order and we’ll reply with payment options and send your tracking number once it ships.</div>
  </div>`;
}
function orderText(info){
  const lines = cart.map(c => { const p = prod(c.key); return `${c.qty} x ${productLabel(p)} @ ${money(p.price)} = ${money(p.price*c.qty)}`; });
  return `NEW ORDER — ${SITE.name}\n\n${lines.join('\n')}\n\nSubtotal: ${money(subtotal())}\nShipping: ${shipping() ? money(shipping()) : 'FREE'}\nTOTAL: ${money(subtotal()+shipping())}\n\n` +
    (info ? `Name: ${info.name}\nEmail: ${info.email}\nPhone: ${info.phone || '-'}\nShip to:\n${info.addr}\n\nNotes: ${info.notes || '-'}` : '');
}

function renderPay(){
  const area = $('#payArea'); if (!area) return;
  if (!usePayPal()){
    area.innerHTML = `<button class="btn block" id="emailOrder">Submit Order</button><div class="err" id="orderErr"></div>`;
    $('#emailOrder').onclick = submitEmailOrder; return;
  }
  area.innerHTML = `<div id="paypal-buttons"></div><div class="err" id="orderErr"></div>`;
  loadPayPal().then(() => {
    paypal.Buttons({
      style: { layout: 'vertical', shape: 'pill', color: 'gold', label: 'pay' },
      createOrder: (data, actions) => {
        const sub = r2(subtotal()), ship = r2(shipping());
        return actions.order.create({
          purchase_units: [{
            description: `${SITE.name} order`,
            amount: { currency_code: 'USD', value: (sub + ship).toFixed(2), breakdown: {
              item_total: { currency_code: 'USD', value: sub.toFixed(2) },
              shipping:   { currency_code: 'USD', value: ship.toFixed(2) } } },
            items: cart.map(c => { const p = prod(c.key); return {
              name: productLabel(p).slice(0,127), sku: p.key, quantity: String(c.qty), category: 'PHYSICAL_GOODS',
              unit_amount: { currency_code: 'USD', value: p.price.toFixed(2) } }; }),
          }],
          application_context: { brand_name: SITE.name, shipping_preference: 'GET_FROM_FILE' },
        });
      },
      onApprove: (data, actions) => actions.order.capture().then(details => {
        const who = details.payer && details.payer.name ? details.payer.name.given_name : '';
        cart = []; save(); renderCart(); closeAll();
        showDone(`<h2>Thank you${who ? ', ' + esc(who) : ''}! 🌿</h2>
          <p style="margin-top:12px">Your payment went through and your order is confirmed. A receipt is on its way to your email.</p>
          <p style="margin-top:10px">Orders ship within 2–3 business days via USPS — we’ll email your tracking number.</p>
          <p style="margin-top:10px;font-size:.85rem;color:var(--muted)">Order ID: ${esc(details.id)}</p>`);
      }),
      onError: () => { $('#orderErr').textContent = 'Payment didn’t go through. Please try again, or email us at ' + SITE.email + '.'; },
    }).render('#paypal-buttons');
  }).catch(() => { area.innerHTML = `<p class="err">Checkout couldn’t load. Please refresh, or email your order to ${SITE.email}.</p>`; });
}
let ppPromise;
function loadPayPal(){
  if (window.paypal) return Promise.resolve();
  return ppPromise ||= new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(SITE.paypalClientId)}&currency=USD&intent=capture&enable-funding=venmo,card`;
    s.onload = res; s.onerror = () => { ppPromise = null; rej(); };
    document.head.appendChild(s);
  });
}

function submitEmailOrder(){
  const v = id => ($('#'+id).value || '').trim();
  const info = { name:v('o-name'), email:v('o-email'), phone:v('o-phone'), addr:v('o-addr'), notes:v('o-notes') };
  if (!info.name || !info.email || !info.addr){ $('#orderErr').textContent = 'Please fill in your name, email and shipping address.'; return; }
  if (!/^\S+@\S+\.\S+$/.test(info.email)){ $('#orderErr').textContent = 'Please check your email address.'; return; }
  const text = orderText(info), subject = `Order — ${info.name} — ${money(subtotal()+shipping())}`;
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  closeAll();
  showDone(`<h2>Almost done! 🌿</h2>
    <p style="margin-top:12px">Tap <b>Send Order Email</b> to send this to us. If your email app doesn’t open, copy the order and email or text it to us.</p>
    <textarea readonly id="orderCopy">${esc(text)}</textarea>
    <div class="btns"><a class="btn" href="${mail}" id="sendMail">Send Order Email</a><button class="btn ghost" id="copyOrder">Copy Order</button></div>
    <p style="margin-top:14px;font-size:.85rem;color:var(--muted)">${SITE.email} · Text ${SITE.phoneText}</p>`);
  $('#copyOrder').onclick = () => navigator.clipboard.writeText(text).then(() => toast('Order copied'));
  $('#sendMail').addEventListener('click', () => { cart = []; save(); renderCart(); });
}
function showDone(html){ $('#doneBody').innerHTML = html; $('#doneModal').classList.add('on'); }

/* ───────── product cards & details ───────── */
window.productCard = p => `
  <article class="card reveal" id="${p.key}">
    <a class="ph" href="${p.page}.html"><img src="${p.img}" alt="${esc(productLabel(p))}" loading="lazy"></a>
    <div class="bd">
      ${p.size ? `<div class="size">${esc(p.size)}</div>` : ''}
      <h3><a href="${p.page}.html">${esc(p.name)}</a></h3>
      <p class="tl">${esc(p.tagline)}</p>
      <a class="linkish" href="${p.page}.html">Details</a>
      <div class="row"><span class="price">${money(p.price)}</span>
        <button class="btn" ${p.inStock ? '' : 'disabled'} onclick="addToCart('${p.key}')">${p.inStock ? 'Add to Cart' : 'Sold Out'}</button></div>
    </div>
  </article>`;

/* fills in a product's own page (lip-rescue.html etc.) from products.js */
window.renderProductPage = key => {
  const p = prod(key); if (!p) return;
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
  $('#product').innerHTML = `
    <p class="crumbs"><a href="shop.html">Shop</a> / ${esc(productLabel(p))}</p>
    <div class="pd page">
    <div class="ph"><img src="${p.img}" alt="${esc(productLabel(p))}"></div>
    <div class="tx">
      <div class="eyebrow">Plant-Based · PhytØcomplex™</div>
      <h1>${esc(p.name)}${p.size ? ` <span class="sz">${esc(p.size)}</span>` : ''}</h1>
      <div class="row"><span class="price">${money(p.price)}</span>
        <button class="btn" ${p.inStock ? '' : 'disabled'} onclick="addToCart('${p.key}')">${p.inStock ? 'Add to Cart' : 'Sold Out'}</button></div>
      <p class="shipline">USPS shipping ${money(SITE.shippingFlat)}${SITE.freeShippingOver > 0 ? `, free on orders $${SITE.freeShippingOver}+` : ''}. Ships in ${SITE.handlingDays.join('–')} business days. <a href="policies.html#shipping">Shipping</a> · <a href="policies.html#returns">${SITE.returnDays}-day returns</a></p>
      <p>${esc(p.intro)}</p><p style="margin-top:10px">${esc(p.body)}</p>
      <h2>Key Benefits</h2><ul>${li(p.benefits)}</ul>
      <h2>How to Use</h2><p>${esc(p.howTo)}</p>
      <h2>Who It’s For</h2><ul>${li(p.whoFor)}</ul>
      ${p.note ? `<p style="margin-top:16px;font-style:italic">${esc(p.note)}</p>` : ''}
    </div></div>`;
  renderProducts('#more', PRODUCTS.filter(x => x.key !== key));
  addProductData(p);
};

window.renderProducts = (sel, list = PRODUCTS) => { const el = $(sel); if (el) el.innerHTML = list.map(productCard).join(''); };
window.renderTestimonials = sel => { const el = $(sel); if (el) el.innerHTML = TESTIMONIALS.map(t => `
  <div class="tcard reveal"><div class="stars" aria-label="5 stars">★★★★★</div><h4>“${esc(t.title)}”</h4><p>“${esc(t.text)}”</p><div class="who">— ${esc(t.name)}</div></div>`).join(''); };

/* ───────── Inner Circle signup ───────── */
window.initSignup = sel => {
  const f = $(sel); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const email = f.querySelector('input').value.trim(), msg = f.parentElement.querySelector('.msg');
    if (!/^\S+@\S+\.\S+$/.test(email)){ msg.textContent = 'Please enter a valid email.'; return; }
    if (SITE.mailchimpUrl){
      const cb = 'mc' + Date.now(), s = document.createElement('script');
      window[cb] = r => { msg.textContent = r.result === 'success' ? 'Welcome to the Inner Circle! 🌿 Check your inbox.' : (r.msg || '').replace(/<[^>]+>/g,'').replace(/^\d+ - /,'') || 'Something went wrong — please try again.'; delete window[cb]; s.remove(); };
      s.src = SITE.mailchimpUrl.replace('/post?', '/post-json?') + `&EMAIL=${encodeURIComponent(email)}&c=${cb}`;
      document.body.appendChild(s);
    } else {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Inner Circle signup')}&body=${encodeURIComponent('Please add me to the Divine Remedies Inner Circle: ' + email)}`;
      msg.textContent = 'Thanks! Send the email that opened to finish joining.';
    }
  };
};

/* ───────── product info for Google (structured data) ─────────
   Built from products.js so prices, stock and shipping always match the shop. */
window.addProductData = p => {
  const abs = path => new URL(path, SITE.siteUrl).href;
  const days = ([min, max]) => ({'@type':'QuantitativeValue', minValue:min, maxValue:max, unitCode:'DAY'});
  const url = abs(p.page);
  const offer = {
    '@type':'Offer',
    url,
    price: p.price.toFixed(2), priceCurrency:'USD',
    availability: 'https://schema.org/' + (p.inStock ? 'InStock' : 'OutOfStock'),
    itemCondition: 'https://schema.org/NewCondition',
    seller: {'@type':'Organization', name:SITE.name},
    shippingDetails: {
      '@type':'OfferShippingDetails',
      shippingRate: {'@type':'MonetaryAmount', currency:'USD',
        value: (SITE.freeShippingOver > 0 && p.price >= SITE.freeShippingOver ? 0 : SITE.shippingFlat).toFixed(2)},
      shippingDestination: {'@type':'DefinedRegion', addressCountry:'US'},
      deliveryTime: {'@type':'ShippingDeliveryTime', handlingTime:days(SITE.handlingDays), transitTime:days(SITE.transitDays)},
    },
    hasMerchantReturnPolicy: {
      '@type':'MerchantReturnPolicy',
      applicableCountry:'US',
      returnPolicyCategory:'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: SITE.returnDays,
      returnMethod:'https://schema.org/ReturnByMail',
      returnFees:'https://schema.org/ReturnFeesCustomerResponsibility',
    },
  };
  const tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.textContent = JSON.stringify({'@context':'https://schema.org', 
    '@type':'Product', '@id':url, url, sku:p.key, name:productLabel(p),
    description:p.body, image:[abs(p.img)], brand:{'@type':'Brand', name:SITE.name}, offers:offer,
  });
  document.head.appendChild(tag);
};

/* ───────── scroll reveal ───────── */
window.initReveal = () => {
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal:not(.in)').forEach(e => io.observe(e));
};

renderCart();
document.addEventListener('DOMContentLoaded', () => {
  window.initReveal();
  if (location.hash){ const k = location.hash.slice(1); if (page === 'shop' && prod(k)) location.replace(prod(k).page + '.html'); }   // older shop.html#lip links
});
})();
