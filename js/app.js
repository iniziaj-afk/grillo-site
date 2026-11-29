(function () {
  const D = window.GRILLO, B = D.brand, I = window.I18N, G = window.GALLERY || {};
  const PAGE = document.body.dataset.page || "home";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const langs = I.languages, byCode = c => langs.find(l => l.code === c);
  let lang = (() => {
    const q = new URLSearchParams(location.search).get("lang"), s = localStorage.getItem("grillo_lang");
    return [q, s].find(c => c && byCode(c)) || "ar";
  })();
  const tt = k => (I.t[lang] && I.t[lang][k] != null) ? I.t[lang][k] : (I.t.en[k] != null ? I.t.en[k] : I.t.ar[k]);
  const ar = k => I.t.ar[k];
  const isAr = () => lang === "ar";
  const nm = o => (isAr() ? o.ar : o.en) || o.en || o.ar;       // main name: Arabic in AR, English elsewhere
  const nm2 = o => (isAr() ? o.en : o.ar);                      // secondary name
  const pn = n => Number(n).toLocaleString("en-US");
  const tel = p => "tel:" + p;
  const waLink = text => B.whatsapp ? `https://wa.me/${B.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}` : (text ? `https://wa.me/?text=${encodeURIComponent(text)}` : "");
  const price = v => v == null ? `<span class="tbd">${tt("tbd")}</span>` : `<span class="price">${pn(v)} <small>${tt("sar")}</small></span>`;
  const hoursTxt = h => `${tt("daily")} <span class="ltr">${h.open} – ${h.close}</span>`;
  const phoneLink = (p, d) => `<a href="${tel(p)}" class="ltr">${d}</a>`;
  const isNull = v => !v;
  const ph = t => `<span class="ph-inline">${t}</span>`;
  const loadedFonts = {};
  const IMG_LOGO = "assets/img/logo-600.webp";

  /* ---------- language handling ---------- */
  function applyLang() {
    const L = byCode(lang);
    const h = document.documentElement;
    h.lang = L.htmlLang || L.code; h.dir = L.dir; h.dataset.lang = L.code;
    if (L.gfont && !loadedFonts[L.code]) {
      loadedFonts[L.code] = 1;
      const k = document.createElement("link"); k.rel = "stylesheet";
      k.href = `https://fonts.googleapis.com/css2?family=${L.gfont}&display=swap`; document.head.appendChild(k);
    }
    localStorage.setItem("grillo_lang", lang);
  }
  function setLang(c) { lang = c; applyLang(); render(); }

  /* ---------- shared shell ---------- */
  const NAV = [["index.html", "nav_home", "home"], ["restaurants.html", "nav_rest", "restaurants"], ["events.html", "nav_events", "events"], ["butcher.html", "nav_butcher", "butcher"]];
  function shell() {
    document.body.insertAdjacentHTML("afterbegin", `<header class="top"><div class="top-row"><a class="brand" href="index.html"><img src="assets/img/emblem-96.webp" width="40" height="40" alt=""><span id="brandName"></span></a>
      <select id="langSel" class="langsel" aria-label="Language">${langs.map(l => `<option value="${l.code}">${l.name}</option>`).join("")}</select></div>
      <nav class="nav" id="nav"></nav></header>`);
    document.body.insertAdjacentHTML("beforeend", `<footer id="contact"><div class="foot-in">
      <div><img class="flogo" src="assets/img/logo-300.webp" alt="Grillo" width="110" height="88"><p id="footTag"></p></div>
      <div><h4 id="fContactH"></h4><p><a id="fPhone"></a></p>${B.email ? `<p><a class="ltr" href="mailto:${esc(B.email)}">${esc(B.email)}</a></p>` : ""}<p><a href="${B.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${B.tiktok}" target="_blank" rel="noopener">TikTok</a></p><p><a href="${B.website}" target="_blank" rel="noopener">${B.website.replace(/^https?:\/\//, "")}</a></p></div>
      <div><h4 id="fLegalH"></h4><p><span id="fCRl"></span>: <span id="fCR"></span></p><p><span id="fVATl"></span>: <span id="fVAT"></span></p><p class="small" id="fVatFoot"></p></div></div>
      <p class="copy">© <span id="yr"></span> <span id="fBrand"></span> — <span id="fDraft"></span></p></footer>
      <div class="float"><a id="fabWa" class="fab wa" href="#" aria-label="WhatsApp" target="_blank" rel="noopener">💬</a><a id="fabCall" class="fab call" href="${tel(B.phoneMain)}" aria-label="Call">📞</a></div>`);
    $("#langSel").addEventListener("change", e => setLang(e.target.value));
  }
  function renderShell() {
    $("#langSel").value = lang; $("#brandName").textContent = tt("brand");
    $("#nav").innerHTML = NAV.map(([h, k, id]) => `<a href="${h}" ${id === PAGE ? 'aria-current="page"' : ""}>${tt(k)}</a>`).join("") + `<a href="#contact">${tt("nav_contact")}</a>`;
    $("#footTag").textContent = tt("foot_tag"); $("#fContactH").textContent = tt("contact_h"); $("#fLegalH").textContent = tt("legal_h");
    $("#fPhone").href = tel(B.phoneMain); $("#fPhone").textContent = B.phoneMainDisplay; $("#fPhone").className = "ltr";
    $("#fCRl").textContent = tt("cr"); $("#fVATl").textContent = tt("vat");
    $("#fCR").innerHTML = B.cr || ph(tt("tbd")); $("#fVAT").innerHTML = B.vat || ph(tt("tbd"));
    $("#fVatFoot").textContent = tt("vat_foot"); $("#yr").textContent = new Date().getFullYear(); $("#fBrand").textContent = tt("brand"); $("#fDraft").textContent = tt("draft");
    const fw = $("#fabWa"); fw.classList.toggle("dim", !B.whatsapp);
    if (B.whatsapp) { fw.href = waLink(""); fw.onclick = null; } else { fw.href = "#"; fw.onclick = e => { e.preventDefault(); const f = $("#evForm"); if (f) f.scrollIntoView(); else location.href = "events.html#book"; }; }
    document.title = tt(PAGE === "home" ? "h_h1" : { restaurants: "cat_rest", events: "cat_ev", butcher: "cat_bu" }[PAGE]) + " | " + tt("brand") + " — " + (isAr() ? "الجبيل الصناعية" : "Jubail Industrial City");
    document.querySelectorAll("[data-t]").forEach(e => e.textContent = tt(e.dataset.t));
  }

  /* ---------- components ---------- */
  const typeBadge = b => b.type === "butcher" ? `<span class="badge">${tt("t_butcher")}</span>` : `<span class="badge g">${tt("t_restaurant")}</span>`;
  function branchCard(b) {
    const wa = waLink(`السلام عليكم، أرغب بالاستفسار — ${b.name.ar}`);
    return `<article class="card" id="b-${b.id}">${typeBadge(b)}<h3>${esc(nm(b.name))}</h3>${!isAr() ? `<div class="small note">${esc(b.name.ar)}</div>` : ""}
      <div>📍 ${esc(nm(b.address))}</div>${b.plusCode ? `<div class="small note">Plus code: <span class="ltr">${b.plusCode}</span></div>` : ""}
      <div>🕒 ${hoursTxt(b.hoursSpec)}</div><div>📞 ${phoneLink(b.phone, b.phoneDisplay)}</div>
      ${b.rating ? `<div class="small note ltr">★ ${b.rating.value} (${pn(b.rating.count)})</div>` : ""}
      <div class="row"><a class="btn btn-g" href="${tel(b.phone)}">${tt("call")}</a>
      <a class="btn btn-line" ${B.whatsapp ? `href="${wa}" target="_blank" rel="noopener"` : `aria-disabled="true" href="#" title="${tt("tbd")}"`}>${tt("wa")}${B.whatsapp ? "" : ` · ${tt("tbd")}`}</a>
      <a class="btn btn-line" href="${b.maps}" target="_blank" rel="noopener">${tt("map")}</a>${b.bookUrl ? `<a class="btn btn-gold" href="${b.bookUrl}" target="_blank" rel="noopener">${tt("book_table")}</a>` : ""}</div></article>`;
  }
  const branchesOf = g => D.branches.filter(b => b.group === g);
  function offerCard(o) {
    const k = o.tKey; const isEv = o.group === "events";
    const cta = isEv ? `<a class="btn btn-g" href="events.html#book">${tt("ask_quote")}</a>` : `<a class="btn btn-g" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a>`;
    return `<article class="offer ${o.featured ? "featured" : ""}"><img src="${o.photo}" alt="${esc(tt(k + "_t"))}" loading="lazy" width="1000" height="625"><div class="offer-in">
      <span class="badge ${isEv ? "e" : "g"}">${tt(isEv ? "t_events" : "t_restaurant")}</span><h3>${tt(k + "_t")}</h3><p class="note" style="margin:0">${tt(k + "_d")}</p>
      <div class="p">${pn(o.price)} <small>${tt("sar")}</small></div>${cta}</div></article>`;
  }
  function deliveryBtns() {
    return D.delivery.map(d => {
      const name = nm(d.name);
      return d.url ? `<a href="${d.url}" target="_blank" rel="noopener">${esc(name)}<small>${(d.branches || []).map(id => esc(nm(D.branches.find(b => b.id === id).name))).join(" · ")}</small></a>`
        : `<a class="off" aria-disabled="true">${esc(name)}<small>${tt("tbd")}</small></a>`;
    }).join("");
  }
  let tab = D.menu.categories[0].id;
  function menuHTML() {
    const cs = D.menu.categories, c = cs.find(x => x.id === tab) || cs[0];
    const tabs = cs.map(x => `<button class="tab" role="tab" aria-selected="${x.id === c.id}" data-id="${x.id}">${tt("c_" + x.id)}</button>`).join("");
    const items = c.items.map(i => `<div class="item">${i.img ? `<img src="${i.img}" alt="" loading="lazy" width="64" height="64">` : ""}<div class="nm"><b>${esc(nm(i))}</b><span>${esc(nm2(i))}</span>${i.desc ? `<span>${esc(isAr() ? i.desc.ar : i.desc.en)}</span>` : ""}</div>${price(i.price)}</div>`).join("");
    return { tabs, items: items + (c.id === "shawarma" ? `<p class="note" style="grid-column:1/-1">${tt("shawarma_note")}</p>` : "") };
  }
  function galleryHTML(groups) {
    return groups.map(g => {
      const imgs = G[g] || []; const b = D.branches.find(x => x.id === g);
      const label = b ? nm(b.name) : (g === "events" ? tt("cat_ev") : g === "food" ? tt("cat_rest") : g === "offers" ? tt("offers_h") : tt("cat_bu"));
      const body = imgs.length ? imgs.map((p, i) => `<img src="${p.src}" alt="${esc(p.alt ? (p.alt[lang] || p.alt.en || p.alt.ar) : label)}" loading="lazy" width="800" height="600">`).join("")
        : Array.from({ length: 4 }, (_, i) => `<div class="ph">${tt("photo")} ${i + 1}<br>${tt("tbd")}</div>`).join("");
      return `<div class="gal-group"><h4>${esc(label)}</h4><div class="gallery">${body}</div></div>`;
    }).join("");
  }
  const sec = (id, cls, inner) => `<section id="${id}" class="sec ${cls || ""}">${inner}</section>`;

  /* ---------- pages ---------- */
  function pageHome() {
    const covers = { restaurants: ["cat_rest", "cat_rest_d"], events: ["cat_ev", "cat_ev_d"], butcher: ["cat_bu", "cat_bu_d"] };
    $("#app").innerHTML = `
    <section class="hero hero-img"><picture><source media="(min-width:800px)" srcset="assets/hero/hero-desktop.webp"><img class="hero-bg" src="assets/hero/hero-mobile.webp" alt="" width="900" height="1125" fetchpriority="high"></picture>
      <div class="hero-in"><img class="hero-logo" src="${IMG_LOGO}" width="200" height="150" alt="Grillo">
      <p class="kicker">${tt("h_kicker")}</p><h1>${tt("h_h1")}</h1><p class="lead">${tt("h_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a><a class="btn btn-o" href="events.html#book">${tt("form_h")}</a></div></div></section>
    <div class="cats" style="margin-top:-24px">${D.categories.map(c => `<a class="cat ${c.id}" href="${c.page}">${c.cover ? `<img src="${c.cover}" alt="" loading="lazy" width="800" height="533">` : `<img class="big-ico" src="assets/img/emblem-96.webp" alt="">`}
      <div class="cat-in"><h3>${tt(covers[c.id][0])}</h3><p>${tt(covers[c.id][1])}</p><span class="btn btn-gold">${tt("view")}</span></div></a>`).join("")}</div>
    ${sec("offers", "", `<h2>${tt("offers_h")}</h2><div class="offers">${D.offers.map(offerCard).join("")}</div>`)}
    ${sec("branches", "alt", `<h2>${tt("branches_h")}</h2><div class="cards">${D.branches.map(branchCard).join("")}</div>`)}
    ${sec("delivery", "", `<h2>${tt("dl_h")}</h2><div class="dl"><a href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}<small>order.grillogo.com</small></a>${deliveryBtns()}</div>`)}
    ${sec("gallery", "alt", `<h2>${tt("gal_h")}</h2>${galleryHTML(["food", "events", "offers"])}<p class="note small">${tt("gal_note")}</p>`)}`;
  }
  function pageRestaurants() {
    const m = menuHTML();
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><h1>${tt("cat_rest")}</h1><p class="lead">${tt("cat_rest_d")}</p><div class="cta"><a class="btn btn-gold" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a><a class="btn btn-o" href="#menu">${tt("menu_h")}</a></div></div></section>
    ${sec("branches", "", `<h2>${tt("branches_h")}</h2><div class="cards">${branchesOf("restaurants").map(branchCard).join("")}</div>`)}
    ${sec("offers", "alt", `<h2>${tt("offers_h")}</h2><div class="offers">${D.offers.filter(o => o.group === "restaurants").map(offerCard).join("")}</div>`)}
    ${sec("menu", "", `<h2>${tt("menu_h")}</h2><p class="note">${tt("vat_note")}</p><p class="note small">${tt("menu_src")} <a href="${B.menuUrl}" target="_blank" rel="noopener">${tt("full_menu")}</a></p><div id="menuTabs" class="tabs" role="tablist">${m.tabs}</div><div id="menuList" class="menu-list">${m.items}</div>`)}
    ${sec("delivery", "alt", `<h2>${tt("dl_h")}</h2><div class="dl"><a href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}<small>order.grillogo.com</small></a>${deliveryBtns()}</div>`)}
    ${sec("gallery", "", `<h2>${tt("gal_h")}</h2>${galleryHTML(["fanateer", "firdous", "food"])}<p class="note small">${tt("gal_note")}</p>`)}`;
  }
  function pageEvents() {
    const E = D.events, prev = $("#evForm") ? { t: $("#fType").value, d: $("#fDate").value, g: $("#fGuests").value, b: $("#fBranch").value, n: $("#fName").value } : null;
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><h1>${tt("ev_h")}</h1><p class="lead">${tt("ev_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="#book">${tt("form_h")}</a><a class="btn btn-o" href="${tel(E.phone)}">${tt("call")}</a></div>
      <div class="hero-photo"><img src="assets/photos/events/sign.webp" alt="Grillo Events" width="1000" height="450"></div></div></section>
    ${sec("services", "", `<ul class="chips">${tt("ev_services").map(s => `<li>${esc(s)}</li>`).join("")}</ul><h2>${tt("ev_tag")}</h2><p class="note">${tt("ev_tag_d")}</p>
      <div class="offers">${D.offers.filter(o => o.group === "events").map(offerCard).join("")}</div>`)}
    ${sec("book", "alt", `<div class="ev-grid"><form id="evForm" class="form" novalidate><h3>${tt("form_h")}</h3>
      <label>${tt("f_type")}<select id="fType">${tt("ev_types").map((s, i) => `<option value="${i}">${esc(s)}</option>`).join("")}</select></label>
      <label>${tt("f_date")}<input id="fDate" type="date" required></label>
      <label>${tt("f_guests")}<input id="fGuests" type="number" min="1" inputmode="numeric" placeholder="50" required></label>
      <label>${tt("f_branch")}<select id="fBranch">${D.branches.map(b => `<option value="${b.id}">${esc(nm(b.name))}</option>`).join("")}<option value="events">${tt("cat_ev")}</option></select></label>
      <label>${tt("f_name")}<input id="fName" type="text" autocomplete="name"></label>
      <button class="btn btn-g" type="submit">${tt("f_send")}</button><p id="waNotice" class="note small">${B.whatsapp ? tt("wa_ok") : tt("wa_missing")}</p><pre id="waPreview" class="preview" hidden></pre></form>
      <div><div class="infobox"><b>${tt("ev_loc")}</b><br>📍 Plus code <span class="ltr">${E.plusCode}</span> · <a href="${E.maps}" target="_blank" rel="noopener">${tt("map")}</a><br>🕒 ${hoursTxt(E.hoursSpec)}<br>📞 ${phoneLink(E.phone, E.phoneDisplay)}<br><span class="small note">${tt("unverified")}</span></div>
      <p><a class="btn btn-line" href="butcher.html">${tt("cat_bu")}</a></p></div></div>`)}
    ${sec("gallery", "", `<h2>${tt("gal_h")}</h2>${galleryHTML(["events", "offers"])}<p class="note small">${tt("gal_note")}</p>`)}`;
    const f = $("#evForm"); $("#fDate").min = new Date().toISOString().slice(0, 10);
    if (prev) { $("#fType").value = prev.t; $("#fDate").value = prev.d; $("#fGuests").value = prev.g; $("#fBranch").value = prev.b; $("#fName").value = prev.n; }
    f.addEventListener("submit", e => {
      e.preventDefault();
      const date = $("#fDate").value, g = $("#fGuests").value;
      if (!date || !g) { $("#waNotice").textContent = tt("fill"); return; }
      const br = $("#fBranch").value === "events" ? ar("cat_ev") : D.branches.find(b => b.id === $("#fBranch").value).name.ar, name = $("#fName").value.trim();
      const msg = `السلام عليكم، أرغب بطلب عرض سعر من جريللو للمناسبات:\n• نوع المناسبة: ${ar("ev_types")[+$("#fType").value]}\n• التاريخ: ${date}\n• عدد الضيوف: ${g}\n• الفرع/المنطقة: ${br}${name ? `\n• الاسم: ${name}` : ""}\n(اللغة المفضلة للعميل: ${byCode(lang).name})`;
      const pv = $("#waPreview"); pv.hidden = false; pv.textContent = msg;
      window.open(waLink(msg), "_blank", "noopener");
    });
  }
  function pageButcher() {
    const b = D.branches.find(x => x.id === "malhama");
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><img class="hero-logo" src="${IMG_LOGO}" width="160" height="120" alt="Grillo" style="width:min(160px,45vw)"><h1>${tt("bu_h")}</h1><p class="lead">${tt("bu_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="${tel(b.phone)}">${tt("call")}</a><a class="btn btn-o" href="${b.maps}" target="_blank" rel="noopener">${tt("map")}</a></div></div></section>
    ${sec("branches", "", `<h2>${tt("branches_h")}</h2><div class="cards">${branchCard(b)}<div class="card"><ul class="ticks">${tt("bu_services").map(s => `<li>${esc(s)}</li>`).join("")}</ul><p class="note">${tt("bu_event")}</p><div class="row"><a class="btn btn-g" href="events.html">${tt("bu_event_btn")}</a></div></div></div>`)}
    ${sec("gallery", "alt", `<h2>${tt("gal_h")}</h2>${galleryHTML(["butcher"])}<p class="note small">${tt("gal_note")}</p>`)}`;
  }

  /* ---------- structured data ---------- */
  function jsonld() {
    document.querySelectorAll("script[data-ld]").forEach(s => s.remove());
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const spec = h => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: h.open, closes: h.close });
    const url = p => B.domain ? B.domain + "/" + p : p;
    const out = [];
    const want = PAGE === "home" ? ["restaurants", "butcher", "events"] : [PAGE];
    D.branches.filter(b => want.includes(b.group)).forEach(b => {
      const o = { "@context": "https://schema.org", "@type": b.type === "butcher" ? "ButcherShop" : "Restaurant", name: b.name.en, alternateName: b.name.ar, telephone: b.phone, hasMap: b.maps, priceRange: "SAR",
        address: { "@type": "PostalAddress", streetAddress: b.address.en, addressLocality: "Jubail Industrial City", addressRegion: "Eastern Province", addressCountry: "SA" },
        openingHoursSpecification: [spec(b.hoursSpec)], areaServed: "Jubail Industrial City", image: url("assets/img/logo-600.webp"), sameAs: [B.instagram, B.tiktok, B.website], parentOrganization: { "@type": "Organization", name: "Grillo Group" } };
      if (b.type !== "butcher") { o.servesCuisine = b.cuisine; o.menu = B.orderOnline; o.acceptsReservations = false; }
      if (b.lat) o.geo = { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng };
      if (b.rating) o.aggregateRating = { "@type": "AggregateRating", ratingValue: b.rating.value, reviewCount: b.rating.count };
      out.push(o);
    });
    if (want.includes("events")) { const E = D.events;
      out.push({ "@context": "https://schema.org", "@type": ["Caterer", "LocalBusiness"], name: "Grillo Events", alternateName: E.name.ar, description: "Party organization, buffets, slaughter (dhabaih) cooking and hospitality in Jubail Industrial City.", telephone: E.phone, hasMap: E.maps,
        geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, address: { "@type": "PostalAddress", addressLocality: "Jubail Industrial City", addressCountry: "SA" }, openingHoursSpecification: [spec(E.hoursSpec)], areaServed: "Jubail Industrial City", sameAs: [B.instagram, B.tiktok],
        makesOffer: E.offers.map(f => ({ "@type": "Offer", name: ar(f.tKey + "_t"), price: f.price, priceCurrency: "SAR" })) }); }
    if (PAGE === "home") out.push({ "@context": "https://schema.org", "@type": "Organization", name: "Grillo Group", alternateName: "مجموعة جريللو", foundingDate: "1995", telephone: B.phoneMain, url: B.domain || undefined, logo: url("assets/img/logo-600.webp"), sameAs: [B.instagram, B.tiktok, B.website] });
    const s = document.createElement("script"); s.type = "application/ld+json"; s.dataset.ld = 1; s.textContent = JSON.stringify(out); document.head.appendChild(s);
  }
  function metaTags() {
    const L = byCode(lang);
    const set = (sel, v) => { const e = $(sel); if (e) e.setAttribute("content", v); };
    const desc = tt(PAGE === "home" ? "h_lead" : { restaurants: "cat_rest_d", events: "ev_lead", butcher: "bu_lead" }[PAGE]);
    set('meta[name=description]', desc + " " + (isAr() ? "الجبيل الصناعية" : "Jubail Industrial City")); set('meta[property="og:title"]', document.title); set('meta[property="og:description"]', desc); set('meta[property="og:locale"]', L.locale);
    set('meta[name=keywords]', D.seoKeywords[isAr() ? "ar" : "en"]);
  }

  /* ---------- render / events ---------- */
  function render() {
    renderShell();
    ({ home: pageHome, restaurants: pageRestaurants, events: pageEvents, butcher: pageButcher })[PAGE]();
    metaTags(); jsonld();
    if (location.hash && !render.once) { render.once = 1; const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
  }
  document.addEventListener("click", e => {
    const t = e.target.closest(".tab");
    if (t) { tab = t.dataset.id; const m = menuHTML(); $("#menuTabs").innerHTML = m.tabs; $("#menuList").innerHTML = m.items; }
  });
  shell(); applyLang(); render();
})();
