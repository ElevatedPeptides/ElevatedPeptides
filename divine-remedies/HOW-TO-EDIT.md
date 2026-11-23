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

## 4. Put the site online free (Cloudflare Pages)

1. Go to **dash.cloudflare.com** and make a free account.
2. Click **Workers & Pages → Create → Pages → Upload assets**.
3. Name the project `divine-remedies` and drag in **everything inside this `divine-remedies` folder**.
4. Click **Deploy**. Your site is live at `divine-remedies.pages.dev`. Test it there first.

To update later: same project → **Create new deployment** → drag the folder in again.

---

## 5. Move divine-remedies.org off IONOS

**Do this only after the new site looks right on the `.pages.dev` link.**

1. In Cloudflare: **Add a site** → type `divine-remedies.org` → **Free** plan.
   Cloudflare gives you **2 nameservers**. Copy them.
2. Log into **IONOS → Domains & SSL → divine-remedies.org → Nameservers**.
   Choose custom nameservers, paste the two Cloudflare ones, and save.
3. Back in Cloudflare: **Workers & Pages → divine-remedies → Custom domains** →
   add `divine-remedies.org` and `www.divine-remedies.org`.

**⚠️ Before you cancel anything at IONOS, check your email.** If `support@divine-remedies.org` is an
IONOS mailbox, it will stop working when the nameservers change. Free fix: in Cloudflare turn on
**Email → Email Routing** and forward `support@divine-remedies.org` to your Gmail. Set that up
*before* switching nameservers.

After the new site is live and orders are coming through, you can:
- Cancel the IONOS **WordPress hosting** plan. Keep the **domain**, or transfer it to Cloudflare to save more.
- Cancel The Free Website Guys plan.
- In WooCommerce/Stripe, nothing else is needed. Your PayPal account stays exactly as it is.

---

## Your settings today (copied from the old site)
- Shipping: **$8.60 USPS flat rate, free on orders $35+**, no sales tax
- Products: Lip Rescue $6 · Skin Rescue 1 oz $15 · Skin Rescue 2 oz $25 · Tattoo Rescue $15
