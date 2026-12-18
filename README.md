# White-Label Insurance Broker Website

A complete, static, public-facing website template for insurance brokers. It is built so that each broker on your platform can get their own branded website by changing one settings file, the logo and the content.

- 40 ready pages: home, 16 insurance pages, 5 service pages, 6 resource pages, 6 company pages, 5 legal pages and a 404 page
- Visual style based on the Insurai theme: green and orange palette, Plus Jakarta Sans and DM Sans, sharp cards, floating badges and diagonal button hovers
- 5 colour themes plus a custom colour option
- Responsive from 320px phones to 1920px desktops, with a separate phone design for navigation, cards and filters
- Scroll animations (AOS) and entrance/floating animations (GSAP), switched off for visitors who ask their device to reduce motion
- No backend, no login, no quote engine, no premium calculator and no payments

---

## 1. Folder structure

```text
insurance-broker-website/
├── index.html                  Home page
├── 404.html                    Page-not-found page
├── insurance/                  Product directory + 15 product pages
├── services/                   Claims, claim support, renewals, policy support, advisor support
├── resources/                  Resource hub, guides, articles, article detail, glossary, FAQ
├── company/                    About, why us, partners, careers, contact, grievance
├── legal/                      Privacy, terms, disclaimer, cookie policy, accessibility
├── assets/
│   ├── css/style.css           Design system (theme tokens, components, animations)
│   ├── css/responsive.css      Tablet and phone layouts
│   ├── js/config.js            ← Broker settings: name, phone, email, colours, legal details
│   ├── js/main.js              Menus, filters, forms, theme switcher, animations
│   └── images/                 Favicon, logo placeholder, partner logo placeholder
└── README.md
```

## 2. Viewing the website

Open `index.html` in a browser, or upload the whole folder to any static host (Apache, Nginx, IIS, Netlify, Vercel, GitHub Pages, S3 and so on).

Some features, such as fonts, icons, photos and the map, load from the internet, so an internet connection is needed.

## 3. Rebranding for a broker (white-label checklist)

### Step 1 — Edit `assets/js/config.js`

This one file updates every page:

| Setting | What it changes |
| --- | --- |
| `brandName`, `brandSuffix` | Name shown in the header, footer and mobile menu |
| `logo` | Optional image logo, for example `'assets/images/logo.svg'`. Leave it empty to keep the built-in shield mark |
| `theme` | `emerald`, `ocean`, `violet`, `coral`, `midnight` or `custom` |
| `colors` | Your own `primary`, `accent` and `deep` colours (used when `theme` is `custom`). Soft and dark shades are worked out automatically |
| `showThemeSwitcher` | Demo colour picker on the right edge. **Set to `false` for a live broker website** |
| `phone`, `whatsapp`, `email`, `hours` | Contact details in the top bar, footer, contact page and floating Call/WhatsApp buttons |
| `legalName`, `registration`, `office` | Legal details in the footer and legal pages |
| `grievanceOfficer`, `grievanceEmail`, `grievancePhone` | Grievance page and privacy policy |
| `careersEmail` | "Apply by Email" links on the careers page |
| `social` | Social media links. Use `''` to hide an icon |
| `stats` | Optional company facts on the About page. Add verified numbers only. The section stays hidden while the list is empty |

### Step 2 — Find and replace across all files

Use your code editor's "replace in files" feature:

| Find | Replace with |
| --- | --- |
| `SureNest Insurance Brokers` | The broker's full brand name (page titles and social sharing tags) |
| `SureNest` | The broker's short brand name |
| `https://www.yourbroker.example/` | The broker's real website address (canonical and Open Graph tags) |
| `care@yourbroker.example` | The broker's email address (the fallback shown before config.js loads) |
| `+91 00000 00000` and `+910000000000` | The broker's phone number |

`config.js` updates what visitors see. The find-and-replace step also makes search engines and social previews use the right name.

### Step 3 — Replace placeholders

Search the files for `[` to find every placeholder:

