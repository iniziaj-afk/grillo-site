/* ============================================================
   GRILLO GROUP - single source of truth for content. Edit THIS file.
   - Text that is translated lives in js/i18n.js (UI) - here only names/addresses (ar + en),
     numbers, links, hours and prices.
   - TODO / "" / null values render as "To be added" (يُضاف لاحقاً) on the site.
   - Hours: hoursSpec {open, close} 24h; close < open means after midnight.
   - Provenance of every value: see SOURCES.md
   ============================================================ */
window.GRILLO = {
 "brand": {
  "nameAr": "جريللو",
  "nameEn": "Grillo",
  "since": 1995,
  "phoneMain": "+966133476777",
  "phoneMainDisplay": "013 347 6777",
  "whatsapp": "966531800706",
  "whatsappBooking": "966531800706",
  "whatsappBookingDisplay": "053 180 0706",
  "complaintsPhone": "+966133476777",
  "complaintsPhoneDisplay": "013 347 6777",
  "complaintsWhatsapp": "966581048070",
  "complaintsWhatsappDisplay": "058 104 8070",
  "email": "cs@grillogo.com",
  "instagram": "https://instagram.com/grillo_aljubail",
  "tiktok": "https://www.tiktok.com/@grillorestgo",
  "orderOnline": "https://order.grillogo.com/m",
  "menuUrl": "https://order.grillogo.com/",
  "website": "https://www.grillogo.com/",
  "cr": "2055104363",
  "vat": "300484599700003",
  "domain": ""
 },
 "certification": {
  "standard": "ISO 22000:2018",
  "number": "SA26/00000112",
  "issuer": "SGS United Kingdom Ltd.",
  "validFrom": "2026-10-06",
  "validUntil": "2029-10-06",
  "branch": "fanateer",
  "foodCategory": "E",
  "photo": "assets/cert/iso22000.webp",
  "thumb": "assets/cert/iso22000-thumb.webp",
  "thumbW": 300,
  "thumbH": 423
 },

 "boats": {
  "name": {
   "ar": "مطاعم جريللو للرحلات البحرية",
   "en": "Grillo Hire Boat"
  },
  "address": {
   "ar": "الصناعية، الجبيل 35811",
   "en": "Al Sinaiyah, Al Jubail 35811"
  },
  "lat": 27.1353966,
  "lng": 49.5698966,
  "plusCode": "4HP9+5X",
  "maps": "https://maps.app.goo.gl/5ezCMCaEu98GxvXU6",
  "placeId": "0x3e350f2f2db823a5:0x64015abdc1cb2de2",
  "photos": [
   { "src": "assets/boats/hero.webp", "w": 675, "h": 1200, "altKey": "boats_alt_hero" },
   { "src": "assets/boats/01.webp", "w": 675, "h": 1200, "altKey": "boats_alt_setup" },
   { "src": "assets/boats/02.webp", "w": 900, "h": 1200, "altKey": "boats_alt_deck" },
   { "src": "assets/boats/03.webp", "w": 675, "h": 1200, "altKey": "boats_alt_table" }
  ]
 },
 "branches": [
  {
   "id": "fanateer",
   "bookUrl": "https://widget.servmeco.com/?oid=1276",
   "type": "restaurant",
   "name": {
    "ar": "مطعم جريللو الفناتير",
    "en": "Grillo Restaurant – Al-Fanateer"
   },
   "address": {
    "ar": "مطعم جريللو الفناتير، ضمان سنتر، شارع الشاطئ، حي الفناتير، الجبيل الصناعية 35811",
    "en": "Grillo Restaurant – Fanateer, Daman Center, Al Shati Street, Al Fanateer, Jubail Industrial City 35811"
   },
   "lat": 27.1326067,
   "lng": 49.5684346,
   "plusCode": "4HM9+29",
   "maps": "https://www.google.com/maps/search/?api=1&query=27.1326067,49.5684346",
   "phone": "+966133476777",
   "phoneDisplay": "013 347 6777",
   "hoursSpec": {
    "open": "06:00",
    "close": "02:00"
   },
   "rating": {
    "value": 4.3,
    "count": 11441,
    "source": "Google (via exa.ai place data)"
   },
   "cuisine": [
    "Middle Eastern",
    "Arabic grills",
    "Shawarma",
    "Breakfast"
   ],
   "group": "restaurants"
  },
  {
   "id": "firdous",
   "type": "restaurant",
   "name": {
    "ar": "مطعم مشوي جريللو – الفردوس",
    "en": "Grillo Restaurant – Al-Firdous"
   },
   "address": {
    "ar": "طريق الأحزاب، الفردوس، الجبيل 35812",
    "en": "Al Ahzab Rd, Al-Firdous, Jubail 35812"
   },
   "lat": 27.113356,
   "lng": 49.537881,
   "maps": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D8%B9%D9%85%20%D9%85%D8%B4%D9%88%D9%8A%20%D8%AC%D8%B1%D9%8A%D9%84%D9%84%D9%88%20%D8%A7%D9%84%D9%81%D8%B1%D8%AF%D9%88%D8%B3%20%D8%A7%D9%84%D8%AC%D8%A8%D9%8A%D9%84",
   "phone": "+966133476777",
   "phoneDisplay": "013 347 6777",
   "hoursSpec": {
    "open": "06:00",
    "close": "02:00"
   },
   "rating": {
    "value": 4.2,
    "count": 5183,
    "source": "Google (via exa.ai place data)"
   },
   "cuisine": [
    "Middle Eastern",
    "Arabic grills",
    "Shawarma"
   ],
   "group": "restaurants"
  },
  {
   "id": "malhama",
   "type": "butcher",
   "name": {
    "ar": "ملحمة جريللو",
    "en": "Grillo Butcher (Al-Malhama)"
   },
   "address": {
    "ar": "شارع الدمام 25، مركز اليمامة، الحجاز، الجبيل الصناعية 35814",
    "en": "25 Dammam St, Al-Yamamah Center, Al-Hijaz, Jubail Industrial City 35814"
   },
   "plusCode": "5H27+8C5",
   "maps": "https://maps.app.goo.gl/KvSDYPnEET3WCF7q7",
   "phone": "+966133476777",
   "phoneDisplay": "013 347 6777",
   "hoursSpec": {
    "open": "07:00",
    "close": "22:30"
   },
   "rating": {
    "value": 4.2,
    "count": 42,
    "source": "Google (via arabplaces.com)"
   },
   "group": "butcher"
  }
 ],
 "delivery": [   // url "" = placeholder ("To be added"). Fill in when links are known.
  {"id":"keeta","name":{"ar":"كيتا","en":"Keeta"},"url":"https://url.mykeeta.com/RtcuJoxz","branches":["fanateer","firdous"]},
 ],
 "menu": {
  "source": "https://order.grillogo.com/ (Grillo online ordering) – read 28 Nov 2026",
  "pricesVerified": true,
  "categories": [
   {
    "id": "offers",
    "name": {
     "ar": "العروض",
     "en": "Offers"
    },
    "items": [
     {
      "ar": "جمعة جريللو",
      "en": "Grillo Friday Deal",
      "desc": {
       "ar": "أرز، 9 أسياخ، نصف دجاجة مشوية، 3 أجنحة دجاج، مشروب غازي كبير",
       "en": "Rice, 9 skewers, half grilled chicken, 3 wings, large soft drink"
      },
      "price": 140,
      "img": "assets/photos/menu/m00.webp"
     },
     {
      "ar": "عرض الكيك",
      "en": "Cake deal",
      "desc": {
       "ar": "قطعتان كيك من اختيارك",
       "en": "2 pieces of cake of your choice"
      },
      "price": 14,
      "img": "assets/photos/menu/m01.webp"
     }
    ]
   },
   {
    "id": "breakfast",
    "name": {
     "ar": "الفطور",
     "en": "Breakfast"
    },
    "items": [
     {
      "ar": "فطور تركي",
      "en": "Turkish breakfast",
      "price": 69,
      "img": "assets/photos/menu/m02.webp"
     },
     {
      "ar": "فطور إنجليزي",
      "en": "English breakfast",
      "price": 29,
      "img": "assets/photos/menu/m03.webp"
     },
     {
      "ar": "صحن فول",
      "en": "Foul plate",
      "price": 10,
      "img": "assets/photos/menu/m04.webp"
     },
     {
      "ar": "صحن فلافل",
      "en": "Falafel plate",
      "price": 10,
      "img": "assets/photos/menu/m05.webp"
     },
     {
      "ar": "صحن شكشوكة",
      "en": "Shakshuka plate",
      "price": 12,
      "img": "assets/photos/menu/m06.webp"
     },
     {
      "ar": "صحن كبدة بالجبن",
      "en": "Liver with cheese plate",
      "price": 18,
      "img": "assets/photos/menu/m07.webp"
     }
    ]
   },
   {
    "id": "grills",
    "name": {
     "ar": "المشويات",
     "en": "Grills"
    },
    "items": [
     {
      "ar": "مشاوي جريللو",
      "en": "Grillo Mixed Grills",
      "price": 43,
      "img": "assets/photos/menu/m08.webp"
     },
     {
      "ar": "ريش غنم",
      "en": "Lamb chops",
      "price": 45,
      "img": "assets/photos/menu/m09.webp"
     },
     {
      "ar": "كباب توت وكرز",
      "en": "Berry & cherry kebab",
      "price": 43,
      "img": "assets/photos/menu/m10.webp"
     },
     {
      "ar": "عرايس",
      "en": "Arayes",
      "price": 28,
      "img": "assets/photos/menu/m11.webp"
     },
     {
      "ar": "دجاج على الفحم (نصف)",
      "en": "Charcoal chicken (half)",
      "price": 23,
      "img": "assets/photos/menu/m12.webp"
     },
     {
      "ar": "مسحب على الفحم",
      "en": "Charcoal mus'hab",
      "price": 24,
      "img": "assets/photos/menu/m13.webp"
     },
     {
      "ar": "روبيان مشوي",
      "en": "Grilled shrimp",
      "price": 42,
      "img": "assets/photos/menu/m14.webp"
     },
     {
      "ar": "هامور مشوي (صحن)",
      "en": "Grilled hamour plate",
      "price": 40,
      "img": "assets/photos/menu/m15.webp"
     }
    ]
   },
   {
    "id": "mains",
    "name": {
     "ar": "الأطباق الرئيسية",
     "en": "Main dishes"
    },
    "items": [
     {
      "ar": "المنسف الأردني",
      "en": "Jordanian Mansaf",
      "price": 69,
      "img": "assets/photos/menu/m16.webp"
     },
     {
      "ar": "مضغوط حاشي",
      "en": "Hashi Madghoot",
      "price": 59,
      "img": "assets/photos/menu/m17.webp"
     },
     {
      "ar": "دجاج برياني",
      "en": "Chicken biryani",
      "price": 31,
      "img": "assets/photos/menu/m18.webp"
     },
     {
      "ar": "مجبوس",
      "en": "Machboos",
      "price": 32,
      "img": "assets/photos/menu/m19.webp"
     },
     {
      "ar": "كبة باللبن",
      "en": "Kibbeh in yogurt",
      "price": 30,
      "img": "assets/photos/menu/m20.webp"
     },
     {
      "ar": "بشاميل",
      "en": "Béchamel pasta",
      "price": 20,
      "img": "assets/photos/menu/m21.webp"
     },
     {
      "ar": "سباغيتي لحم",
      "en": "Meat spaghetti",
      "price": 22,
      "img": "assets/photos/menu/m22.webp"
     },
     {
      "ar": "لازانيا",
      "en": "Lasagna",
      "price": 20,
      "img": "assets/photos/menu/m23.webp"
     }
    ]
   },
   {
    "id": "broasted",
    "name": {
     "ar": "البروستد",
     "en": "Broasted"
    },
    "items": [
     {
      "ar": "بروستد (4 قطع)",
      "en": "Broasted (4 pcs)",
      "price": 19,
      "img": "assets/photos/menu/m24.webp"
     },
     {
      "ar": "بروستد حار",
      "en": "Spicy broasted",
      "price": 20,
      "img": "assets/photos/menu/m25.webp"
     },
     {
      "ar": "مسحب (5 قطع)",
      "en": "Mus'hab (5 pcs)",
      "price": 20,
      "img": "assets/photos/menu/m26.webp"
     },
     {
      "ar": "بروستد روبيان",
      "en": "Shrimp broasted",
      "price": 48,
      "img": "assets/photos/menu/m27.webp"
     }
    ]
   },
   {
    "id": "starters",
    "name": {
     "ar": "المقبلات والشوربة",
     "en": "Starters & Soup"
    },
    "items": [
     {
      "ar": "حمص",
      "en": "Hummus",
      "price": 11,
      "img": "assets/photos/menu/m28.webp"
     },
     {
      "ar": "متبل",
      "en": "Mutabbal",
      "price": 11,
      "img": "assets/photos/menu/m29.webp"
     },
     {
      "ar": "كبة مقلية (5 قطع)",
      "en": "Fried kibbeh (5 pcs)",
      "price": 15,
      "img": "assets/photos/menu/m30.webp"
     },
     {
      "ar": "سمبوسة (12 قطعة)",
      "en": "Samosa (12 pcs)",
      "price": 12,
      "img": "assets/photos/menu/m31.webp"
     },
     {
      "ar": "شوربة عدس",
      "en": "Lentil soup",
      "price": 14,
      "img": "assets/photos/menu/m32.webp"
     },
     {
      "ar": "شوربة الحريرة",
      "en": "Harira soup",
      "price": 18,
      "img": "assets/photos/menu/m33.webp"
     }
    ]
   },
   {
    "id": "shawarma",
    "name": {
     "ar": "الشاورما",
     "en": "Shawarma"
    },
    "items": [],
    "note": {
     "ar": "أسعار الشاورما حسب الحجم – راجع صفحة الطلب أونلاين",
     "en": "Shawarma prices vary by size – see online ordering page"
    }
   }
  ]
 },
 "events": {
  "name": {
   "ar": "جريللو للحفلات والمناسبات وطبخ الذبايح",
   "en": "Grillo Events – Parties, Occasions & Slaughter Cooking"
  },
  "short": {
   "ar": "جريللو للمناسبات",
   "en": "Grillo Events"
  },
  "services": [
   {
    "ar": "تنظيم الحفلات والمناسبات",
    "en": "Party & event organization"
   },
   {
    "ar": "بوفيهات مفتوحة للمناسبات والحفلات الخارجية",
    "en": "Open buffets for outdoor parties & occasions"
   },
   {
    "ar": "طبخ الذبايح (حسب الطلب)",
    "en": "Slaughter (dhabaih) cooking – on request"
   },
   {
    "ar": "ضيافة وتقديم راقٍ",
    "en": "Hospitality & service"
   },
   {
    "ar": "تجمعات العائلة والفطور",
    "en": "Family gatherings & breakfast"
   }
  ],
  "types": [
   {
    "v": "buffet",
    "ar": "بوفيه مفتوح",
    "en": "Open buffet"
   },
   {
    "v": "dhabiha",
    "ar": "طبخ ذبيحة",
    "en": "Slaughter cooking"
   },
   {
    "v": "party",
    "ar": "حفل / مناسبة",
    "en": "Party / occasion"
   },
   {
    "v": "family",
    "ar": "تجمع عائلي",
    "en": "Family gathering"
   },
   {
    "v": "hospitality",
    "ar": "ضيافة",
    "en": "Hospitality"
   }
  ],
  "plusCode": "3HH3+PG2 Jubail",
  "lat": 27.0793,
  "lng": 49.5538,
  "maps": "https://www.google.com/maps/search/?api=1&query=3HH3%2BPG2+Jubail",
  "hoursSpec": {
   "open": "07:00",
   "close": "23:30"
  },
  "verifiedOnGoogle": false,
  "phone": "+966531800706",
  "phoneDisplay": "053 180 0706",
  "whatsapp": "966531800706",
  "group": "events",
  "offers": [
   {
    "id": "cooking",
    "price": 350,
    "tKey": "ev_o1"
   },
   {
    "id": "full",
    "price": 2300,
    "tKey": "ev_o2",
    "featured": true
   }
  ]
 },
 "seoKeywords": {
  "ar": "جريللو, مطعم جريللو الجبيل, مطاعم الجبيل الصناعية, مشويات الجبيل, شاورما الجبيل, فطور الجبيل, بوفيه مناسبات الجبيل, طبخ ذبايح الجبيل, مطعم الفناتير, مطعم الفردوس, ملحمة الجبيل",
  "en": "Grillo, Grillo Jubail, restaurants in Jubail Industrial City, Arabic grills Jubail, shawarma Jubail, breakfast Jubail, catering Jubail, dhabaih cooking Jubail, Fanateer restaurant, Firdous restaurant, butcher Jubail"
 },
 "offers": [
  {
   "id": "stuffed_pigeon",
   "photo": "assets/photos/offers/stuffed-pigeon.webp",
   "tKey": "stuffed_pigeon",
   "group": "restaurants",
   "portrait": true
  },
  {
   "id": "chicken_mulukhiyah",
   "photo": "assets/photos/offers/chicken-mulukhiyah.webp",
   "tKey": "chicken_mulukhiyah",
   "group": "restaurants",
   "portrait": true
  },
  {
   "id": "seafood_soup",
   "photo": "assets/photos/offers/seafood-soup.webp",
   "tKey": "seafood_soup",
   "group": "restaurants",
   "branches": ["fanateer", "firdous"],
   "portrait": true
  },
  {
   "id": "hyderabadi_biryani",
   "photo": "assets/photos/offers/hyderabadi-biryani.webp",
   "tKey": "hyderabadi_biryani",
   "group": "restaurants",
   "branch": "fanateer",
   "portrait": true
  },
  {
   "id": "mansaf",
   "price": 69,
   "photo": "assets/photos/offers/mansaf.webp",
   "tKey": "mansaf",
   "group": "restaurants",
   "branch": "fanateer"
  },
  {
   "id": "cooking",
   "price": 350,
   "photo": "assets/photos/offers/thabayeh.webp",
   "tKey": "ev_o1",
   "group": "events"
  },
  {
   "id": "full",
   "price": 2300,
   "photo": "assets/photos/offers/thabayeh.webp",
   "tKey": "ev_o2",
   "group": "events",
   "featured": true
  }
 ],
 "categories": [
  {
   "id": "restaurants",
   "page": "restaurants.html",
   "cover": "assets/hero/card-restaurants.webp"
  },
  {
   "id": "events",
   "page": "events.html",
   "cover": "assets/hero/card-events.webp"
  },
  {
   "id": "butcher",
   "page": "butcher.html",
   "cover": "assets/hero/card-butchery.webp"
  }
 ]
};
