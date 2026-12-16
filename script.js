const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.max(1, Math.round(v)).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.max(1, Math.round(v)).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.max(5, Math.round(v)).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Lumière Estúdio — Beleza Editorial · Luanda",
        "brand.sub": "Atelier de Beleza · Luanda",
        "nav.menu": "Tratamentos",
        "nav.team": "Artistas",
        "nav.studio": "O Atelier",
        "nav.book": "Reservar",
        "header.cta": "Reservar ↗",
        "header.ctaMobile": "Reservar no WhatsApp",
        "hero.issue": "EDIÇÃO 2026 · ALVALADE & TALATONA",
        "hero.hours": "TER–SÁB · 08H30–20H00 · HORA MARCADA",
        "hero.kicker": "HAUTE COIFFURE · MAKEUP · NAIL BAR",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Beleza editorial,</span></span><span class="mask-line"><span class="mask-inner"><em>leveza em seda.</em></span></span>',
        "hero.lead": "Um refúgio luminoso para cabelo sedoso, maquilhagem de alta fixação e manicure escultural — monta o teu pacote VIP e confirma em segundos no WhatsApp.",
        "hero.ctaPrimary": "Montar Pacote VIP",
        "hero.ctaSecondary": "Reservar Hora →",
        "trip.c1": "01 · Brushing & Gloss",
        "trip.c2": "02 · Maquilhagem Editorial",
        "trip.c3": "03 · Nail Bar & Spa",
        "menu.eyebrow": "Carta de Beleza · Monte o seu Pacote",
        "menu.title": "Combina os teus rituais,<br><em>o valor atualiza com suavidade.</em>",
        "cat.all": "Todos",
        "cat.hair": "Cabelo & Spa",
        "cat.beauty": "Make, Unhas & Noivas",
        "summary.cta": "Confirmar Pacote →",
        "team.eyebrow": "Direção Artística",
        "team.title": "As mãos por trás da <em>nossa assinatura.</em>",
        "team.lead": "Toca na tua artista preferida para a associar imediatamente à tua reserva VIP.",
        "studio.eyebrow": "O Atelier · Alvalade",
        "studio.title": "Um refúgio calmo,<br><em>feito para o teu tempo.</em>",
        "studio.p1": "Chá botânico de boas-vindas, cosmética europeia selecionada e cabines privadas para noivas e eventos. Atendimento 100% com hora marcada.",
        "studio.m1": "Satisfação VIP",
        "studio.m2": "Noivas & galas",
        "studio.m3": "Hora marcada",
        "book.eyebrow": "Reserva Personalizada · WhatsApp",
        "book.title": "O teu momento Lumière <em>a um clique.</em>",
        "book.lead": "O teu pacote e valor estimado já estão prontos. Indica data e preferência para confirmar imediatamente no WhatsApp.",
        "ticket.label": "O TEU PACOTE",
        "form.kicker": "CONCIERGE DE BELEZA",
        "form.heading": "Finalizar reserva",
        "form.nameLabel": "O teu nome",
        "form.namePlaceholder": "Ex.: Beatriz Fernandes",
        "form.artistLabel": "Especialista",
        "form.anyArtist": "Primeira disponível",
        "form.dayLabel": "Dia preferido",
        "form.today": "Hoje",
        "form.tomorrow": "Amanhã",
        "form.friday": "Sexta-feira",
        "form.saturday": "Sábado",
        "form.timeLabel": "Horário",
        "form.submit": "Confirmar Reserva no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        addLabel: "+ Adicionar",
        addedLabel: "✓ Incluído",
        itemSingular: "tratamento",
        itemPlural: "tratamentos",
        toastArtist: "associada à tua reserva",
        errName: "Indica o teu nome para confirmar a reserva.",
        errEmpty: "Seleciona pelo menos 1 tratamento na carta acima.",
        okWa: "A abrir o WhatsApp com o teu pacote pronto...",
        waHead: "Olá Lumière Estúdio! Gostaria de confirmar esta reserva:",
        waName: "Cliente",
        waArtist: "Especialista",
        waWhen: "Horário",
        waItems: "Tratamentos",
        waTotal: "Total estimado",
    },
    en: {
        pageTitle: "Lumière Studio — Editorial Beauty Atelier · Luanda",
        "brand.sub": "Beauty Atelier · Luanda",
        "nav.menu": "Treatments",
        "nav.team": "Artists",
        "nav.studio": "The Atelier",
        "nav.book": "Reserve",
        "header.cta": "Reserve ↗",
        "header.ctaMobile": "Reserve on WhatsApp",
        "hero.issue": "2026 EDITION · ALVALADE & TALATONA",
        "hero.hours": "TUE–SAT · 08:30–20:00 · BY APPOINTMENT",
        "hero.kicker": "HAUTE COIFFURE · MAKEUP · NAIL BAR",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Editorial beauty,</span></span><span class="mask-line"><span class="mask-inner"><em>rendered in silk.</em></span></span>',
        "hero.lead": "A serene sanctuary for luminous blowouts, long-wear makeup, and sculptural nails — build your custom VIP package and confirm in seconds on WhatsApp.",
        "hero.ctaPrimary": "Build VIP Package",
        "hero.ctaSecondary": "Reserve Slot →",
        "trip.c1": "01 · Blowout & Gloss",
        "trip.c2": "02 · Editorial Makeup",
        "trip.c3": "03 · Nail Bar & Spa",
        "menu.eyebrow": "Beauty Menu · Custom Package",
        "menu.title": "Combine your rituals,<br><em>watch your total update live.</em>",
        "cat.all": "All",
        "cat.hair": "Hair & Spa",
        "cat.beauty": "Makeup, Nails & Bridal",
        "summary.cta": "Confirm Package →",
        "team.eyebrow": "Artistic Direction",
        "team.title": "The artisans behind <em>our signature.</em>",
        "team.lead": "Tap your preferred specialist below to attach them to your VIP reservation.",
        "studio.eyebrow": "The Atelier · Alvalade",
        "studio.title": "A calm sanctuary,<br><em>crafted for your time.</em>",
        "studio.p1": "Botanical welcome tea, curated European formulas, and private bridal suites. Exclusively by appointment so your session stays serene.",
        "studio.m1": "VIP rating",
        "studio.m2": "Brides & galas",
        "studio.m3": "By appointment",
        "book.eyebrow": "Private Concierge · WhatsApp",
        "book.title": "Your Lumière moment <em>one tap away.</em>",
        "book.lead": "Your custom package and live total are ready. Pick your preferred date and time to confirm immediately on WhatsApp.",
        "ticket.label": "YOUR PACKAGE",
        "form.kicker": "BEAUTY CONCIERGE",
        "form.heading": "Complete reservation",
        "form.nameLabel": "Your name",
        "form.namePlaceholder": "e.g., Sofia Mendes",
        "form.artistLabel": "Specialist",
        "form.anyArtist": "First available",
        "form.dayLabel": "Preferred day",
        "form.today": "Today",
        "form.tomorrow": "Tomorrow",
        "form.friday": "Friday",
        "form.saturday": "Saturday",
        "form.timeLabel": "Time slot",
        "form.submit": "Confirm Reservation on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        addLabel: "+ Add",
        addedLabel: "✓ Included",
        itemSingular: "treatment",
        itemPlural: "treatments",
        toastArtist: "selected for your booking",
        errName: "Please enter your name to confirm your reservation.",
        errEmpty: "Select at least 1 treatment from the menu above.",
        okWa: "Opening WhatsApp with your package ready...",
        waHead: "Hi Lumière Studio! I would like to confirm this reservation:",
        waName: "Client",
        waArtist: "Specialist",
        waWhen: "Slot",
        waItems: "Treatments",
        waTotal: "Estimated total",
    },
};

