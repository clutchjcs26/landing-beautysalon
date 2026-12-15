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
        "hero.status": "Alvalade & Talatona · Ter–Sáb 08h30–20h",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Beleza editorial,</span></span><span class="mask-line"><span class="mask-inner"><em>leveza em cada</em></span></span><span class="mask-line"><span class="mask-inner">ritual de cuidado.</span></span>',
        "hero.lead": "Cabelo sedoso, maquilhagem luminosa e nail bar de precisão num atelier pensado como uma pausa de luxo — com pacote VIP calculado ao segundo no WhatsApp.",
        "hero.ctaPrimary": "Reservar Experiência",
        "hero.ctaSecondary": "Explorar Carta",
        "hero.scroll": "Scroll para explorar",
        "stage.add": "Adicionar à reserva",
        "stage.t0": "Cabelo",
        "stage.t1": "Make",
        "stage.t2": "Nail Bar",
        "stage.t3": "Spa Capilar",
        "marquee.text": "<span>HAUTE COIFFURE &amp; GLOSS</span><i>✦</i><span>MAQUILHAGEM EDITORIAL</span><i>✦</i><span>NAIL BAR ESCULTURAL</span><i>✦</i><span>NOIVAS &amp; EVENTOS VIP</span><i>✦</i>",
        "menu.eyebrow": "Carta de Beleza · Monte o seu Pacote",
        "menu.title": "Combina os teus rituais,<br><em>o valor atualiza na hora.</em>",
        "menu.lead": "Seleciona um ou vários cuidados para compor a tua sessão VIP e enviar tudo pronto no WhatsApp.",
        "summary.selected": "A tua seleção",
        "summary.total": "Total estimado",
        "summary.cta": "Confirmar Reserva →",
        "manifesto.lines": '<span>LUZ NATURAL.</span><span class="serif-line">Toque de seda.</span><span>CONFIANÇA RADIANTE.</span>',
        "team.eyebrow": "Direção Artística",
        "team.title": "Conhece as <em>nossas especialistas.</em>",
        "team.lead": "Toca na tua artista preferida para a associar imediatamente à tua reserva.",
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
        itemSingular: "tratamento",
        itemPlural: "tratamentos",
        toastAdded: "adicionado ao teu pacote",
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
        "hero.status": "Alvalade & Talatona · Tue–Sat 08:30–20:00",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Editorial beauty,</span></span><span class="mask-line"><span class="mask-inner"><em>silk lightness in</em></span></span><span class="mask-line"><span class="mask-inner">every beauty ritual.</span></span>',
        "hero.lead": "Luminous blowouts, editorial makeup, and sculpted gel nails inside a calm luxury sanctuary — with instant VIP package pricing on WhatsApp.",
        "hero.ctaPrimary": "Reserve Experience",
        "hero.ctaSecondary": "Explore Menu",
        "hero.scroll": "Scroll to explore",
        "stage.add": "Add to booking",
        "stage.t0": "Hair",
        "stage.t1": "Makeup",
        "stage.t2": "Nail Bar",
        "stage.t3": "Hair Spa",
        "marquee.text": "<span>HAUTE COIFFURE &amp; GLOSS</span><i>✦</i><span>EDITORIAL MAKEUP</span><i>✦</i><span>SCULPTURAL NAIL BAR</span><i>✦</i><span>BRIDAL &amp; VIP GALAS</span><i>✦</i>",
        "menu.eyebrow": "Beauty Menu · Custom Package Builder",
        "menu.title": "Combine your rituals,<br><em>see the total live.</em>",
        "menu.lead": "Select one or more treatments to build your bespoke VIP session and send it directly on WhatsApp.",
        "summary.selected": "Your selection",
        "summary.total": "Estimated total",
        "summary.cta": "Confirm Reservation →",
        "manifesto.lines": '<span>NATURAL LIGHT.</span><span class="serif-line">Silk touch.</span><span>RADIANT CONFIDENCE.</span>',
        "team.eyebrow": "Artistic Direction",
        "team.title": "Meet our <em>resident specialists.</em>",
        "team.lead": "Tap your preferred artist below to pre-select them for your visit.",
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
        itemSingular: "treatment",
        itemPlural: "treatments",
        toastAdded: "added to your package",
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

