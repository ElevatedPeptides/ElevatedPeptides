# Divine Remedies website: how to run it yourself

This folder is your whole website. It's plain files, with no WordPress, plugins, monthly host, or web-designer fees.
Nothing to update and nothing that "crashes."

**What it costs:** hosting is free on Cloudflare Pages. You keep paying for the domain name
(about $15–20 a year) and PayPal's normal fee on each sale, which you already pay today.

---

## 1. What each file does

| File | What it controls |
|------|------------------|
| `products.js` | **Products, prices, descriptions, reviews, contact info, shipping, PayPal & Mailchimp settings.** Edit this one first. |
| `index.html` | Home page |
| `shop.html` | Shop page |
| `skin-rescue-1oz.html`, `skin-rescue-2oz.html`, `tattoo-rescue.html`, `lip-rescue.html` | Each product's own page. Text and prices come from `products.js`. A new product needs its own page too (ask Claude) |
| `sitemap.xml` | List of pages for Google |
| `about.html` | Our Story |
| `policies.html` | Shipping, returns & privacy |
| `contact.html` | Contact page |
| `site.css` | Colors & fonts (top of the file) |
| `site.js` | Menu, cart and checkout (you shouldn't need to touch this) |
| `img/` | All pictures. To swap a photo, drop in a new one with the **same file name** |

To change anything, open Claude, upload the file, and say what you want, for example:
- "Change Lip Rescue to $7"
- "Add a new product called Muscle Rescue, 2 oz, $28" (and upload its photo)
- "Mark Tattoo Rescue as sold out"
- "Run a 20% off sale until Dec 31"

---

## 2. Turn on card payments (PayPal): one time, about 10 minutes

Your old WordPress store took payments through PayPal. The new site uses the **same PayPal account**.
Customers can pay with **any debit/credit card**, PayPal, or Venmo, with **no PayPal account needed**.
Money goes straight into your PayPal, and PayPal emails you each order with the customer's shipping address.

1. Go to **developer.paypal.com** and log in with your normal PayPal business login.
2. Click **Apps & Credentials** and make sure the toggle at the top says **Live** (not Sandbox).
3. Click **Create App**, name it `Divine Remedies Website`, and click **Create App**.
4. Copy the **Client ID**, the long code. (Do **not** copy the "Secret.")
5. Open `products.js`, find `paypalClientId: ''`, and paste it between the quotes:
   `paypalClientId: 'AbC123...your code...',`
6. Re-upload the site (step 4 below).

**Until you do this**, the site still works: customers submit their order by email and you reply with payment.

> Tip: when a PayPal payment comes in, glance at the amount before shipping (it should match the cart).

---

## 3. Inner Circle email signups (Mailchimp): optional

Your old site had a Mailchimp signup. To keep collecting emails into the same list:
1. In Mailchimp go to **Audience → Signup forms → Embedded forms**.
2. In the code it shows, find `action="https://....list-manage.com/subscribe/post?u=...&id=..."`.
3. Copy just that URL into `mailchimpUrl: ''` in `products.js`.

Until then, signups open an email to you with the person's address.

---

## 4. Your site is online (Cloudflare)

- Live at **divineremediesco.com** and **www.divineremediesco.com**.
- Hosted free on Cloudflare: **Workers & Pages → divine-remedies** (same account as the peptide site).
- Domain bought at **Porkbun**; its nameservers point to Cloudflare (`keyla.ns.cloudflare.com`, `piotr.ns.cloudflare.com`).
- Keep **auto-renew on** for divineremediesco.com in Porkbun.
- **Old domain divine-remedies.org** (printed on all product labels): also at **Porkbun** (transferred from IONOS, Dec 2026),
  nameservers on Cloudflare. A Cloudflare **Redirect Rule** ("Send to new site", divine-remedies.org → Rules → Redirect Rules)
  sends every visit to https://divineremediesco.com. Keep its auto-renew on too, so old labels keep working.

**To update the site after a change:** Cloudflare → Workers & Pages → **divine-remedies** →
**New deployment** → upload the new files (the zip Claude gives you, unzipped) → **Deploy**.

---

## 5. Email

- **support@divineremediesco.com** forwards to your Gmail (Cloudflare → divineremediesco.com → **Email → Email Routing**).
- Your old IONOS mailbox (support@divine-remedies.org) was backed up into **Thunderbird → Local Folders** on your computer.
- **support@divine-remedies.org** also forwards to your Gmail (Cloudflare → divine-remedies.org → **Email → Email Routing**).
- IONOS (WordPress hosting, mailbox, AI Search Manager) was cancelled by phone in Dec 2026. Nothing runs there anymore.

---

## Your settings today (copied from the old site)
- Shipping: **$8.60 USPS flat rate, free on orders $35+**, no sales tax
- Payments: PayPal (cards, PayPal, Venmo), app **Divine Remedies Website** in developer.paypal.com
- Products: Lip Rescue $6 · Skin Rescue 1 oz $15 · Skin Rescue 2 oz $25 · Tattoo Rescue $15
