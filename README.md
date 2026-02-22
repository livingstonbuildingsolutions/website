# Livingston Building Solutions — Website

Static marketing website for Livingston Building Solutions, a general contractor serving Southeast Michigan.

## File Structure

```
/
├── index.html                  Home page (hero + estimate form)
├── services.html               Services detail page
├── projects.html               Project gallery with lightbox
├── about.html                  About page
├── contact.html                Contact page with form
├── thanks/index.html           Form submission confirmation
├── netlify.toml                Netlify config (headers, redirects)
├── assets/
│   ├── css/styles.css          All styles
│   ├── js/main.js              Nav, gallery, lightbox JS
│   ├── icons/favicon.svg       Favicon
│   └── projects/               Project photos go here
│       └── projects.json       Project data (title, category, image, caption)
└── README.md
```

---

## How to Deploy

### 1. Push to GitHub

```bash
cd livingston-building-solutions-site
git init
git add .
git commit -m "Initial site build"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/livingston-building-solutions-site.git
git push -u origin main
```

### 2. Deploy on Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub account and select `livingston-building-solutions-site`
4. Build settings:
   - **Build command:** *(leave blank — no build needed)*
   - **Publish directory:** `/`
5. Click **Deploy site**

### 3. Verify

- [ ] Home page loads fast
- [ ] Mobile menu works
- [ ] Estimate form submits
- [ ] Redirects to /thanks/ after submit
- [ ] Check Netlify dashboard → **Forms** → see submission
- [ ] Projects gallery shows tiles (placeholders if no photos yet)
- [ ] All nav links work

### 4. Connect Custom Domain (after site is approved)

1. In Netlify: **Domain settings** → **Add custom domain** → enter `livingstonbuildingsolutions.com`
2. In GoDaddy: Change DNS to point to Netlify:
   - Option A (recommended): Change nameservers to Netlify's nameservers shown in dashboard
   - Option B: Add CNAME record for `www` pointing to your Netlify site URL, plus A record for root domain
3. Enable HTTPS in Netlify (automatic with Let's Encrypt)

---

## How to Add Photos

### Required Image Filenames

Add these files to `assets/projects/`:

| Filename           | Category   | Description                          |
|--------------------|-----------|---------------------------------------|
| `garage-01.jpg`    | Garage    | Detached 2-car garage                 |
| `garage-02.jpg`    | Garage    | Attached heated garage                |
| `addition-01.jpg`  | Addition  | Master suite addition                 |
| `addition-02.jpg`  | Addition  | Sunroom addition                      |
| `deck-01.jpg`      | Deck      | Composite deck build                  |
| `deck-02.jpg`      | Deck      | Cedar deck with pergola               |
| `roof-01.jpg`      | Roof      | Full roof replacement (shingle)       |
| `roof-02.jpg`      | Roof      | Standing seam metal roof              |
| `siding-01.jpg`    | Siding    | Vinyl siding replacement              |
| `window-01.jpg`    | Window    | Window replacement package            |
| `commercial-01.jpg`| Commercial| Retail tenant buildout                |
| `commercial-02.jpg`| Commercial| Office renovation                     |
| `about-team.jpg`   | About     | Team/jobsite photo for About page     |

### Recommended Image Specs

- **Size:** 1200×900px (4:3 ratio) — the gallery uses 4:3 aspect ratio
- **Format:** JPEG (`.jpg`)
- **Quality:** 80% quality in export — balances clarity and file size
- **File size target:** Under 200KB per image
- **Compression tools:**
  - [Squoosh](https://squoosh.app) — free, browser-based
  - [TinyPNG](https://tinypng.com) — also handles JPEG
  - ImageOptim (Mac app)

### To Add/Change Projects

1. Edit `assets/projects/projects.json` — add or update entries
2. Match the same data in `assets/js/main.js` in the `projects` array
3. Drop the corresponding image file in `assets/projects/`
4. Push to GitHub — Netlify auto-deploys

### Missing Photos

If an image file is missing, the gallery shows a clean placeholder with the category label. The site works with zero photos — just add them as they become available.

---

## Forms

Both forms (home page hero + contact page) use **Netlify Forms**. Submissions appear in:

**Netlify Dashboard → Forms**

To get email notifications:
1. Go to **Site settings → Forms → Form notifications**
2. Add email notification → enter your email address
3. Every form submission sends an email

---

## Tech Notes

- Pure HTML/CSS/JS — no framework, no build step
- Zero dependencies
- Netlify Forms handles contact submissions (no backend needed)
- Honeypot spam field included on both forms
- Schema.org JSON-LD on home page for local SEO
- Security headers set in `netlify.toml`
- Static assets cached aggressively (1 year)
