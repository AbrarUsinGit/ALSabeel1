# AL SABEEL – Premium Attar & Perfume Store

A fast, low-cost catalogue website for a small attar and perfume business.
Customers browse the catalogue and enquire or order on **WhatsApp**. The owner manages everything from a secure `/admin` dashboard with no code changes.

| Layer | Choice |
|---|---|
| Frontend | React 19 + Vite, React Router, Tailwind CSS 3, Lucide icons, react-hot-toast |
| Database | Firebase Firestore (Spark / free plan), using the lightweight "lite" SDK |
| Admin login | Firebase Authentication (email + password) |
| Images | Cloudinary free tier (unsigned upload preset) |
| Hosting | Vercel (or Netlify) free tier |

No payment gateway, no servers to run, no paid service needed for the basics.

---

## 1. Project structure

```
al-sabeel/
├── firestore.rules            # Security rules (deploy these!)
├── firebase.json              # Lets the Firebase CLI deploy the rules
├── vercel.json                # SPA rewrites + cache/security headers
├── .env.example               # All configuration keys
├── public/                    # favicon.svg, og-image.svg
└── src/
    ├── config/site.js         # Business details + categories (reads env vars)
    ├── lib/                   # firebase init, WhatsApp links, image helpers, formatting
    ├── services/              # products (Firestore), auth, cloudinary upload
    ├── hooks/                 # useProducts, useSeo, useAsync
    ├── context/AuthContext.jsx
    ├── components/            # Navbar, Footer, ProductCard, WhatsApp buttons, states...
    ├── pages/                 # Home, Shop, ProductDetails, About, Contact, Privacy, NotFound
    └── admin/                 # Login, Dashboard, ProductForm, ImageUploader (lazy-loaded chunk)
```

Routes: `/`, `/shop`, `/product/:slug`, `/about`, `/contact`, `/privacy-policy`, `/admin/login`, `/admin`, `/admin/products/new`, `/admin/products/:slug/edit`.

---

## 2. Firebase setup (about 10 minutes)

1. Go to <https://console.firebase.google.com> → **Add project** (disable Google Analytics, you do not need it).
2. **Build → Firestore Database → Create database.** Choose *Production mode* and the region closest to your customers.
3. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.**
   Leave *Email link* off. Do **not** build any sign-up page. Customers never log in.
4. **Project settings (gear icon) → General → Your apps → Web (`</>`)** → register an app named `al-sabeel-web`.
   Copy the `firebaseConfig` values into your `.env` (see section 4).
5. **Deploy the security rules** (choose one):
   - *Console:* Firestore Database → **Rules** tab → paste the whole contents of `firestore.rules` → **Publish**.
   - *CLI:* `npm i -g firebase-tools && firebase login && firebase use --add && firebase deploy --only firestore:rules`

### Create your admin account

Admin access needs **two** things, so that creating a user alone never grants access:

1. **Authentication → Users → Add user** → enter the owner's email and a strong password.
   Copy the new user's **User UID**.
2. **Firestore Database → Start collection** → Collection ID: `admins` → Document ID: *paste the UID* →
   add any one field, e.g. `role` (string) = `owner` → Save.

Repeat both steps for each extra admin. To revoke access, delete the user's document in `admins`.

> Why this is secure: Firestore rules allow product writes only if `admins/{uid}` exists for the signed-in user, and nobody can write to `admins` from the website. Hiding the React page is only a convenience; the database itself refuses unauthorised writes.

### Authorised domains
**Authentication → Settings → Authorised domains** → add your Vercel domain (e.g. `al-sabeel.vercel.app`) and your custom domain once you have one. `localhost` is there by default.

---

## 3. Cloudinary setup (about 5 minutes)

1. Create a free account at <https://cloudinary.com>. Note your **Cloud name** (Dashboard).
2. **Settings → Upload → Upload presets → Add upload preset.**
   - *Signing mode:* **Unsigned**
   - *Folder:* `al-sabeel/products`
   - *Allowed formats:* `jpg, png, webp, avif`
   - Save and copy the **preset name**.
3. Put the cloud name and preset name in `.env`.

Images are delivered with automatic format/quality and width limits (`f_auto,q_auto,w_…`), so phones download small, modern files.

Good to know: an unsigned preset is designed to be public (it contains no secret), but anyone who finds its name could upload images to your account. Keep the allowed formats and a max file size restricted in the preset, and you can disable or rotate the preset at any time. Deleting a product removes it from the website but does not delete the image file from Cloudinary (that needs a secret key, which must never be in browser code). Remove old images from the Cloudinary Media Library if you ever need to reclaim space.

---

## 4. Run locally

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env     # then fill in the values
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
npm run preview          # serve the production build locally
```

Environment variables (all in `.env.example`):

| Variable | Purpose |
|---|---|
| `VITE_FIREBASE_*` | Firebase web-app config (API key, project ID, app ID, ...) |
| `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` | Image uploads |
| `VITE_WHATSAPP_NUMBER` | Country code + number, digits only. Example: `919876543210` |
| `VITE_INSTAGRAM_URL`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS` | Footer and contact page |
| `VITE_SITE_URL` | Public URL, used for canonical links and Open Graph |
| `VITE_CURRENCY` | ISO currency code for price formatting (`INR`, `AED`, `USD`, ...) |

