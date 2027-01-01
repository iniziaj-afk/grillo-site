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
  const waLink = (text, num) => { const n = num || B.whatsapp; return n ? `https://wa.me/${n}${text ? "?text=" + encodeURIComponent(text) : ""}` : (text ? `https://wa.me/?text=${encodeURIComponent(text)}` : ""); };
  const price = v => v == null ? `<span class="tbd">${tt("tbd")}</span>` : `<span class="price">${pn(v)} <small>${tt("sar")}</small></span>`;
  const hoursTxt = h => `${tt("daily")} <span class="ltr">${h.open} – ${h.close}</span>`;
  const phoneLink = (p, d) => `<a href="${tel(p)}" class="ltr">${d}</a>`;
  const isNull = v => !v;
  const ph = t => `<span class="ph-inline">${t}</span>`;
  const loadedFonts = {};
  const IMG_LOGO = "assets/img/logo-600.webp";
  const assetUrl = p => B.domain ? B.domain + "/" + p : p;

  const WA_ICON = `<svg class="wa-ico" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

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
  const NAV = [["index.html", "nav_home", "home"], ["restaurants.html", "nav_rest", "restaurants"], ["menu.html", "nav_menu", "menu"], ["events.html", "nav_events", "events"], ["butcher.html", "nav_butcher", "butcher"]];
  function shell() {
    document.body.insertAdjacentHTML("afterbegin", `<header class="top"><div class="top-row"><a class="brand" href="index.html"><img src="assets/img/emblem-96.webp" width="40" height="40" alt=""><span id="brandName"></span></a>
      <select id="langSel" class="langsel" aria-label="Language">${langs.map(l => `<option value="${l.code}">${l.name}</option>`).join("")}</select></div>
      <nav class="nav" id="nav"></nav></header>`);
    document.body.insertAdjacentHTML("beforeend", `<footer id="contact"><div class="foot-in">
      <div><img class="flogo" src="assets/img/logo-300.webp" alt="Grillo" width="110" height="88"><p id="footTag"></p><p id="fIso" class="iso-foot"></p></div>
      <div><h4 id="fContactH"></h4><p><a id="fPhone"></a></p>${B.email ? `<p><a class="ltr" href="mailto:${esc(B.email)}">${esc(B.email)}</a></p>` : ""}<p><a href="${B.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${B.tiktok}" target="_blank" rel="noopener">TikTok</a></p><p><a href="${B.website}" target="_blank" rel="noopener">${B.website.replace(/^https?:\/\//, "")}</a></p></div>
      <div><h4 id="fLegalH"></h4><p><span id="fCRl"></span>: <span id="fCR"></span></p><p><span id="fVATl"></span>: <span id="fVAT"></span></p><p class="small" id="fVatFoot"></p></div></div>
      <div class="foot-complaints" id="fComplaints" role="group" aria-labelledby="fComplaintsH"><h4 id="fComplaintsH"></h4><div class="foot-complaints-links"><a id="fComplaintsCall" href="${esc(tel(B.complaintsPhone))}"><svg class="wa-ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span id="fComplaintsCallL"></span><span class="ltr" dir="ltr">${esc(B.complaintsPhoneDisplay)}</span></a><a id="fComplaintsWa" href="${esc((B.complaintsWhatsapp ? "https://wa.me/" + B.complaintsWhatsapp : "https://wa.me/"))}" target="_blank" rel="noopener">${WA_ICON}<span id="fComplaintsWaL"></span><span class="ltr" dir="ltr">${esc(B.complaintsWhatsappDisplay)}</span></a></div></div>
      <p class="copy">© <span id="yr"></span> <span id="fBrand"></span> — <span id="fDraft"></span></p></footer>
      <div class="float"><a id="fabWa" class="fab wa" href="#" aria-label="WhatsApp" target="_blank" rel="noopener">${WA_ICON}</a><a id="fabCall" class="fab call" href="${tel(B.phoneMain)}" aria-label="Call">📞</a></div>
      <div id="isoLightbox" class="iso-lb" hidden role="dialog" aria-modal="true">
        <button type="button" class="iso-lb-close" id="isoLbClose" data-iso-close aria-label="Close">×</button>
        <img id="isoLbImg" src="" alt="" width="1200" height="1691">
      </div>`);
    $("#langSel").addEventListener("change", e => setLang(e.target.value));
  }
  function renderShell() {
    $("#langSel").value = lang; $("#brandName").textContent = tt("brand");
    $("#nav").innerHTML = NAV.map(([h, k, id]) => `<a href="${h}" ${id === PAGE ? 'aria-current="page"' : ""}>${tt(k)}</a>`).join("") + `<a href="#contact">${tt("nav_contact")}</a>`;
    $("#footTag").textContent = tt("foot_tag"); $("#fContactH").textContent = tt("contact_h"); $("#fLegalH").textContent = tt("legal_h");
    const fIso = $("#fIso");
    if (fIso) fIso.innerHTML = isoChip(PAGE === "home" ? "#quality" : "index.html#quality");
    const lbImg = $("#isoLbImg"), lbClose = $("#isoLbClose"), C = D.certification;
    if (lbImg && C && C.photo) { lbImg.src = C.photo; lbImg.alt = tt("iso_photo_alt"); }
    if (lbClose) lbClose.setAttribute("aria-label", tt("iso_close"));
    $("#fPhone").href = tel(B.phoneMain); $("#fPhone").textContent = B.phoneMainDisplay; $("#fPhone").className = "ltr";
    $("#fComplaintsH").textContent = tt("complaints_h");
    $("#fComplaintsCallL").textContent = tt("complaints_call");
    $("#fComplaintsWaL").textContent = tt("complaints_wa");
    $("#fCRl").textContent = tt("cr"); $("#fVATl").textContent = tt("vat");
    $("#fCR").innerHTML = B.cr || ph(tt("tbd")); $("#fVAT").innerHTML = B.vat || ph(tt("tbd"));
    $("#fVatFoot").textContent = tt("vat_foot"); $("#yr").textContent = new Date().getFullYear(); $("#fBrand").textContent = tt("brand"); $("#fDraft").textContent = tt("draft");
    const fw = $("#fabWa"); fw.classList.toggle("dim", !B.whatsapp); fw.setAttribute("aria-label", tt("wa"));
    if (B.whatsapp) { fw.href = waLink(""); fw.onclick = null; } else { fw.href = "#"; fw.onclick = e => { e.preventDefault(); const f = $("#evForm"); if (f) f.scrollIntoView(); else location.href = "events.html#book"; }; }
    const titleKey = PAGE === "home" ? "h_h1" : { restaurants: "cat_rest", events: "cat_ev", butcher: "cat_bu", menu: "menu_h" }[PAGE];
    let titleBit = tt(titleKey);
    if (PAGE === "menu") {
      const bid = (window._menuBranch && window._menuBranch !== "both") ? window._menuBranch : "";
      const br = bid && D.branches.find(x => x.id === bid);
      if (br) titleBit = titleBit + " — " + nm(br.name);
    }
    document.title = titleBit + " | " + tt("brand") + " — " + (isAr() ? "الجبيل الصناعية" : "Jubail Industrial City");
    document.querySelectorAll("[data-t]").forEach(e => e.textContent = tt(e.dataset.t));
  }

  /* ---------- components ---------- */
  const typeBadge = b => b.type === "butcher" ? `<span class="badge">${tt("t_butcher")}</span>` : `<span class="badge g">${tt("t_restaurant")}</span>`;
  function branchCard(b) {
    const wa = waLink(`السلام عليكم، أرغب بالاستفسار — ${b.name.ar}`);
    const certChip = (D.certification && D.certification.branch === b.id) ? isoChip(PAGE === "home" ? "#quality" : "index.html#quality") : "";
    return `<article class="card" id="b-${b.id}">${typeBadge(b)}<h3>${esc(nm(b.name))}</h3>${!isAr() ? `<div class="small note">${esc(b.name.ar)}</div>` : ""}
      ${certChip}
      <div>📍 ${esc(nm(b.address))}</div>${b.plusCode ? `<div class="small note">Plus code: <span class="ltr">${b.plusCode}</span></div>` : ""}
      <div>🕒 ${hoursTxt(b.hoursSpec)}</div><div>📞 ${phoneLink(b.phone, b.phoneDisplay)}</div>
      ${b.rating ? `<div class="small note ltr">★ ${b.rating.value} (${pn(b.rating.count)})</div>` : ""}
      <div class="row"><a class="btn btn-g" href="${tel(b.phone)}">${tt("call")}</a>
      <a class="btn btn-line" ${B.whatsapp ? `href="${wa}" target="_blank" rel="noopener"` : `aria-disabled="true" href="#" title="${tt("tbd")}"`}>${tt("wa")}${B.whatsapp ? "" : ` · ${tt("tbd")}`}</a>
      <a class="btn btn-line" href="${b.maps}" target="_blank" rel="noopener">${tt("map")}</a>${b.group === "restaurants" ? `<a class="btn btn-g" href="menu.html?branch=${b.id}">${tt("view_menu")}</a>` : ""}${b.bookUrl ? `<a class="btn btn-gold" href="${b.bookUrl}" target="_blank" rel="noopener">${tt("book_table")}</a>` : ""}</div></article>`;
  }
  const branchesOf = g => D.branches.filter(b => b.group === g);
  function offerCard(o) {
    const k = o.tKey; const isEv = o.group === "events";
    const cta = isEv ? `<a class="btn btn-g" href="events.html#book">${tt("ask_quote")}</a>` : `<a class="btn btn-g" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a>`;
    const hasPrice = typeof o.price === "number" && isFinite(o.price);
    const priceHTML = hasPrice ? `<div class="p">${pn(o.price)} <small>${tt("sar")}</small></div>` : "";
    const imgDims = o.portrait ? `width="1080" height="1350"` : `width="1000" height="625"`;
    return `<article class="offer ${o.featured ? "featured" : ""}${o.portrait ? " poster" : ""}"><img src="${o.photo}" alt="${esc(tt(k + "_t"))}" loading="lazy" ${imgDims}><div class="offer-in">
      <span class="badge ${isEv ? "e" : "g"}">${tt(isEv ? "t_events" : "t_restaurant")}</span><h3>${tt(k + "_t")}</h3><p class="note" style="margin:0">${tt(k + "_d")}</p>
      ${priceHTML}${cta}</div></article>`;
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
      const body = imgs.length ? imgs.map((p, i) => `<img src="${p.src}" alt="${esc(p.alt ? (p.alt[lang] || p.alt.en || p.alt.ar) : label)}" loading="lazy"${p.poster ? ` class="poster"` : ""} width="${p.w || 800}" height="${p.h || 600}">`).join("")
        : Array.from({ length: 4 }, (_, i) => `<div class="ph">${tt("photo")} ${i + 1}<br>${tt("tbd")}</div>`).join("");
      return `<div class="gal-group"><h4>${esc(label)}</h4><div class="gallery">${body}</div></div>`;
    }).join("");
  }
  const sec = (id, cls, inner) => `<section id="${id}" class="sec ${cls || ""}">${inner}</section>`;
  function isoChip(href) {
    const C = D.certification;
    if (!C) return "";
    const a = href ? ` href="${esc(href)}"` : "";
    return `<a class="iso-chip"${a} title="${esc(tt("iso_lead"))}"><span class="iso-dot">ISO</span><span>${esc(tt("iso_badge"))}</span></a>`;
  }
  function isoSection() {
    const C = D.certification;
    if (!C) return "";
    const photo = C.thumb ? `<figure class="iso-photo-wrap">
        <button type="button" class="iso-photo" data-iso-open aria-haspopup="dialog" aria-controls="isoLightbox">
          <img src="${esc(C.thumb)}" alt="${esc(tt("iso_photo_alt"))}" width="${C.thumbW || 300}" height="${C.thumbH || 423}" loading="lazy">
        </button>
        <figcaption class="iso-photo-cap">${esc(tt("iso_view"))}</figcaption>
      </figure>` : `<div class="iso-seal" aria-hidden="true"><b>ISO</b><small>22000:2018</small></div>`;
    return sec("quality", "iso-sec", `<div class="iso-panel">
      ${photo}
      <div class="iso-copy">
        <h2>${esc(tt("iso_h"))}</h2>
        <p class="iso-lead">${esc(tt("iso_lead"))}</p>
        <ul class="iso-facts">
          <li><span class="lbl">${esc(tt("iso_no_l"))}</span> <b class="ltr">${esc(C.number)}</b></li>
          <li>${esc(tt("iso_issuer"))} <span class="ltr">${esc(C.issuer)}</span></li>
          <li>${esc(tt("iso_valid"))}</li>
          <li>${esc(tt("iso_cat"))}</li>
        </ul>
        <p class="note">${esc(tt("iso_scope"))}</p>
      </div>
    </div>`);
  }

  /* ---------- pages ---------- */
  function boatsSection() {
    const H = D.boats;
    if (!H) return "";
    const photos = H.photos || [];
    const hero = photos[0];
    const rest = photos.slice(1);
    const bookWa = B.whatsappBooking;
    const wa = waLink(tt("boats_wa_msg"), bookWa);
    const heroImg = hero
      ? `<figure class="boats-hero"><img src="${esc(hero.src)}" alt="${esc(tt(hero.altKey))}" width="${hero.w}" height="${hero.h}" loading="lazy"></figure>`
      : `<div class="boats-ph" role="img" aria-label="${esc(tt("boats_h"))}"></div>`;
    const thumbs = rest.length
      ? `<div class="boats-thumbs">${rest.map(p => `<img src="${esc(p.src)}" alt="${esc(tt(p.altKey))}" width="${p.w}" height="${p.h}" loading="lazy">`).join("")}</div>`
      : "";
    const sub = nm2(H.name) ? `<span class="small note ltr">${esc(nm2(H.name))}</span>` : "";
    return sec("boats", "boats-sec", `<div class="boats-panel">
      <div class="boats-copy">
        <p class="kicker boats-kicker">${esc(tt("boats_kicker"))}</p>
        <h2>${esc(tt("boats_h"))}</h2>
        <p class="boats-name">${esc(nm(H.name))}${sub}</p>
        <p class="lead boats-lead">${esc(tt("boats_lead"))}</p>
        <p class="boats-addr">📍 ${esc(nm(H.address))}${H.plusCode ? ` · <span class="ltr">${esc(H.plusCode)}</span>` : ""}</p>
        <div class="row boats-cta">
          <a class="btn btn-g" href="${esc(H.maps)}" target="_blank" rel="noopener">${esc(tt("map"))}</a>
          <a class="btn btn-wa"${bookWa ? ` href="${wa}" target="_blank" rel="noopener"` : ` aria-disabled="true" href="#"`}>${WA_ICON}<span>${esc(tt("boats_book"))}</span></a>
        </div>
      </div>
      <div class="boats-media">${heroImg}${thumbs}</div>
    </div>`);
  }

  function pageHome() {
    const covers = { restaurants: ["cat_rest", "cat_rest_d"], events: ["cat_ev", "cat_ev_d"], butcher: ["cat_bu", "cat_bu_d"] };
    $("#app").innerHTML = `
    <section class="hero hero-img"><picture><source media="(min-width:800px)" srcset="assets/hero/hero-desktop.webp"><img class="hero-bg" src="assets/hero/hero-mobile.webp" alt="" width="900" height="1125" fetchpriority="high"></picture>
      <div class="hero-in"><img class="hero-logo" src="${IMG_LOGO}" width="200" height="150" alt="Grillo">
      <p class="kicker">${tt("h_kicker")}</p><h1>${tt("h_h1")}</h1><p class="lead">${tt("h_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a><a class="btn btn-o" href="events.html#book">${tt("form_h")}</a></div></div></section>
    <div class="cats" style="margin-top:-24px">${D.categories.map(c => `<a class="cat ${c.id}" href="${c.page}">${c.cover ? `<img src="${c.cover}" alt="" loading="lazy" width="800" height="533">` : `<img class="big-ico" src="assets/img/emblem-96.webp" alt="">`}
      <div class="cat-in"><h3>${tt(covers[c.id][0])}</h3><p>${tt(covers[c.id][1])}</p><span class="btn btn-gold">${tt("view")}</span></div></a>`).join("")}</div>
    ${boatsSection()}
    ${sec("offers", "", `<h2>${tt("offers_h")}</h2><div class="offers">${D.offers.map(offerCard).join("")}</div>`)}
    ${sec("branches", "alt", `<h2>${tt("branches_h")}</h2><div class="cards">${D.branches.map(branchCard).join("")}</div>`)}
    ${isoSection()}
    ${sec("delivery", "", `<h2>${tt("dl_h")}</h2><div class="dl"><a href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}<small>order.grillogo.com</small></a>${deliveryBtns()}</div>`)}
    ${sec("gallery", "alt", `<h2>${tt("gal_h")}</h2>${galleryHTML(["food", "events", "offers"])}<p class="note small">${tt("gal_note")}</p>`)}`;
  }
  function pageRestaurants() {
    const m = menuHTML();
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><h1>${tt("cat_rest")}</h1><p class="lead">${tt("cat_rest_d")}</p><div class="cta"><a class="btn btn-gold" href="menu.html">${tt("menu_full")}</a><a class="btn btn-o" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a></div></div></section>
    ${sec("branches", "", `<h2>${tt("branches_h")}</h2><div class="cards">${branchesOf("restaurants").map(branchCard).join("")}</div>`)}
    ${sec("offers", "alt", `<h2>${tt("offers_h")}</h2><div class="offers">${D.offers.filter(o => o.group === "restaurants").map(offerCard).join("")}</div>`)}
    ${sec("menu", "", `<h2>${tt("menu_h")}</h2><p class="note">${tt("vat_note")}</p><p class="note small">${tt("menu_src")} <a href="menu.html">${tt("menu_full")}</a> · <a href="${B.menuUrl}" target="_blank" rel="noopener">${tt("full_menu")}</a></p><div id="menuTabs" class="tabs" role="tablist">${m.tabs}</div><div id="menuList" class="menu-list">${m.items}</div>`)}
    ${sec("delivery", "alt", `<h2>${tt("dl_h")}</h2><div class="dl"><a href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}<small>order.grillogo.com</small></a>${deliveryBtns()}</div>`)}
    ${sec("gallery", "", `<h2>${tt("gal_h")}</h2>${galleryHTML(["fanateer", "firdous", "food"])}<p class="note small">${tt("gal_note")}</p>`)}`;
  }
  function pageEvents() {
    const E = D.events, prev = $("#evForm") ? { t: $("#fType").value, d: $("#fDate").value, g: $("#fGuests").value, b: $("#fBranch").value, n: $("#fName").value } : null;
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><h1>${tt("ev_h")}</h1><p class="lead">${tt("ev_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="#book">${tt("form_h")}</a><a class="btn btn-o" href="${tel(E.phone)}">${tt("call")}</a></div>
      <div class="hero-photo"><picture><source media="(min-width:800px)" srcset="assets/photos/events/hero.webp" width="2000" height="1180"><img src="assets/photos/events/hero-mobile.webp" alt="Grillo Events" width="1080" height="1350"></picture></div></div></section>
    ${sec("services", "", `<ul class="chips">${tt("ev_services").map(s => `<li>${esc(s)}</li>`).join("")}</ul><h2>${tt("ev_tag")}</h2><p class="note">${tt("ev_tag_d")}</p>
      <div class="offers">${D.offers.filter(o => o.group === "events").map(offerCard).join("")}</div>`)}
    ${sec("book", "alt", `<div class="ev-grid"><form id="evForm" class="form" novalidate><h3>${tt("form_h")}</h3>
      <label>${tt("f_type")}<select id="fType">${tt("ev_types").map((s, i) => `<option value="${i}">${esc(s)}</option>`).join("")}</select></label>
      <label>${tt("f_date")}<input id="fDate" type="date" required></label>
      <label>${tt("f_guests")}<input id="fGuests" type="number" min="1" inputmode="numeric" placeholder="50" required></label>
      <label>${tt("f_branch")}<select id="fBranch">${D.branches.map(b => `<option value="${b.id}">${esc(nm(b.name))}</option>`).join("")}<option value="events">${tt("cat_ev")}</option></select></label>
      <label>${tt("f_name")}<input id="fName" type="text" autocomplete="name"></label>
      <button class="btn btn-g" type="submit">${tt("f_send")}</button><p id="waNotice" class="note small">${E.whatsapp ? tt("wa_ok") : tt("wa_missing")}</p><pre id="waPreview" class="preview" hidden></pre></form>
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
      const eventsWa = D.events.whatsapp;
      window.open(eventsWa ? waLink(msg, eventsWa) : "https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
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


  /* ---------- full menu page ---------- */
  const MENU = window.GRILLO_MENU;
  const menuBranchFromUrl = () => {
    const b = new URLSearchParams(location.search).get("branch");
    return (b === "fanateer" || b === "firdous" || b === "both") ? b : "both";
  };
  let menuBranch = menuBranchFromUrl();
  let menuQuery = "";
  window._menuBranch = menuBranch;

  function setMenuBranch(id) {
    menuBranch = id;
    window._menuBranch = id;
    const u = new URL(location.href);
    if (id && id !== "both") u.searchParams.set("branch", id); else u.searchParams.delete("branch");
    history.replaceState({}, "", u);
    render();
  }
  function syncMenuSticky() {
    const h = document.querySelector("header.top");
    if (h) document.documentElement.style.setProperty("--menu-sticky-top", h.offsetHeight + "px");
  }
  function shortBranch(b) {
    const shorts = { fanateer: { ar: "الفناتير", en: "Al-Fanateer" }, firdous: { ar: "الفردوس", en: "Al-Firdous" } };
    const s = shorts[b.id];
    return s ? (isAr() ? s.ar : s.en) : nm(b.name);
  }
  function keetaUrl(branchId) {
    const d = (D.delivery || []).find(x => x.id === "keeta" && x.url && (!x.branches || x.branches.includes(branchId)));
    return d ? d.url : "";
  }
  function branchActionRow(b) {
    const keeta = keetaUrl(b.id);
    const wa = waLink(`السلام عليكم، أرغب بالاستفسار — ${b.name.ar}`);
    return `<div class="row">
      <a class="btn btn-gold" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a>
      ${keeta ? `<a class="btn btn-g" href="${keeta}" target="_blank" rel="noopener">${esc(nm(D.delivery.find(x => x.id === "keeta").name))}</a>` : ""}
      <a class="btn btn-line" href="${tel(b.phone)}">${tt("call")}</a>
      <a class="btn btn-line" ${B.whatsapp ? `href="${wa}" target="_blank" rel="noopener"` : `aria-disabled="true" href="#"`}>${tt("wa")}</a>
      <a class="btn btn-line" href="${b.maps}" target="_blank" rel="noopener">${tt("map")}</a>
      ${b.bookUrl ? `<a class="btn btn-line" href="${b.bookUrl}" target="_blank" rel="noopener">${tt("book_table")}</a>` : ""}
    </div>`;
  }
  function itemBranches(it, parentB) {
    return it.b || parentB || ["fanateer", "firdous"];
  }
  function itemMatches(it, branch, q) {
    const parentB = itemBranches(it);
    const sizes = (it.s || []).filter(s => branch === "both" || itemBranches(s, parentB).includes(branch));
    if (it.s) {
      if (!sizes.length) return false;
    } else if (branch !== "both" && !parentB.includes(branch)) {
      return false;
    }
    if (q) {
      const hay = [it.ar, it.en, it.da, it.de].concat(sizes.flatMap(s => [s.ar, s.en])).join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }
  function visibleSizes(it, branch) {
    const parentB = itemBranches(it);
    return (it.s || []).filter(s => branch === "both" || itemBranches(s, parentB).includes(branch));
  }
  function onlyBadge(it, branch) {
    const b = itemBranches(it);
    if (b.length === 1 && (branch === "both" || branch === b[0])) {
      const br = D.branches.find(x => x.id === b[0]);
      return `<span class="badge">${tt("menu_only")}${branch === "both" && br ? " · " + esc(shortBranch(br)) : ""}</span>`;
    }
    return "";
  }
  function menuItemHTML(it, branch) {
    const sizes = visibleSizes(it, branch);
    const desc = isAr() ? (it.da || "") : (it.de || it.da || "");
    const nameMain = esc(isAr() ? it.ar : it.en);
    const nameSec = esc(isAr() ? it.en : it.ar);
    const img = it.img ? `<img src="${it.img}" alt="" loading="lazy" width="64" height="64">` : "";
    let right = "";
    let extra = "";
    if (sizes.length) {
      extra = `<div class="menu-sizes">${sizes.map(s => `<span>${esc(isAr() ? s.ar : s.en)} ${price(s.p)}</span>`).join("")}</div>`;
    } else {
      right = price(it.p);
    }
    return `<div class="item">${img}<div class="nm"><b>${nameMain}</b><span>${nameSec}</span>${desc ? `<span>${esc(desc)}</span>` : ""}${extra}${onlyBadge(it, branch)}</div>${right}</div>`;
  }
  function renderMenuList() {
    if (!MENU) return;
    const branch = menuBranch;
    const q = menuQuery.trim().toLowerCase();
    const cats = [];
    let count = 0;
    MENU.categories.forEach(c => {
      const items = c.items.filter(it => itemMatches(it, branch, q));
      if (!items.length) return;
      items.forEach(it => { count += it.s ? visibleSizes(it, branch).length : 1; });
      const cname = esc(isAr() ? c.ar : c.en);
      const c2 = esc(isAr() ? c.en : c.ar);
      cats.push(`<div class="cat-block" id="mc-${c.id}"><h3>${cname} <span class="small note">${c2} · ${items.length}</span></h3><div class="menu-list">${items.map(it => menuItemHTML(it, branch)).join("")}</div></div>`);
    });
    const box = $("#menuFull");
    if (!box) return;
    box.innerHTML = cats.length ? cats.join("") : `<p class="note">${tt("menu_no_results")}</p>`;
    const n = $("#menuCount");
    if (n) n.textContent = count + " " + tt("menu_items");
    const tabs = $("#menuTabsFull");
    if (tabs) {
      const shown = MENU.categories.filter(c => c.items.some(it => itemMatches(it, branch, q)));
      tabs.innerHTML = shown.map(c => `<a class="tab" href="#mc-${c.id}">${esc(isAr() ? c.ar : c.en)}</a>`).join("");
    }
  }
  function menuJsonLd() {
    const branch = menuBranch;
    const sections = [];
    (MENU && MENU.categories || []).forEach(c => {
      const items = c.items.filter(it => itemMatches(it, branch, ""));
      if (!items.length) return;
      sections.push({
        "@type": "MenuSection",
        name: c.en,
        alternateName: c.ar,
        hasMenuItem: items.map(it => {
          const sizes = visibleSizes(it, branch);
          const offers = sizes.length
            ? sizes.map(s => ({ "@type": "Offer", name: s.en, price: s.p, priceCurrency: "SAR" }))
            : [{ "@type": "Offer", price: it.p, priceCurrency: "SAR" }];
          const o = { "@type": "MenuItem", name: it.en, alternateName: it.ar, offers: offers.length === 1 ? offers[0] : offers };
          if (it.de || it.da) o.description = it.de || it.da;
          if (it.img) o.image = assetUrl(it.img);
          return o;
        })
      });
    });
    const rest = D.branches.filter(b => b.group === "restaurants" && (branch === "both" || b.id === branch)).map(b => ({
      "@type": "Restaurant", name: b.name.en, alternateName: b.name.ar, telephone: b.phone, hasMenu: { "@id": assetUrl("menu.html" + (branch === "both" ? "" : "?branch=" + b.id)) + "#menu" }
    }));
    return { "@context": "https://schema.org", "@type": "Menu", "@id": assetUrl("menu.html" + (branch === "both" ? "" : "?branch=" + branch)) + "#menu", name: "Grillo menu", alternateName: "منيو جريللو", inLanguage: ["ar", "en"], hasMenuSection: sections, isMenuOf: rest };
  }
  function pageMenu() {
    const rests = branchesOf("restaurants");
    const selected = menuBranch === "both" ? rests : rests.filter(b => b.id === menuBranch);
    const pills = [`<button type="button" class="tab" data-branch="both" aria-selected="${menuBranch === "both"}">${tt("menu_both")}</button>`]
      .concat(rests.map(b => `<button type="button" class="tab" data-branch="${b.id}" aria-selected="${menuBranch === b.id}">${esc(shortBranch(b))}</button>`)).join("");
    const actions = selected.map(b => `<article class="card" id="b-${b.id}"><h3>${esc(nm(b.name))}</h3>${!isAr() ? `<div class="small note">${esc(b.name.ar)}</div>` : ""}<div>📍 ${esc(nm(b.address))}</div><div>🕒 ${hoursTxt(b.hoursSpec)}</div>${branchActionRow(b)}</article>`).join("");
    $("#app").innerHTML = `
    <section class="hero sub"><div class="hero-in"><img class="hero-logo" src="${IMG_LOGO}" width="160" height="120" alt="Grillo" style="width:min(160px,45vw)">
      <h1>${tt("menu_h")}</h1><p class="lead">${tt("menu_lead")}</p>
      <div class="cta"><a class="btn btn-gold" href="${B.orderOnline}" target="_blank" rel="noopener">${tt("order_online")}</a><a class="btn btn-o" href="${tel(B.phoneMain)}">${tt("call")}</a></div></div></section>
    ${sec("branches", "", `<h2>${tt("branches_h")}</h2><p class="note">${tt("menu_diff")}</p>
      <div class="branch-switch" id="branchPills">${pills}</div>
      <div class="cards">${actions}</div>`)}
    ${sec("menu", "alt", `<h2>${tt("menu_h")}</h2><p class="note">${tt("menu_vat")}</p>
      <p class="note small"><a href="${B.menuUrl}" target="_blank" rel="noopener">order.grillogo.com</a> · <span id="menuCount"></span></p>
      <div class="menu-bar" id="menuBar">
        <label class="menu-search">${tt("menu_search")}<input id="menuQ" type="search" placeholder="${esc(tt("menu_search_ph"))}" value="${esc(menuQuery)}" autocomplete="off"></label>
        <div id="menuTabsFull" class="tabs" role="navigation"></div>
      </div>
      <div id="menuFull"></div>`)}`;
    renderMenuList();
    syncMenuSticky();
    const q = $("#menuQ");
    if (q) {
      q.addEventListener("input", () => { menuQuery = q.value; renderMenuList(); });
      if (menuQuery) { const len = q.value.length; q.focus(); q.setSelectionRange(len, len); }
    }
    const pillsEl = $("#branchPills");
    if (pillsEl) pillsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-branch]");
      if (btn) setMenuBranch(btn.dataset.branch);
    });
    if (!syncMenuSticky.bound) { syncMenuSticky.bound = 1; window.addEventListener("resize", syncMenuSticky); }
  }

  /* ---------- structured data ---------- */
  function jsonld() {
    document.querySelectorAll("script[data-ld]").forEach(s => s.remove());
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const spec = h => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: h.open, closes: h.close });
    const url = assetUrl;
    const out = [];
    const want = PAGE === "home" ? ["restaurants", "butcher", "events"] : PAGE === "menu" ? ["restaurants"] : [PAGE];
    D.branches.filter(b => want.includes(b.group)).forEach(b => {
      const o = { "@context": "https://schema.org", "@type": b.type === "butcher" ? "ButcherShop" : "Restaurant", name: b.name.en, alternateName: b.name.ar, telephone: b.phone, hasMap: b.maps, priceRange: "SAR",
        address: { "@type": "PostalAddress", streetAddress: b.address.en, addressLocality: "Jubail Industrial City", addressRegion: "Eastern Province", addressCountry: "SA" },
        openingHoursSpecification: [spec(b.hoursSpec)], areaServed: "Jubail Industrial City", image: url("assets/img/logo-600.webp"), sameAs: [B.instagram, B.tiktok, B.website], parentOrganization: { "@type": "Organization", name: "Grillo Group" } };
      if (b.type !== "butcher") { o.servesCuisine = b.cuisine; o.menu = url("menu.html?branch=" + b.id); o.hasMenu = url("menu.html?branch=" + b.id); o.acceptsReservations = !!b.bookUrl; }
      if (b.lat) o.geo = { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng };
      if (b.id === "fanateer") o.address.postalCode = "35811";
      if (b.rating) o.aggregateRating = { "@type": "AggregateRating", ratingValue: b.rating.value, reviewCount: b.rating.count };
      if (D.certification && D.certification.branch === b.id) {
        const C = D.certification;
        o.award = C.standard + " — " + C.issuer + " (" + C.number + ")";
        o.hasCredential = { "@type": "EducationalOccupationalCredential", name: C.standard, credentialCategory: "certification", recognizedBy: { "@type": "Organization", name: C.issuer }, identifier: C.number, validFrom: C.validFrom, expires: C.validUntil };
      }
      out.push(o);
    });
    if (want.includes("events")) { const E = D.events;
      out.push({ "@context": "https://schema.org", "@type": ["Caterer", "LocalBusiness"], name: "Grillo Events", alternateName: E.name.ar, description: "Party organization, buffets, slaughter (dhabaih) cooking and hospitality in Jubail Industrial City.", telephone: E.phone, hasMap: E.maps,
        geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, address: { "@type": "PostalAddress", addressLocality: "Jubail Industrial City", addressCountry: "SA" }, openingHoursSpecification: [spec(E.hoursSpec)], areaServed: "Jubail Industrial City", sameAs: [B.instagram, B.tiktok],
        makesOffer: E.offers.map(f => ({ "@type": "Offer", name: ar(f.tKey + "_t"), price: f.price, priceCurrency: "SAR" })) }); }
    if (PAGE === "menu") out.unshift(menuJsonLd());
    if (PAGE === "home" && D.boats) {
      const H = D.boats;
      const o = { "@context": "https://schema.org", "@type": "LocalBusiness", name: H.name.en, alternateName: H.name.ar, description: (I.t.en.boats_lead || tt("boats_lead")), hasMap: H.maps,
        address: { "@type": "PostalAddress", streetAddress: H.address.en, addressLocality: "Jubail", addressRegion: "Eastern Province", postalCode: "35811", addressCountry: "SA" },
        areaServed: "Jubail Industrial City", image: (H.photos && H.photos[0]) ? url(H.photos[0].src) : url("assets/img/logo-600.webp"), sameAs: [B.instagram, B.tiktok, B.website], parentOrganization: { "@type": "Organization", name: "Grillo Group" } };
      if (H.lat) o.geo = { "@type": "GeoCoordinates", latitude: H.lat, longitude: H.lng };
      out.push(o);
    }
    if (PAGE === "home") out.push({ "@context": "https://schema.org", "@type": "Organization", name: "Grillo Group", alternateName: "مجموعة جريللو", foundingDate: "1995", telephone: B.phoneMain, url: B.domain || undefined, logo: url("assets/img/logo-600.webp"), sameAs: [B.instagram, B.tiktok, B.website] });
    const s = document.createElement("script"); s.type = "application/ld+json"; s.dataset.ld = 1; s.textContent = JSON.stringify(out); document.head.appendChild(s);
  }
  function metaTags() {
    const L = byCode(lang);
    const set = (sel, v) => { const e = $(sel); if (e) e.setAttribute("content", v); };
    const desc = tt(PAGE === "home" ? "h_lead" : { restaurants: "cat_rest_d", events: "ev_lead", butcher: "bu_lead", menu: "menu_lead" }[PAGE]);
    set('meta[name=description]', desc + " " + (isAr() ? "الجبيل الصناعية" : "Jubail Industrial City")); set('meta[property="og:title"]', document.title); set('meta[property="og:description"]', desc); set('meta[property="og:locale"]', L.locale);
    set('meta[name=keywords]', D.seoKeywords[isAr() ? "ar" : "en"]);
  }

  /* ---------- render / events ---------- */
  function render() {
    renderShell();
    ({ home: pageHome, restaurants: pageRestaurants, events: pageEvents, butcher: pageButcher, menu: pageMenu })[PAGE]();
    metaTags(); jsonld();
    if (location.hash && !render.once) { render.once = 1; const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
  }
  let isoLbPrevFocus = null;
  function isoLbOpen() {
    const box = $("#isoLightbox"), C = D.certification;
    if (!box || !C || !C.photo) return;
    isoLbPrevFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add("iso-lb-open");
    const close = $("#isoLbClose");
    if (close) close.focus();
  }
  function isoLbClose() {
    const box = $("#isoLightbox");
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.classList.remove("iso-lb-open");
    if (isoLbPrevFocus && typeof isoLbPrevFocus.focus === "function") isoLbPrevFocus.focus();
    isoLbPrevFocus = null;
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-iso-open]")) { e.preventDefault(); isoLbOpen(); return; }
    const box = $("#isoLightbox");
    if (box && !box.hidden && (e.target.closest("[data-iso-close]") || e.target === box)) { isoLbClose(); return; }
    const t = e.target.closest(".tab");
    if (!t) return;
    if (PAGE === "restaurants" && t.closest("#menuTabs")) { tab = t.dataset.id; const m = menuHTML(); $("#menuTabs").innerHTML = m.tabs; $("#menuList").innerHTML = m.items; }
  });
  document.addEventListener("keydown", e => {
    const box = $("#isoLightbox");
    if (!box || box.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); isoLbClose(); }
    if (e.key === "Tab") { e.preventDefault(); const c = $("#isoLbClose"); if (c) c.focus(); }
  });
  shell(); applyLang(); render();
})();
