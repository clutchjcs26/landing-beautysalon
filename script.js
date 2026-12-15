const TREATMENTS = [
    { id: "brushing", cat: "cabelo", catLabel: "Cabelo", name: "Brushing & Gloss Capilar", price: 18000, duration: 60, desc: "Lavagem nutritiva, hidratação com queratina suave e finalização com brilho espelhado." },
    { id: "lace", cat: "cabelo", catLabel: "Cabelo", name: "Aplicação & Estilização de Lace", price: 25000, duration: 90, desc: "Fixação invisível, baby hair natural e modelagem personalizada." },
    { id: "trancas", cat: "cabelo", catLabel: "Cabelo", name: "Tranças & Penteado Editorial", price: 24000, duration: 120, desc: "Acabamento leve, sem tensão e com proteção do couro cabeludo." },
    { id: "make-soft", cat: "make", catLabel: "Maquilhagem", name: "Maquilhagem Soft Glam / Eventos", price: 28000, duration: 75, desc: "Pele luminosa de longa duração à prova do clima de Luanda + pestanas incluídas." },
    { id: "sobrancelha", cat: "make", catLabel: "Maquilhagem", name: "Design de Sobrancelha & Henna", price: 10000, duration: 35, desc: "Arquitetura facial equilibrada com definição natural." },
    { id: "gel", cat: "unhas", catLabel: "Unhas", name: "Manicure Gel Premium", price: 12000, duration: 60, desc: "Cuticulagem delicada, nivelamento fino e esmaltação em gel duradoura." },
    { id: "pedicure", cat: "unhas", catLabel: "Unhas", name: "Pedicure Spa + Gel", price: 14000, duration: 60, desc: "Esfoliação botânica, hidratação profunda e acabamento perfeito." },
    { id: "spa-capilar", cat: "spa", catLabel: "Spa & Pacotes", name: "Ritual Spa Capilar & Massagem", price: 22000, duration: 75, desc: "Detox do couro cabeludo, vapor ozonizado e nutrição intensa." },
    { id: "pacote-vip", cat: "spa", catLabel: "Spa & Pacotes", name: "Dia Lumière (Cabelo + Make + Unhas)", price: 52000, duration: 180, desc: "Pacote completo para festas, casamentos ou sessões fotográficas com espumante." },
];

const STAGE_ITEMS = [
    {
        id: "brushing",
        badge: "Assinatura da casa",
        title: "Brushing & Gloss Capilar",
        desc: "Hidratação nutritiva, proteção térmica e movimento sedoso que dura dias.",
        price: "18.000 Kz",
        duration: "60 min",
        accent: "#b66858",
        tint: "rgba(182, 104, 88, 0.16)",
        image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=82",
    },
    {
        id: "make-soft",
        badge: "Eventos & Galas",
        title: "Maquilhagem Editorial",
        desc: "Pele radiante de alta fixação pensada para fotografar com perfeição.",
        price: "28.000 Kz",
        duration: "75 min",
        accent: "#8b4a64",
        tint: "rgba(139, 74, 100, 0.16)",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=82",
    },
    {
        id: "gel",
        badge: "Nail Bar",
        title: "Manicure Gel Premium",
        desc: "Acabamento fino, elegante e resistente por até 3 semanas.",
        price: "12.000 Kz",
        duration: "60 min",
        accent: "#a87d43",
        tint: "rgba(168, 125, 67, 0.16)",
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=82",
    },
    {
        id: "spa-capilar",
        badge: "Bem-estar",
        title: "Ritual Spa Capilar",
        desc: "Terapia relaxante com óleos botânicos para devolver força e brilho.",
        price: "22.000 Kz",
        duration: "75 min",
        accent: "#4f7a65",
        tint: "rgba(79, 122, 101, 0.16)",
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=82",
    },
];

const selected = new Set(["brushing"]);
let activeStage = 0;
let activeSlot = "a";
let activeFilter = "all";
let chosenTime = "11:30";

