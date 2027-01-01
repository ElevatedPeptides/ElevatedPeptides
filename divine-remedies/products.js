/* ══════════════════ DIVINE REMEDIES — PRODUCT CATALOG ══════════════════
   This is the ONLY file you need to edit to change products or prices.
   - price: number in dollars (6 = $6.00)
   - inStock: true / false
   - img: image file inside the img/ folder
   - page: the product's own web page ('lip-rescue' means lip-rescue.html)
   ══════════════════════════════════════════════════════════════════════ */

/* Your business info — used in the header, footer, contact page and order emails */
const SITE = {
  name: 'Divine Remedies',
  tagline: 'Crafted by the earth, guided by the Divine',
  email: 'support@divineremediesco.com',
  phoneCall: '1-479-385-2999',
  phoneText: '1-800-605-3988',
  address: '1004 S. Mt. Olive St. Ste A1042, Siloam Springs, AR 72761',
  hours: 'Mon – Fri, 9am to 6pm',
  instagram: 'https://www.instagram.com/divineremedies444/',
  facebook: 'https://www.facebook.com/profile.php?id=61573127759140',

  /* ── Shipping (matches your old WooCommerce store) ── */
  shippingFlat: 8.60,       // USPS flat rate
  freeShippingOver: 35,     // orders of $35+ ship free (set to 0 to turn off)

  /* ── Info for Google's product listings (must match policies.html) ── */
  siteUrl: 'https://divineremediesco.com/',
  handlingDays: [2, 3],     // business days to ship an order
  transitDays: [4, 7],      // business days in the mail (USA)
  returnDays: 14,           // days customers have to return unused products

  /* ── PayPal checkout ──
     Paste your PayPal "Client ID" between the quotes to turn on card / PayPal / Venmo payments.
     Get it at developer.paypal.com → Apps & Credentials → Live → your app → Client ID.
     (The Client ID is meant to be public — never paste the "Secret" here.)
     Leave it empty and customers can still place orders by email instead. */
  paypalClientId: 'BAA9uE2aGnGPJnAX3L4SQq4jy7PE7xbFuC_pMxznEOIlmbV0bsVW0Ef47VpKL0QDK5tuH37tivZ_QxoMSM',

  /* ── Inner Circle email signup (Mailchimp) ──
     Paste your Mailchimp embedded-form URL here (Mailchimp → Audience → Signup forms →
     Embedded forms → copy the URL inside action="..."). It looks like:
     https://xxxx.us21.list-manage.com/subscribe/post?u=abc123&id=def456
     Leave it empty and signups are sent to you by email instead. */
  mailchimpUrl: '',
};