These values are not secrets (they ship to the browser by design). `.env` is git-ignored only to keep per-environment settings out of the repo.

If the WhatsApp number is empty, WhatsApp buttons are hidden instead of linking nowhere.

---

## 5. Deploy to Vercel (free)

1. Push the project to a GitHub repository.
2. <https://vercel.com/new> → import the repository. Vercel detects Vite automatically (`vercel.json` is included and already contains the SPA rewrite so `/shop`, `/product/...` and `/admin` work on refresh).
3. **Settings → Environment Variables** → add every variable from `.env.example` for *Production* (and *Preview* if you like).
4. **Deploy.** Then add the resulting `*.vercel.app` domain to Firebase **Authorised domains** (section 2).
5. Update `VITE_SITE_URL` to the final public URL and redeploy.

Netlify also works: build command `npm run build`, publish directory `dist`, and add a `public/_redirects` file containing `/* /index.html 200`.

### Connect a custom domain
1. Vercel → your project → **Settings → Domains → Add** → enter `www.yourdomain.com` (and the bare domain if you want).
2. At your domain registrar add the DNS records Vercel shows. Typically `A 76.76.21.21` for the bare domain and `CNAME cname.vercel-dns.com` for `www`. Vercel displays the exact values to use.
3. Wait for DNS to propagate (minutes to a few hours); Vercel issues the HTTPS certificate automatically.
4. Add the domain to Firebase **Authorised domains**, set `VITE_SITE_URL`, and redeploy.

---

## 6. Using the admin dashboard

Open `/admin` and sign in.

- **Dashboard** shows total, available, unavailable and featured counts, plus a searchable table.
  Click the status pills to toggle *Available*, *Featured* or *Published* instantly.
- **Add Product** → fill the form, upload one or more images (first image is the main photo; use *Make main* to reorder), then save. Notes and sizes are comma-separated lists.
- **Edit / Delete** from the table. The URL slug is fixed after creation so shared links never break.
- *Published = off* keeps a product as a hidden draft. The public cannot read it, even with a direct link.

New products appear on the website on the next page load. No code changes or redeploys are needed.

### Firestore document shape (`products/{slug}`)

```json
{
  "name": "Royal Oud", "slug": "royal-oud", "price": 799,
  "description": "A rich and sophisticated oud fragrance.",
  "category": "Oud", "images": ["https://res.cloudinary.com/..."],
  "notes": { "top": ["Saffron"], "heart": ["Rose"], "base": ["Oud", "Amber"] },
  "fragranceFamily": "Woody Oriental", "sizes": ["3ml", "6ml", "12ml"],
  "longevity": "8-10 hours", "sillage": "Strong", "gender": "Unisex",
  "available": true, "featured": false, "published": true,
  "createdAt": "<server timestamp>", "updatedAt": "<server timestamp>"
}
```

`published` is the one field added to your suggested schema. It powers the "public users can only read published products" rule. The document ID equals the slug.

---

## 7. WhatsApp messages

All links use `https://wa.me/<number>?text=<URL-encoded message>` and open in a new tab.

| Where | Message |
|---|---|
| Product details → *Enquire About This Fragrance* | `Hello AL SABEEL, I am interested in [PRODUCT NAME]. Please share more details.` |
| Product card → *Get in Touch*, details → *Check Availability & Order* | `Hello AL SABEEL, I would like to enquire about [PRODUCT NAME], priced at [PRICE]. Please share availability and ordering details.` |
| Floating button, navbar, footer, contact page | General greeting |

The code is in `src/lib/whatsapp.js`.

---

## 8. Free-tier notes and known limits

- **Firestore (Spark):** the free plan has daily read/write quotas (currently tens of thousands of reads per day; check the Firebase pricing page for the current numbers). The site reads the catalogue once per visitor session and caches it in memory, so a small shop stays far below the limits. If the quota is ever exceeded, reads fail until it resets (the site shows a friendly error).
- **Social-media previews:** this is a single-page app, so link previews on WhatsApp/Facebook use the default title and image from `index.html`, not the product's. Google does run JavaScript and reads the per-page titles, descriptions and Product structured data. If per-product previews matter, move to pre-rendering or Next.js later. Also replace `public/og-image.svg` with a 1200×630 **PNG**, since most social crawlers ignore SVG, and update the `og:image` path in `index.html`.
- **Photography:** the site ships without photos. Until you upload some, cards show an elegant bottle placeholder. Use clean, evenly lit, square-ish photos on a plain background.
- **Legal text:** the Privacy Policy and About page copy are sensible starting drafts. Review and adapt them to your business (add your real story, location and any legal requirements for your country).

---

## 9. Post-deployment checklist

1. Sign in at `/admin` with the account you created.
2. Add a product with at least one image → confirm it shows on `/shop` and its `/product/<slug>` page.
3. Open the product's WhatsApp button → the chat opens with the product name filled in.
4. Edit the price, toggle *Featured* and *Available*, then delete a test product.
5. In a private window, confirm `/admin` redirects to the login page, and that the Firestore **Rules → Rules Playground** denies an unauthenticated `create` on `products/test`.
6. Check the site on a phone.
