#!/usr/bin/env python3
"""Regenerates the HTML shells (shared <head>, hreflang, meta). Usage: python3 scripts/build-pages.py [https://your-domain.com]
Content is rendered client-side from js/data.js + js/i18n.js (+ js/menu-data.js on the menu page). hreflang uses ?lang=xx URLs."""
import sys, os
DOMAIN = (sys.argv[1] if len(sys.argv) > 1 else 'https://YOUR-DOMAIN.example').rstrip('/')
LANGS = [('ar','ar'),('en','en'),('ur','ur'),('hi','hi'),('bn','bn'),('ml','ml'),('fil','fil'),('ko','ko'),('ja','ja'),('zh','zh-Hans')]
PAGES = {
 'index.html': ('home','جريللو | مجموعة جريللو — مطاعم ومناسبات وملحمة في الجبيل الصناعية','مجموعة جريللو في الجبيل الصناعية منذ 1995: مطاعم ومشويات (الفناتير والفردوس)، جريللو للمناسبات (بوفيهات وطبخ الذبايح)، وملحمة جريللو.', ''),
 'restaurants.html': ('restaurants','مطاعم جريللو الجبيل الصناعية — الفناتير والفردوس | المنيو','مطعم جريللو في الجبيل الصناعية: فرع الفناتير وفرع الفردوس — مشويات، شاورما، فطور، منسف أردني، والمنيو بالأسعار.',''),
 'events.html': ('events','جريللو للحفلات والمناسبات وطبخ الذبايح — الجبيل الصناعية','تنظيم حفلات وبوفيهات وطبخ الذبايح وضيافة في الجبيل الصناعية: طبخ الذبيحة 350 ريال، العرض المتكامل 2300 ريال.','theme-events'),
 'butcher.html': ('butcher','ملحمة جريللو — لحوم طازجة وذبائح في الجبيل الصناعية','ملحمة جريللو في مركز اليمامة بالحجاز، الجبيل الصناعية: لحوم طازجة، تجهيز للشوي، وذبائح للمناسبات. يومياً 7 ص – 10:30 م.',''),
 'menu.html': ('menu','منيو جريللو — الفناتير والفردوس | الجبيل الصناعية','منيو مطعمي جريللو الفناتير والفردوس في الجبيل الصناعية، بالأسعار من موقع الطلب الرسمي.',''),
}
root = os.path.join(os.path.dirname(__file__), '..')
for fn, (page, title, desc, theme) in PAGES.items():
    alts = ''.join(f'<link rel="alternate" hreflang="{h}" href="{DOMAIN}/{fn}?lang={c}">\n' for c, h in LANGS)
    alts += f'<link rel="alternate" hreflang="x-default" href="{DOMAIN}/{fn}">\n<link rel="canonical" href="{DOMAIN}/{fn}">\n'
    html = f'''<!doctype html>
<html lang="ar" dir="rtl" data-lang="ar">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="keywords" content="">
<meta name="theme-color" content="#4C7356">
<meta property="og:type" content="restaurant"><meta property="og:site_name" content="Grillo / جريللو"><meta property="og:locale" content="ar_SA">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{DOMAIN}/assets/img/logo-600.webp">
<meta name="geo.region" content="SA-04"><meta name="geo.placename" content="Jubail Industrial City">
{alts}<link rel="icon" href="assets/img/favicon-64.png" type="image/png"><link rel="apple-touch-icon" href="assets/img/icon-192.png">
<link rel="preload" href="assets/fonts/NotoKufiArabic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="{page}" class="{theme}">
<main id="app"></main>
<noscript><p style="padding:20px;text-align:center">جريللو — الجبيل الصناعية · 013 347 6777 · <a href="https://order.grillogo.com/">order.grillogo.com</a></p></noscript>
<script src="js/data.js"></script>
{('<script src="js/menu-data.js"></script>\n' if page == 'menu' else '')}<script src="js/gallery.js"></script>
<script src="js/i18n.js"></script>
<script src="js/app.js"></script>
</body>
</html>
'''
    open(os.path.join(root, fn), 'w', encoding='utf8').write(html)
print('ok', DOMAIN)