const HERO_UNIVERSES = [
    { id: "brushing", word: "LUMIÈRE", edge: "#1c0c12", center: "#592539", accent: "#e8a998", glow: "rgba(232,169,152,0.34)", priceAoa: 18000, dur: "60 min", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=82", pt: { idx: "01 / 04 — ASSINATURA", tag: "Assinatura da casa", title: "Brushing & Gloss Capilar", desc: "Hidratação nutritiva, proteção térmica e movimento sedoso que dura dias." }, en: { idx: "01 / 04 — SIGNATURE", tag: "House signature", title: "Blowout & Hair Gloss", desc: "Deep nutrition, thermal shield, and silky movement that lasts for days." } },
    { id: "make-soft", word: "EDITORIAL", edge: "#1f100d", center: "#5a2b20", accent: "#f0b494", glow: "rgba(240,180,148,0.34)", priceAoa: 28000, dur: "75 min", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=82", pt: { idx: "02 / 04 — EVENTOS", tag: "Galas & Noivas", title: "Maquilhagem Editorial", desc: "Pele radiante de alta fixação pensada para fotografar com perfeição." }, en: { idx: "02 / 04 — EVENTS", tag: "Galas & Bridal", title: "Editorial Makeup", desc: "Long-wear luminous skin crafted to look effortless in person and on camera." } },
    { id: "gel", word: "COUTURE", edge: "#1a130c", center: "#4b3421", accent: "#e5c38b", glow: "rgba(229,195,139,0.34)", priceAoa: 12000, dur: "60 min", img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 04 — NAIL BAR", tag: "Acabamento fino", title: "Manicure Gel Premium", desc: "Estrutura delicada, elegante e resistente com brilho por até 3 semanas." }, en: { idx: "03 / 04 — NAIL BAR", tag: "Sculpted finish", title: "Premium Gel Manicure", desc: "Refined, sculpted nails with up to 3 weeks of glossy wear." } },
    { id: "spa-capilar", word: "BOTÂNICO", edge: "#0c1813", center: "#204436", accent: "#9dd4b8", glow: "rgba(157,212,184,0.32)", priceAoa: 22000, dur: "75 min", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=82", pt: { idx: "04 / 04 — BEM-ESTAR", tag: "Terapia relaxante", title: "Ritual Spa Capilar", desc: "Óleos botânicos aquecidos e massagem craniana para devolver força e brilho." }, en: { idx: "04 / 04 — WELLNESS", tag: "Botanical care", title: "Hair Spa Ritual", desc: "Warm botanical oils and scalp therapy to restore strength and silky shine." } },
];

const TREATMENTS = [
    { id: "brushing", num: "01", priceAoa: 18000, dur: "60 min", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80", pt: { name: "Brushing & Gloss Capilar", desc: "Lavagem nutritiva, selagem térmica e ondas naturais com brilho espelhado." }, en: { name: "Blowout & Hair Gloss", desc: "Nourishing wash, thermal seal, and silky waves with mirror shine." } },
    { id: "make-soft", num: "02", priceAoa: 28000, dur: "75 min", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80", pt: { name: "Maquilhagem Editorial", desc: "Preparação de pele luminosa, pestanas naturais e fixação 16 horas." }, en: { name: "Editorial Makeup", desc: "Luminous skin prep, natural lashes, and 16-hour gala wear." } },
    { id: "gel", num: "03", priceAoa: 12000, dur: "60 min", img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80", pt: { name: "Manicure Gel Premium", desc: "Cuticulagem russa suave, nivelamento fino e esmaltação neutra ou francesa." }, en: { name: "Premium Gel Manicure", desc: "Gentle cuticle care, ultra-thin apex, and neutral or French polish." } },
    { id: "spa-capilar", num: "04", priceAoa: 22000, dur: "75 min", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80", pt: { name: "Ritual Spa Capilar", desc: "Detox do couro cabeludo, vapor botânico e reconstrução lipídica." }, en: { name: "Botanical Hair Spa", desc: "Scalp detox, botanical steam mist, and deep lipid reconstruction." } },
    { id: "brows", num: "05", priceAoa: 9500, dur: "40 min", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80", pt: { name: "Brow Lamination & Design", desc: "Alinhamento orgânico dos fios com nutrição de queratina." }, en: { name: "Brow Lamination & Sculpt", desc: "Organic brow lifting with keratin conditioning." } },
    { id: "bridal", num: "06", priceAoa: 85000, dur: "180 min", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80", pt: { name: "Pacote Noiva & Gala VIP", desc: "Penteado de assinatura + maquilhagem editorial + manicure + cabine privada." }, en: { name: "Bridal & Gala VIP Suite", desc: "Signature updo + editorial makeup + gel manicure + private suite." } },
];

const ARTISTS = [
    { name: "Inês Almeida", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80", pt: { role: "Diretora Criativa · Hair", spec: "Especialista em cortes arquitetónicos, gloss e penteados de noiva." }, en: { role: "Creative Director · Hair", spec: "Specialist in architectural cuts, hair gloss, and bridal styling." } },
    { name: "Carla Nogueira", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80", pt: { role: "Maquilhadora Editorial", spec: "Pele natural de alta definição para galas, televisão e fotografia." }, en: { role: "Editorial Makeup Artist", spec: "High-definition luminous skin for galas, press, and bridal shoots." } },
    { name: "Mónica Baptista", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80", pt: { role: "Nail Designer & Spa", spec: "Manicure minimalista de precisão e terapias botânicas relaxantes." }, en: { role: "Nail Designer & Spa", spec: "Minimalist sculpted gel nails and calming botanical rituals." } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let slideSlot = "a";
let selectedIds = new Set(["brushing"]);
let pickedArtist = "";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400); }

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const u = HERO_UNIVERSES[idx];
    const copy = u[currentLang];
    rootEl.style.setProperty("--hero-edge", u.edge);
    rootEl.style.setProperty("--hero-center", u.center);
    rootEl.style.setProperty("--accent", u.accent);
    rootEl.style.setProperty("--accent-glow", u.glow);

    if (animate && giantWordEl.textContent !== u.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = u.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = u.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-tag").textContent = copy.tag;
    document.getElementById("dossier-dur").textContent = u.dur;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(u.priceAoa);

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && cur.src !== u.img) {
        next.classList.remove("is-exiting", "is-active");
        next.src = u.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = u.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % HERO_UNIVERSES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));
document.getElementById("dossier-add").addEventListener("click", () => {
    const u = HERO_UNIVERSES[currentStage];
    selectedIds.add(u.id);
    renderLedger();
    showToast(`${u[currentLang].title} — ${TRANSLATIONS[currentLang].toastAdded}`);
});

const ledgerEl = document.getElementById("treatment-ledger");
const previewFrame = document.getElementById("ledger-preview-frame");
const previewImg = document.getElementById("ledger-preview-img");
function updateLedgerPreview(item) {
    if (previewImg.src !== item.img) {
        previewFrame.classList.add("is-swapping");
        setTimeout(() => { previewImg.src = item.img; previewImg.alt = item[currentLang].name; previewFrame.classList.remove("is-swapping"); }, 130);
    }
    document.getElementById("ledger-preview-num").textContent = item.num;
    document.getElementById("ledger-preview-dur").textContent = item.dur;
}
function renderLedger() {
    const dict = TRANSLATIONS[currentLang];
    ledgerEl.innerHTML = TREATMENTS.map((t) => {
        const sel = selectedIds.has(t.id);
        return `
            <button type="button" class="service-row${sel ? " is-selected" : ""}" data-id="${t.id}" aria-pressed="${sel}" data-cursor="${sel ? "✓" : "+"}">
                <span class="s-num">${t.num}</span>
                <span class="s-main"><h3>${t[currentLang].name}</h3><p>${t[currentLang].desc}</p></span>
                <span class="s-right">
                    <span class="s-price-col"><strong class="s-price">${formatPrice(t.priceAoa)}</strong><span class="s-dur">${t.dur}</span></span>
                    <span class="s-check" aria-hidden="true">${sel ? "✓" : "+"}</span>
                </span>
            </button>
        `;
    }).join("");
    ledgerEl.querySelectorAll(".service-row").forEach((row) => {
        const item = TREATMENTS.find((x) => x.id === row.dataset.id);
        row.addEventListener("mouseenter", () => updateLedgerPreview(item));
        row.addEventListener("click", () => {
            if (selectedIds.has(item.id)) selectedIds.delete(item.id);
            else selectedIds.add(item.id);
            updateLedgerPreview(item);
            renderLedger();
        });
    });

    const chosen = TREATMENTS.filter((t) => selectedIds.has(t.id));
    const totalAoa = chosen.reduce((a, t) => a + t.priceAoa, 0);
    document.getElementById("summary-count").textContent = `${chosen.length} ${chosen.length === 1 ? dict.itemSingular : dict.itemPlural}`;
    document.getElementById("summary-total").textContent = formatPrice(totalAoa);
    document.getElementById("ticket-total").textContent = formatPrice(totalAoa);
    document.getElementById("ticket-list").innerHTML = chosen.length
        ? chosen.map((t) => `<li><span>${t[currentLang].name} (${t.dur})</span><strong>${formatPrice(t.priceAoa)}</strong></li>`).join("")
        : `<li><span>${dict.errEmpty}</span></li>`;
    bindCursorTargets();
}

const artistsGrid = document.getElementById("artists-grid");
function renderArtists() {
    artistsGrid.innerHTML = ARTISTS.map((a) => `
        <button type="button" class="artist-card${pickedArtist === a.name ? " is-picked" : ""}" data-artist="${a.name}" data-cursor="ESCOLHER">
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
    bindCursorTargets();
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); renderLedger(); }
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
    setUniverse(currentStage, false);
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
    const totalAoa = chosen.reduce((a, t) => a + t.priceAoa, 0);
    const itemsText = chosen.map((t) => `• ${t[currentLang].name} (${formatPrice(t.priceAoa)})`).join("\n");
    const msg = `${dict.waHead}\n\n${dict.waName}: ${name}\n${dict.waArtist}: ${bookingForm.elements.artist.value}\n${dict.waWhen}: ${bookingForm.elements.day.value} · ${bookingForm.elements.time.value}\n\n${dict.waItems}:\n${itemsText}\n\n${dict.waTotal}: ${formatPrice(totalAoa)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => { if (mobileDrawer.classList.contains("is-open")) closeDrawer(); revealUpToTarget(l.getAttribute("href")); }));
window.addEventListener("hashchange", () => revealUpToTarget(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
}
function bindCursorTargets() {
    if (!finePointer) return;
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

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
            if (target) {
                history.replaceState(null, "", href);
                requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
            }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();
startAuto();