const PRODUCTS = [
  {
    key: 'skin1', page: 'skin-rescue-1oz', name: 'Skin Rescue', size: '1 oz', price: 15, inStock: true, featured: true,
    img: 'img/skin-rescue-1oz.jpg',
    tagline: 'Fast relief for bites, cuts, and irritated skin.',
    bullets: ['Stops itching fast', 'Reduces inflammation', 'Supports skin healing'],
    intro: 'Struggling with bites, cuts, rashes, or skin irritation? If your skin is constantly itching, inflamed, or reacting to bites, cuts, rashes, or environmental exposure, it can be difficult to heal and even harder to ignore.',
    body: 'Skin Rescue is a plant-based salve designed to calm irritation, reduce inflammation, and support faster skin recovery — without harsh chemicals. Powered by our signature PhytØcomplex™ botanical synergy, it delivers targeted nourishment to help soothe, protect, and rebuild damaged skin.',
    benefits: ['Relieves itching from bites, cuts, and rashes', 'Helps reduce inflammation and redness', 'Supports faster healing of irritated and damaged skin', 'Protects skin from further irritation'],
    howTo: 'Apply a thin layer to affected areas as needed.',
    whoFor: ['Bug bites (ticks, chiggers, etc.)', 'Minor cuts and abrasions', 'Poison ivy / oak', 'Rashes and irritated skin'],
    note: 'Also available in a larger 2 oz size for extended use.',
  },
  {
    key: 'skin2', page: 'skin-rescue-2oz', name: 'Skin Rescue', size: '2 oz', price: 25, inStock: true,
    img: 'img/skin-rescue-2oz.jpg',
    tagline: 'The same powerful formula in a larger size.',
    bullets: ['Stops itching fast', 'Reduces inflammation', 'Supports skin healing'],
    intro: 'Larger size for extended use. The 2 oz Skin Rescue offers the same powerful plant-based formula in a larger size — perfect for frequent use, larger areas, or keeping on hand for ongoing skin support.',
    body: 'Skin Rescue is a plant-based salve designed to calm irritation, reduce inflammation, and support faster skin recovery — without harsh chemicals. Powered by our signature PhytØcomplex™ botanical synergy, it delivers targeted nourishment to help soothe, protect, and rebuild damaged skin.',
    benefits: ['Relieves itching from bites, cuts, and rashes', 'Helps reduce inflammation and redness', 'Supports faster healing of irritated and damaged skin', 'Protects skin from further irritation'],
    howTo: 'Apply a thin layer to affected areas as needed.',
    whoFor: ['Bug bites (ticks, chiggers, etc.)', 'Minor cuts and abrasions', 'Poison ivy / oak', 'Rashes and irritated skin'],
  },
  {
    key: 'tattoo', page: 'tattoo-rescue', name: 'Tattoo Rescue', size: '', price: 15, inStock: true,
    img: 'img/tattoo-rescue.jpg',
    tagline: 'Protect your ink while it heals.',
    bullets: ['Reduces itching during healing', 'Supports clean, smooth recovery', 'Protects your investment'],
    intro: 'Healing a tattoo shouldn’t be a guessing game. Whether your tattoo is fresh or fully healed, proper care is essential to protect your skin, reduce irritation, and support the healing process. One of the biggest challenges during healing is the constant itching — scratching can damage the skin, disrupt healing, and affect how your tattoo ultimately looks.',
    body: 'Tattoo Rescue is a plant-based aftercare balm designed to calm inflammation, stop the itching, and support faster skin recovery — without harsh chemicals. Powered by our signature PhytØcomplex™ botanical synergy, it delivers targeted nourishment that helps soothe, protect, and restore tattooed skin while keeping the healing process on track.',
    benefits: ['Helps stop itching during the tattoo healing process', 'Supports faster, smoother tattoo recovery', 'Helps reduce inflammation and redness', 'Keeps skin hydrated and protected', 'Safe for fresh and seasoned tattoos'],
    howTo: 'Apply a thin layer to clean, dry skin as needed.',
    whoFor: ['Fresh tattoos', 'Healed tattoos needing maintenance', 'Irritated or inflamed tattooed skin', 'Anyone who wants better healed results'],
    note: 'Your tattoo is more than art — it’s an investment. Proper aftercare determines how well it heals, how vibrant it stays, and how long it lasts.',
  },
  {
    key: 'lip', page: 'lip-rescue', name: 'Lip Rescue', size: '', price: 6, inStock: true,
    img: 'img/lip-rescue.jpg',
    tagline: 'Deep hydration for dry, cracked lips — fast.',
    bullets: ['Repairs dry, cracked lips', 'Soothes irritation fast', 'Non-greasy, everyday use'],
    intro: 'When your lips are dry, cracked, or constantly irritated — this is where Lip Rescue comes in.',
    body: 'Lip Rescue is a plant-based lip repair balm designed to deeply hydrate, calm irritation, and support faster skin recovery. Whether you’re dealing with harsh weather, sun exposure, or everyday dryness, this formula works to restore your lips quickly — without relying on harsh chemicals. Powered by our signature PhytØcomplex™ botanical synergy, Lip Rescue delivers targeted nourishment that helps soften, protect, and rebuild damaged skin.',
    benefits: ['Deep hydration for dry, chapped lips', 'Helps repair cracked and irritated skin', 'Protects against wind, sun, and environmental stress', 'Smooth, non-greasy application', 'Made for everyday use in real-world conditions'],
    howTo: 'Apply a thin layer to clean, dry lips as needed.',
    whoFor: ['Dry, cracked lips', 'Chapped lips from weather or sun', 'Lips that won’t heal'],
    note: 'Built for people who live outside, work hard, and don’t have time for products that don’t work.',
  },
];

/* Customer reviews shown on the home page */
const TESTIMONIALS = [
  { title: 'A Great Find', name: 'Melinda', text: 'The Skin Rescue rapidly stopped the itching from poison ivy and the rash was gone by the next day! Works great on dry patches as well.' },
  { title: 'Never using anything else', name: 'Destiny Smith-Brown', text: 'Absolutely amazing products. I was given the lip balm to try and I will never go back to using anything else. My partner has also used the tattoo rescue and it’s unbeatable. Highly recommend.' },
  { title: 'Amazing products', name: 'Doris Headley', text: 'I’ve used both Lip Rescue and Skin Rescue. These are great products that really deliver healing to damaged/dry lips and skin. I keep them around all the time.' },
  { title: 'Speechless', name: 'Danielle Moinet', text: 'This is amazing! I had a very big deep bruise & applied the balm a couple times a day and saw the bruise healing significantly after 2 days. Very fast acting!' },
];

function productLabel(p){ return p.size ? `${p.name} ${p.size}` : p.name; }
function money(n){ return '$' + Number(n).toFixed(2); }