function formatKz(n) {
    return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} Kz`;
}

const stageCounter = document.getElementById("stage-counter");
const stageBadge = document.getElementById("stage-badge");
const stageTitle = document.getElementById("stage-title");
const stageDesc = document.getElementById("stage-desc");
const stagePrice = document.getElementById("stage-price");
const stageDuration = document.getElementById("stage-duration");
const imgA = document.getElementById("stage-img-a");
const imgB = document.getElementById("stage-img-b");
const stageTabs = document.querySelectorAll(".stage-tab");

function setStage(idx) {
    activeStage = idx;
    const item = STAGE_ITEMS[idx];
    document.documentElement.style.setProperty("--stage-accent", item.accent);
    document.documentElement.style.setProperty("--stage-tint", item.tint);

    stageCounter.textContent = `0${idx + 1} / 0${STAGE_ITEMS.length}`;
    stageBadge.textContent = item.badge;
    stageTitle.textContent = item.title;
    stageDesc.textContent = item.desc;
    stagePrice.textContent = item.price;
    stageDuration.textContent = item.duration;

    const current = activeSlot === "a" ? imgA : imgB;
    const next = activeSlot === "a" ? imgB : imgA;
    if (current.src !== item.image) {
        next.src = item.image;
        next.alt = item.title;
        next.removeAttribute("aria-hidden");
        next.classList.add("is-active");
        current.classList.remove("is-active");
        current.setAttribute("aria-hidden", "true");
        activeSlot = activeSlot === "a" ? "b" : "a";
    }

    stageTabs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
    });
}

stageTabs.forEach((btn) => btn.addEventListener("click", () => setStage(Number(btn.dataset.stage))));

document.getElementById("stage-pick-btn").addEventListener("click", () => {
    selected.add(STAGE_ITEMS[activeStage].id);
    renderMenu();
    renderSummary();
    document.getElementById("reservar").scrollIntoView({ behavior: "smooth" });
});

const menuGrid = document.getElementById("menu-grid");
const summaryList = document.getElementById("summary-list");
const summaryPrice = document.getElementById("summary-price");
const summaryDuration = document.getElementById("summary-duration");
const headerCount = document.getElementById("header-count");

function renderMenu() {
    menuGrid.innerHTML = TREATMENTS.map((t) => {
        const on = selected.has(t.id);
        const hidden = activeFilter !== "all" && t.cat !== activeFilter;
        return `
            <article class="menu-item${on ? " is-selected" : ""}${hidden ? " is-hidden" : ""}">
                <div>
                    <span class="menu-cat">${t.catLabel}</span>
                    <h3>${t.name}</h3>
                    <p>${t.desc}</p>
                </div>
                <div class="menu-right">
                    <div>
                        <div class="menu-price">${formatKz(t.price)}</div>
                        <div class="menu-time">${t.duration} min</div>
                    </div>
                    <button type="button" class="toggle-btn" data-toggle="${t.id}">
                        ${on ? "✓ Adicionado" : "+ Adicionar"}
                    </button>
                </div>
            </article>
        `;
    }).join("");

    menuGrid.querySelectorAll("[data-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.toggle;
            if (selected.has(id)) selected.delete(id);
            else selected.add(id);
            renderMenu();
            renderSummary();
        });
    });
}

function renderSummary() {
    const items = TREATMENTS.filter((t) => selected.has(t.id));
    if (!items.length) {
        summaryList.innerHTML = "<li><span>Nenhum tratamento selecionado ainda.</span></li>";
        summaryPrice.textContent = "0 Kz";
        summaryDuration.textContent = "—";
        headerCount.hidden = true;
        return;
    }

    let total = 0;
    let mins = 0;
    summaryList.innerHTML = items.map((t) => {
        total += t.price;
        mins += t.duration;
        return `<li><span>${t.name}</span><strong>${formatKz(t.price)}</strong></li>`;
    }).join("");

    summaryPrice.textContent = formatKz(total);
    summaryDuration.textContent = `${mins} min`;
    headerCount.textContent = String(items.length);
    headerCount.hidden = false;
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", String(on));
        });
        renderMenu();
    });
});

document.getElementById("clear-all").addEventListener("click", () => {
    selected.clear();
    renderMenu();
    renderSummary();
});

document.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.getElementById("specialist-select").value = btn.dataset.pick;
        document.getElementById("reservar").scrollIntoView({ behavior: "smooth" });
    });
});

document.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        chosenTime = btn.dataset.time;
        document.querySelectorAll(".slot-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
});

const form = document.getElementById("booking-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const specialist = form.elements.specialist.value;
    const day = form.elements.day.value;
    const notes = form.elements.notes.value.trim();
    const items = TREATMENTS.filter((t) => selected.has(t.id));

    feedback.classList.remove("is-error");
    if (!name) {
        feedback.textContent = "Indica o teu nome para enviarmos o pedido de reserva.";
        feedback.classList.add("is-error");
        form.elements.name.focus();
        return;
    }

    const total = items.reduce((acc, t) => acc + t.price, 0);
    const listText = items.length ? items.map((t) => `• ${t.name} — ${formatKz(t.price)}`).join("\n") : "• Aconselhamento no estúdio";
    const text = [
        "Olá Lumière Estúdio! Gostaria de agendar uma visita:",
        "",
        `Cliente: ${name}`,
        `Especialista: ${specialist}`,
        `Dia / Hora: ${day} às ${chosenTime}`,
        "",
        "Tratamentos:",
        listText,
        items.length ? `\nTotal estimado: ${formatKz(total)}` : "",
        notes ? `Notas: ${notes}` : "",
    ].filter(Boolean).join("\n");

    feedback.textContent = "A abrir o WhatsApp com a tua reserva pronta...";
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");

function openDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
}

function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 220);
}

menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

renderMenu();
renderSummary();
setStage(0);