- `[Broker Legal Name]`, `[IRDAI Registration No.]`, `[Registered Office Address]`, `[Working Hours]`
- `[Licence Category]`, `[Licence Valid Till]` and `[CIN]` in the footer disclosure and legal pages, `[Principal Officer Name]` and `[Year Established]` on the about page
- `[Grievance Officer Name]` and the escalation route on `company/grievance.html`
- `[Office City]` on the careers page and `[Jurisdiction City]` in the terms
- `[Insurer Name]` and `[Insurer tie-ups to be confirmed]` on the home, about, partners and disclaimer pages
- `[Advisor Name]`, `[Designation]` and `[Languages Spoken]` on the about and advisor support pages
- `[Author Name]` and `[Publish Date]` on the article page
- `[Date]` ("Last updated") on each legal page

Also replace:

- **Partner logos:** `assets/images/partner-logo.svg` placeholders on the home, about and partners pages. Only show insurers the broker is authorised to work with.
- **Advisor profiles:** the profile cards on the advisor support and about pages (names, designations, languages and focus areas).
- **Careers:** example roles on the careers page.
- **Articles:** sample articles, author and dates in the resources section.
- **Map:** the Google Maps link in `company/contact.html`. Replace `q=India` with the office address.

> **Important:** Never publish made-up registration numbers, licence details, insurer partnerships, awards or statistics. The legal pages are template text: have them reviewed by a qualified legal professional before going live.

### Step 4 — Logo and favicon

- Put the broker's logo in `assets/images/` and set `logo` in `config.js`.
- Replace `assets/images/favicon.svg` with the broker's icon.

## 4. Photos

The demo photos are free-to-use images from [Unsplash](https://unsplash.com/license), loaded from the Unsplash image CDN. For a live website:

1. Choose the broker's own photos, or download the ones you want to keep.
2. Save them in `assets/images/`.
3. Update the `src` of each `<img>` tag.
4. Keep the `alt` text meaningful, and keep `loading="lazy"` on images below the top of the page.

## 5. Forms

The contact, callback and newsletter forms check the visitor's input and show a thank-you message. **They do not send data anywhere.** To collect enquiries, connect them to the broker's platform or a form service, and update the privacy policy to match.

## 6. Animations and accessibility

- **Section titles** reveal word by word. Add `data-split` to any heading to use this.
- **Scroll reveals** use AOS. Add `data-aos="fade-up"`, `fade-left`, `fade-right` or `zoom-in` to any element.
- **Floating elements** move gently. Add `data-float` to any element.
- **Reduced motion:** when a visitor's device asks for less motion, all of these animations are switched off.
- **Accessibility features:**
  - skip link on every page
  - keyboard-friendly menus (Escape closes a dropdown)
  - visible focus outlines
  - labelled form fields
  - accessible accordions
  - alt text on images
  - one `<h1>` per page

## 7. Useful page features

- **Filters and search:** on the product directory, resource hub, articles, glossary and FAQ.
- **Topic links:** you can link straight to a filtered topic, for example `resources/articles.html?topic=Health` or `resources/index.html?topic=Claims`.
- **Legal pages and the article page:** have a sticky table of contents that highlights the current section.
- **Cookie notice:** your visitor's choice is remembered in their browser.

## 8. Deployment notes

- **404 page:** point your host's "not found" page at `404.html`. Its links are relative. If the site is at the root of a domain, you can add `<base href="/">` to the `<head>` of `404.html` so its links work from any missing URL.
- **Before launch:** add a `sitemap.xml` and `robots.txt` if your hosting setup needs them.

## 9. Built with

- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons 1.11](https://icons.getbootstrap.com/)
- [AOS 2.3](https://michalsnik.github.io/aos/)
- [GSAP 3.12](https://gsap.com/) with ScrollTrigger
- [Google Fonts](https://fonts.google.com/): Plus Jakarta Sans and DM Sans

All libraries load from the jsDelivr CDN. No build tools are needed: the site is plain HTML, CSS and JavaScript.
