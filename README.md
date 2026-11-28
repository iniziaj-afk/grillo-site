# Grillo Group (جريللو) — static website · draft preview

Mobile-first static site. **No build step, no server code** — upload the folder root to any static host (Vercel / Netlify / Cloudflare Pages / S3 / plain nginx). All paths are relative.

Pages: `index.html` (group home with 3 category cards) · `restaurants.html` (Al-Fanateer + Al-Firdous, menu, delivery) · `events.html` (Grillo Events, offers, WhatsApp booking form) · `butcher.html` (Grillo Butcher).

## Edit content
| What | Where |
|---|---|
| Branches, hours, phones, maps links, prices, menu items, delivery links, offers, WhatsApp / CR / VAT / domain | `js/data.js` (empty `""`/`null` = shows "To be added / يُضاف لاحقاً") |
| All UI text in 10 languages | `js/i18n.js` |
| Colors & fonts | CSS variables at the top of `css/style.css` (`--c-green`, `--c-gold`, `--c-events`, `--font-head`, `--font-body`) |
| Gallery photos | drop files into `assets/photos/gallery/{fanateer,firdous,butcher,events,food,offers}/`, then `python3 scripts/build-gallery.py` (converts to WebP, writes `js/gallery.js`; optional `captions.json` per folder) |
| Domain / hreflang / canonical | `python3 scripts/build-pages.py https://your-domain.com` (regenerates the 4 HTML shells) + set `brand.domain` in `data.js` |

**Still to fill in `js/data.js`:** `brand.whatsapp` (digits, intl format e.g. `9665XXXXXXXX`), `brand.vat`, `brand.email`, `brand.domain`, delivery URLs for HungerStation / Jahez / Mrsool / ToYou. Until WhatsApp is set, WhatsApp buttons are greyed placeholders and the events form opens WhatsApp's contact picker with the prefilled (Arabic) message.

## Languages
Arabic (default, RTL) · English · اردو Urdu (RTL) · हिन्दी Hindi · বাংলা Bengali · മലയാളം Malayalam · Filipino · 한국어 Korean · 日本語 Japanese · 简体中文 Chinese.
Picker in the header; choice saved in `localStorage`, also `?lang=xx` in the URL (used by `hreflang` tags). `<html lang/dir>` is set per language.
Arabic + English are the reviewed baseline. **Korean, Japanese, Chinese, Urdu, Hindi, Filipino, Bengali and Malayalam are machine-drafted — they need native-speaker review before launch** (especially the offer descriptions: "dhabaih", "jareesh", "mansaf", "jameed" are transliterated/explained by a draft).
Menu item names show Arabic + English only (English main name in non-Arabic languages); category headings and UI are translated. Addresses are Arabic/English only.
WhatsApp booking messages are always sent in Arabic (staff language) and mention the customer's chosen UI language.

## Fonts
Brand fonts are self-hosted subsets (`assets/fonts/`): **Cairo** (headings, prices) and **Noto Kufi Arabic** (body). Per-script Noto families (Korean/Japanese/Chinese/Urdu Nastaliq/Devanagari/Bengali/Malayalam) are loaded from Google Fonts **only when that language is selected**. To self-host them instead, drop WOFF2 files in `assets/fonts/` and replace the `gfont` entries in `js/i18n.js`.

## SEO
Per-page title/description, Arabic/English meta + keywords for الجبيل الصناعية, `hreflang` for all 10 languages (+ x-default, canonical), Open Graph. JSON-LD (generated in `js/app.js` from `data.js`): `Restaurant` ×2, `ButcherShop`, `Caterer/LocalBusiness` (Grillo Events, with the two offers), `Organization` on home. Set the real domain before launch (see above).

## Data provenance
See `SOURCES.md`.
