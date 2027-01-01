# Sources & provenance (as of 28 Nov 2026)

## Business data
- Branch names, addresses, hours, phone 013 347 6777 and Maps links: owner's Google Business Profile manager (confirmed by Ahmed, 28 Nov 2026).
- Grillo Butcher hours: confirmed by Ahmed — daily 07:00–22:30.
- Grillo Events location (plus code 3HH3+PG2) and hours 07:00–23:30: from owner; not yet verified on Google.
- Events offers (cooking only 350 SAR on 3 platters; full package 2,300 SAR = sheep from Grillo Butcher + 3 platters + 10 plates jareesh): from the designer's offer artwork/captions (`grillo-ads/events/`).
- Mansaf (Naimi lamb) 69 SAR, Fanateer: designer's offer artwork/caption (`grillo-ads/mansaf/`) and order.grillogo.com.
- Lat/lng Fanateer & Firdous: exa.ai place data (approx.). Ratings: Google via exa.ai / arabplaces.com.
- Menu highlights on `restaurants.html` (SAR): curated subset of https://order.grillogo.com/ read 28 Nov 2026; item thumbnails — `assets/photos/menu/`.
- Full restaurant menu on `menu.html` (SAR, tax-inclusive): https://order.grillogo.com/ via `PUT /delivery_areas/{720|721}/` (Fanateer pickup id=720 / outlet 21154, Firdous pickup id=721 / outlet 20418) then `GET /pages/home` (Accept: application/json), re-checked 29 Nov 2026. Item photos from that site's Cloudinary URLs, resized to ≤400px WebP in `assets/menu/`. Regenerator: `scripts/build-menu-data.py`. Shared items have identical prices at both branches; assortment differs (Fanateer 447 priced items, Firdous 414).
- Ordering: https://order.grillogo.com/m (menu https://order.grillogo.com/). Keeta link and table booking (https://widget.servmeco.com/?oid=1276, Fanateer): from the Google listings.
- Talabat (Al-Firdous, https://www.talabat.com/ar/ksa/restaurant/16220/grillo--al-fardous and the English `/ksa/` URL): not used for prices. On 29 Nov 2026 both restaurant URLs returned HTTP 307 to the Talabat country homepage (`/ar/ksa`, `/ksa`); JSON/API probes returned 404 or the same homepage. No item prices could be cross-checked.
- Instagram @grillo_aljubail (Google listing); TikTok @grillorestgo (owner).
- ISO 22000:2018 certificate SA26/00000112 (SGS United Kingdom Ltd.), Al-Fanateer branch only (certificate records the branch's previous address; current address updated 1 Jan 2027): provided by Ahmed (certificate photo), 30 Nov 2026. Valid 06 October 2026–06 October 2029, subject to satisfactory surveillance audits. Food Category E (catering/food service). Site uses a text/CSS badge plus a cropped photo of the certificate itself (`assets/cert/iso22000.webp`, thumb `iso22000-thumb.webp`) from Ahmed’s photo (`grillo-ads/certs/iso22000_SA26-00000112.jpg`, 30 Nov 2026): steel background trimmed, sheet slightly straightened; logos and QR on the document are part of the photograph. No separate SGS, UKAS or IAF logo files are used.
- CR 2055104363: shown in the grillogo.com footer (legal name مطعم ركن مشوي الجديد لتقديم الوجبات) — confirm.
- Placeholders: WhatsApp number, email, VAT number, final domain.

## Brand assets (designer, `/workspace/grillo-ads/`)
- Logo (`brand/logo.png`, `logo_w1200.png`) → `assets/img/logo-*.webp`, emblem crop → `emblem-96.webp`, `favicon-64.png`, `icon-192.png`.
- Colors gold #A58D43, green #4C7356 (events: lighter green from the events sign). Fonts Cairo + Noto Kufi Arabic (`brand/fonts/`, subset to WOFF2).
- `web/hero_1920x800`, `hero_1080x1350`, `card_restaurants`, `card_events` → `assets/hero/` (text-free banners). `card_butchery` is AI-generated → kept only as `assets/hero/card-butchery-designer.webp` (unused); the butcher card uses a real owner photo.
- `mansaf_photo.jpg`, `events/thabayeh_photo.jpg`, `events/*_post_1080x1350.png`, `grillo_events_sign.jpg` → `assets/photos/offers`, `assets/photos/events`, gallery copies. (`brand/photo_boxes.jpg` is a debug image with drawn rectangles and `photo_full_sm.jpg` duplicates the mansaf photo — not used.)

## Gallery photos — Google Maps listing photos (curated, resized to ≤1000px WebP)
Collected by the Maps Manager into `/workspace/grillo-photos/<branch>/` (source URLs in each `urls.tsv`). Only owner/food/vibe photos with no overlaid text were picked; `menu_` images and customer-looking photos avoided.

| Site file | Origin |
|---|---|
| `assets/photos/gallery/fanateer/fan-owner-024.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_014.jpg`) |
| `assets/photos/gallery/fanateer/fan-owner-041.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_031.jpg`) |
| `assets/photos/gallery/fanateer/fan-owner-026.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_016.jpg`) |
| `assets/photos/gallery/fanateer/fan-owner-017.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_007.jpg`) |
| `assets/photos/gallery/fanateer/fan-owner-018.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_008.jpg`) |
| `assets/photos/gallery/fanateer/fan-vibe-097.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/vibe_187.jpg`) |
| `assets/photos/gallery/fanateer/fan-vibe-098.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/vibe_188.jpg`) |
| `assets/photos/gallery/fanateer/fan-vibe-093.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/vibe_183.jpg`) |
| `assets/photos/gallery/firdous/fir-owner-009.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_001.jpg`) |
| `assets/photos/gallery/firdous/fir-vibe-090.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/vibe_151.jpg`) |
| `assets/photos/gallery/firdous/fir-owner-016.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_008.jpg`) |
| `assets/photos/gallery/firdous/fir-vibe-089.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/vibe_150.jpg`) |
| `assets/photos/gallery/firdous/fir-vibe-093.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/vibe_154.jpg`) |
| `assets/photos/gallery/firdous/fir-vibe-092.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/vibe_153.jpg`) |
| `assets/photos/gallery/firdous/fir-owner-025.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_017.jpg`) |
| `assets/photos/gallery/butcher/but-owner-024.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_021.jpg`) |
| `assets/photos/gallery/butcher/but-owner-042.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_039.jpg`) |
| `assets/photos/gallery/butcher/but-owner-004.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_001.jpg`) |
| `assets/photos/gallery/butcher/but-owner-007.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_004.jpg`) |
| `assets/photos/gallery/butcher/but-owner-009.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_006.jpg`) |
| `assets/photos/gallery/butcher/but-owner-028.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_025.jpg`) |
| `assets/photos/gallery/butcher/but-owner-040.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_037.jpg`) |
| `assets/photos/gallery/butcher/but-owner-021.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_018.jpg`) |
| `assets/photos/gallery/butcher/but-owner-008.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_005.jpg`) |
| `assets/photos/gallery/butcher/but-owner-012.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_009.jpg`) |
| `assets/photos/gallery/butcher/but-owner-049.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_046.jpg`) |
| `assets/photos/gallery/butcher/but-owner-029.webp` | Google Maps listing photo, Grillo butcher (`grillo-photos/butcher/owner_026.jpg`) |
| `assets/photos/gallery/food/fan-food-001.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/food_170.jpg`) |
| `assets/photos/gallery/food/fan-food-003.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/food_172.jpg`) |
| `assets/photos/gallery/food/fan-food-004.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/food_173.jpg`) |
| `assets/photos/gallery/food/fan-food-005.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/food_174.jpg`) |
| `assets/photos/gallery/food/fan-food-009.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/food_178.jpg`) |
| `assets/photos/gallery/food/fan-owner-016.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_006.jpg`) |
| `assets/photos/gallery/food/fan-owner-020.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_010.jpg`) |
| `assets/photos/gallery/food/fan-owner-028.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_018.jpg`) |
| `assets/photos/gallery/food/fan-owner-029.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_019.jpg`) |
| `assets/photos/gallery/food/fan-owner-037.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_027.jpg`) |
| `assets/photos/gallery/food/fir-owner-018.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_010.jpg`) |
| `assets/photos/gallery/food/fir-owner-036.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_028.jpg`) |
| `assets/photos/gallery/food/fir-owner-069.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_061.jpg`) |
| `assets/photos/gallery/food/fir-owner-010.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_002.jpg`) |
| `assets/photos/gallery/food/fir-owner-050.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_042.jpg`) |
| `assets/photos/gallery/events/fan-owner-072.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_062.jpg`) |
| `assets/photos/gallery/events/fan-owner-074.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_064.jpg`) |
| `assets/photos/gallery/events/fan-owner-061.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_051.jpg`) |
| `assets/photos/gallery/events/fan-owner-066.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_056.jpg`) |
| `assets/photos/gallery/events/fan-owner-057.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_047.jpg`) |
| `assets/photos/gallery/events/fan-owner-081.webp` | Google Maps listing photo, Grillo fanateer (`grillo-photos/fanateer/owner_071.jpg`) |
| `assets/photos/gallery/events/fir-owner-041.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_033.jpg`) |
| `assets/photos/gallery/events/fir-owner-029.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_021.jpg`) |
| `assets/photos/gallery/events/fir-owner-014.webp` | Google Maps listing photo, Grillo firdous (`grillo-photos/firdous/owner_006.jpg`) |
Credit: © Grillo (photos from the business's Google Maps listings). Confirm usage rights with the owner before launch.


## Boat trips (Grillo Hire Boat)
Verified from the official Google Maps listing on 30 Nov 2026 (https://maps.app.goo.gl/5ezCMCaEu98GxvXU6, place id `0x3e350f2f2db823a5:0x64015abdc1cb2de2`), confirmed by Ahmed:
- Name: Grillo Hire Boat / مطاعم جريللو للرحلات البحرية
- Address: الصناعية (Al Sinaiyah), Al Jubail 35811, Saudi Arabia
- Plus code: 4HP9+5X
- Coordinates: 27.1353966, 49.5698966 (from the resolved Maps place URL)
- Boat-trip booking WhatsApp: 966531800706 (053 180 0706), confirmed by Ahmed on 1 Dec 2026 from his contact card «حفلات جريللو / قسم الفعاليات (جريللو)». Originally used only for the homepage boat-trip button («احجز رحلة عبر واتساب»); since 30 Dec 2026 it is also the Grillo Events number (see below). Since 30 Dec 2026, the general site WhatsApp (floating button and branch inquiry buttons) also uses 966531800706 (previously 966581048070, now reserved for complaints WhatsApp). Landline 013 347 6777 and the Servmeo table-booking widget are unchanged. The Google listing also shows this 053 number.
- Hours, package prices, and capacity are **not** published (not independently confirmed as current for the site).

### Photos
Listing photos downloaded from that Google Maps place (Nov 2026). Hero file is swap-ready: replace `assets/boats/hero.webp` to change the main image without other code changes.

| Site file | Source (Maps listing photo) | Description |
|---|---|---|
| `assets/boats/hero.webp` | listing photo (food table + open sea, long edge 1200) | Main / swap-ready image |
| `assets/boats/01.webp` | listing photo (dining setup on the boat at the marina) | Gallery |
| `assets/boats/02.webp` | listing photo (boat deck underway) | Gallery |
| `assets/boats/03.webp` | listing photo (decorated table on the boat at the marina) | Gallery |

Credit: photos from the business's Google Maps listing (Grillo Hire Boat). Confirm usage rights with the owner before launch. Not used: brochure/illustration yacht images under `grillo-ads`, a marina photo of a different vessel labelled "AL SHERA BOAT", and jet-ski / generic shoreline shots from the same listing.


## Events page hero (Dec 2026)
The foggy night photo of the outdoor "GRILLO EVENTS / جريللو للمناسبات" signboard (`grillo_events_sign.jpg`, previously `assets/photos/events/sign.webp`) was replaced at Ahmed's request with a branded Grillo Events composition.

Design source (not in the repo): `/workspace/grillo-events-hero/make_hero.py` (and PNG previews in the same folder).

| Site file | Role |
|---|---|
| `assets/photos/events/hero.webp` (2000×1180) | Events page hero (desktop, ≥800px) and events.html OG image |
| `assets/photos/events/hero-mobile.webp` (1080×1350) | Events page hero on small screens |

Artwork: official Grillo G mark (green ring + gold grill bars) from `grillo-ads/brand/logo.png`; bilingual Events lockup and service line (تنظيم حفلات · بوفيه · ذبائح · ضيافة) set in Cairo and Noto Kufi Arabic; brand gold #A58D43 and green #4C7356 on a deep-green gradient with a subtle grill-bar + star pattern; gold-framed banquet photo from `grillo-ads/events/thabayeh_photo.jpg` (the same real Events table already used for the homepage events card and the طبخ الذبيحة offer). No prices or phone numbers are baked into the image. The homepage events category card (`assets/hero/card-events.webp`) was already that banquet photo, not the sign, and was left unchanged.


## Booking contacts (1 Dec 2026)
Ahmed confirmed 053 180 0706 (`966531800706`, contact card «حفلات جريللو / قسم الفعاليات (جريللو)») is the official WhatsApp for boat-trip bookings. On the site it is stored as `brand.whatsappBooking` and is used for the homepage `#boats` button «احجز رحلة عبر واتساب». As of 30 Dec 2026, Grillo Events contacts, the floating WhatsApp button and all branch WhatsApp buttons also use this number (see below).

There is no separate restaurant-reservation WhatsApp or phone on the site. Table booking at Al-Fanateer is the Servmeo widget («احجز طاولة», https://widget.servmeco.com/?oid=1276). Al-Firdous has no `bookUrl`. Branch WhatsApp buttons (home, restaurants, butcher, menu) remain inquiry messages («أرغب بالاستفسار») on `brand.whatsapp` 966531800706, as does the floating button (Ahmed's instruction of 30 Dec 2026; previously 966581048070). Branch and footer call links stay on landline 013 347 6777. Numbers 920003069 and 0500884393 are not published.

## Complaints contacts (30 Dec 2026)
- Complaints & feedback: calls to 013 347 6777 (`+966133476777`); WhatsApp only to 058 104 8070 (`966581048070`). Both given by Ahmed on 30 Dec 2026; shown in the shared footer.

## Grillo Events contacts (30 Dec 2026)
- On 30 Dec 2026 Ahmed instructed that events requests go to 053 180 0706 («طلبات المناسبات تروح 0706»). The events request form uses `events.whatsapp` `966531800706`. The events hero call button, events info box and events structured data use `events.phone` `+966531800706` (previously 013 347 6777). Branch phone numbers, the floating call button, the general footer and the complaints footer are unchanged.

## Current contact numbers (30 Dec 2026)
- On 30 Dec 2026 Ahmed extended his instruction so that the floating WhatsApp button and all branch WhatsApp buttons also go to 053 180 0706. Contact use is now:
  - `966531800706` (053 180 0706): events requests and events calls, bookings, boat trips, the floating WhatsApp button and all branch WhatsApp buttons.
  - `966581048070` (058 104 8070): complaints WhatsApp only, in the shared footer. Every other WhatsApp link previously using this number now goes to 966531800706.
  - 013 347 6777: calls to branches, the floating call button, the general footer and complaint calls.
  - Restaurant table booking at Al-Fanateer remains the Servmeo widget.

## Al-Fanateer address correction (1 Jan 2027)
- Current Al-Fanateer address, coordinates 27.1326067, 49.5684346, plus code 4HM9+29 and coordinate-based Maps link: correction from Ahmed, relayed by Maps Manager on 1 Jan 2027, superseding the previous address and approximate Fanateer coordinates.