const TREATMENTS = [
    { id: "brushing", num: "01", cat: "hair", priceAoa: 18000, dur: "60 min", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=400&q=75", pt: { name: "Brushing & Gloss Capilar", desc: "Lavagem nutritiva, selagem térmica e ondas naturais com brilho espelhado." }, en: { name: "Blowout & Hair Gloss", desc: "Nourishing wash, thermal seal, and silky waves with mirror shine." } },
    { id: "make-soft", num: "02", cat: "beauty", priceAoa: 28000, dur: "75 min", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=75", pt: { name: "Maquilhagem Editorial", desc: "Preparação de pele luminosa, pestanas naturais e fixação 16 horas." }, en: { name: "Editorial Makeup", desc: "Luminous skin prep, natural lashes, and 16-hour gala wear." } },
    { id: "gel", num: "03", cat: "beauty", priceAoa: 12000, dur: "60 min", img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=400&q=75", pt: { name: "Manicure Gel Premium", desc: "Cuticulagem russa suave, nivelamento fino e esmaltação neutra ou francesa." }, en: { name: "Premium Gel Manicure", desc: "Gentle cuticle care, ultra-thin apex, and neutral or French polish." } },
    { id: "spa-capilar", num: "04", cat: "hair", priceAoa: 22000, dur: "75 min", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=75", pt: { name: "Ritual Spa Capilar", desc: "Detox do couro cabeludo, vapor botânico e reconstrução lipídica." }, en: { name: "Botanical Hair Spa", desc: "Scalp detox, botanical steam mist, and deep lipid reconstruction." } },
    { id: "brows", num: "05", cat: "beauty", priceAoa: 9500, dur: "40 min", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=75", pt: { name: "Brow Lamination & Design", desc: "Alinhamento orgânico dos fios com nutrição de queratina." }, en: { name: "Brow Lamination & Sculpt", desc: "Organic brow lifting with keratin conditioning." } },
    { id: "bridal", num: "06", cat: "beauty", priceAoa: 85000, dur: "180 min", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=400&q=75", pt: { name: "Pacote Noiva & Gala VIP", desc: "Penteado de assinatura + maquilhagem editorial + manicure + cabine privada." }, en: { name: "Bridal & Gala VIP Suite", desc: "Signature updo + editorial makeup + gel manicure + private suite." } },
];

const ARTISTS = [
    { name: "Inês Almeida", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80", pt: { role: "Diretora Criativa · Hair", spec: "Especialista em cortes arquitetónicos, gloss e penteados de noiva." }, en: { role: "Creative Director · Hair", spec: "Specialist in architectural cuts, hair gloss, and bridal styling." } },
    { name: "Carla Nogueira", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80", pt: { role: "Maquilhadora Editorial", spec: "Pele natural de alta definição para galas, televisão e fotografia." }, en: { role: "Editorial Makeup Artist", spec: "High-definition luminous skin for galas, press, and bridal shoots." } },
    { name: "Mónica Baptista", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80", pt: { role: "Nail Designer & Spa", spec: "Manicure minimalista de precisão e terapias botânicas relaxantes." }, en: { role: "Nail Designer & Spa", spec: "Minimalist sculpted gel nails and calming botanical rituals." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let activeCat = "all";
let selectedIds = new Set(["brushing"]);
let pickedArtist = "";
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

const ledgerEl = document.getElementById("treatment-ledger");
function renderLedger() {
    const dict = TRANSLATIONS[currentLang];
    ledgerEl.innerHTML = TREATMENTS.map((t) => {
        const sel = selectedIds.has(t.id);
        const hidden = activeCat !== "all" && t.cat !== activeCat;
        return `
            <button type="button" class="ritual-tile${sel ? " is-selected" : ""}${hidden ? " is-hidden" : ""}" data-id="${t.id}" aria-pressed="${sel}">
                <img class="rt-thumb" src="${t.img}" alt="${t[currentLang].name}" loading="lazy">
                <span class="rt-body">
                    <span class="rt-top"><span>${t.num}</span><span>${t.dur}</span></span>
                    <h3>${t[currentLang].name}</h3>
                    <p>${t[currentLang].desc}</p>
                    <span class="rt-foot">
                        <strong class="rt-price">${formatPrice(t.priceAoa)}</strong>
                        <span class="rt-pill">${sel ? dict.addedLabel : dict.addLabel}</span>
                    </span>
                </span>
            </button>
        `;
    }).join("");

    ledgerEl.querySelectorAll(".ritual-tile").forEach((tile) => {
        tile.addEventListener("click", () => {
            const id = tile.dataset.id;
            if (selectedIds.has(id)) selectedIds.delete(id);
            else selectedIds.add(id);
            renderLedger();
        });
    });

    const chosen = TREATMENTS.filter((t) => selectedIds.has(t.id));
    const c = CURRENCIES[currentCur];
    const totalConverted = chosen.reduce((a, t) => a + Math.round(t.priceAoa * c.rate), 0);
    const totalText = c.fmt(totalConverted);
    document.getElementById("summary-count").textContent = `${chosen.length} ${chosen.length === 1 ? dict.itemSingular : dict.itemPlural}`;
    document.getElementById("summary-total").textContent = totalText;
    document.getElementById("ticket-total").textContent = totalText;
    document.getElementById("ticket-list").innerHTML = chosen.length
        ? chosen.map((t) => `<li><span>${t[currentLang].name} (${t.dur})</span><strong>${formatPrice(t.priceAoa)}</strong></li>`).join("")
        : `<li><span>${dict.errEmpty}</span></li>`;
    if (typeof updateFloatingBar === "function") updateFloatingBar();
}

document.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        activeCat = tab.dataset.cat;
        document.querySelectorAll(".cat-tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-pressed", String(t === tab)); });
        renderLedger();
    });
});

const artistsGrid = document.getElementById("artists-grid");
function renderArtists() {
    artistsGrid.innerHTML = ARTISTS.map((a) => `
        <button type="button" class="artist-card${pickedArtist === a.name ? " is-picked" : ""}" data-artist="${a.name}">
            <div class="artist-photo"><img src="${a.img}" alt="${a.name}" loading="lazy"></div>
            <div class="artist-info"><span class="artist-role">${a[currentLang].role}</span><h3>${a.name}</h3><p>${a[currentLang].spec}</p></div>
        </button>
    `).join("");
    artistsGrid.querySelectorAll(".artist-card").forEach((card) => {
        card.addEventListener("click", () => {
            pickedArtist = card.dataset.artist;
            document.getElementById("b-artist").value = pickedArtist;
            renderArtists();
            showToast(`${pickedArtist} — ${TRANSLATIONS[currentLang].toastArtist}`);
        });
    });
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; renderLedger(); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    renderLedger();
    renderArtists();
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = bookingForm.elements.name.value.trim();
    const chosen = TREATMENTS.filter((t) => selectedIds.has(t.id));
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    if (!chosen.length) { formStatus.textContent = dict.errEmpty; formStatus.classList.add("is-error"); return; }
    const c = CURRENCIES[currentCur];
    const totalConverted = chosen.reduce((a, t) => a + Math.round(t.priceAoa * c.rate), 0);
    const itemsText = chosen.map((t) => `• ${t[currentLang].name} (${formatPrice(t.priceAoa)})`).join("\n");
    const msg = `${dict.waHead}\n\n${dict.waName}: ${name}\n${dict.waArtist}: ${bookingForm.elements.artist.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.time.value}\n\n${dict.waItems}:\n${itemsText}\n\n${dict.waTotal}: ${c.fmt(totalConverted)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const floatingBar = document.getElementById("floating-silk-bar");
const bookingSec = document.getElementById("reservar");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealUpToTarget(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
function updateFloatingBar() {
    if (!floatingBar) return;
    const pastHero = window.scrollY > Math.min(360, window.innerHeight * 0.5);
    const inBooking = bookingSec ? bookingSec.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
    floatingBar.classList.toggle("is-shown", pastHero && !inBooking && selectedIds.size > 0);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    updateFloatingBar();
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealUpToTarget(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealUpToTarget(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
updateFloatingBar();

/* Gentle Parisian GSAP + ScrollTrigger + Lenis Engine */
(function initLumiereMotion() {
    if (reducedMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) lenis.scrollTo(0, { duration: 1.0 });
                else window.scrollTo({ top: 0, behavior: "smooth" });
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealUpToTarget(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 1.0 }); history.replaceState(null, "", hash); }
            }
        });
    });

    if (window.matchMedia("(min-width: 721px)").matches) {
        document.querySelectorAll("[data-soft-parallax]").forEach((el) => {
            const dist = Number(el.dataset.softParallax) || 18;
            gsap.fromTo(el, { y: -dist }, { y: dist, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.1 } });
        });
    }

    document.querySelectorAll(".clip-soft").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 12% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.0, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
})();
