/* ==========================================================
   SCI MICO — comportement du site
   1) Les coordonnées de l'entreprise se modifient ICI, une seule fois.
   2) Menu mobile, filtres des réalisations, formulaire de contact.
   ========================================================== */

const CONFIG = {
  telephoneAffiche: "655 998 370 / 672 978 639",
  telephones: ["237655998370", "237672978639"],
  whatsappNumero: "237655998370",
  email: "valentinmimballa@gmail.com",
  adresse: "Awae, en face du collège Cécile et Gabriel Dipito",
  horaires: "7 h 30–16 h",
};

document.documentElement.classList.add("js");

/* ---------- Coordonnées injectées partout ---------- */
function fillContacts() {
  const textMap = {
    phone: CONFIG.telephoneAffiche,
    phone1: CONFIG.telephones[0] ? formatPhone(CONFIG.telephones[0]) : "",
    phone2: CONFIG.telephones[1] ? formatPhone(CONFIG.telephones[1]) : "",
    email: CONFIG.email || "[VOTRE ADRESSE E-MAIL]",
    address: CONFIG.adresse,
    hours: CONFIG.horaires,
  };
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const value = textMap[el.dataset.contact];
    if (value) el.textContent = value;
  });

  const waHref = CONFIG.whatsappNumero ? "https://wa.me/" + CONFIG.whatsappNumero : null;
  document.querySelectorAll("[data-link='whatsapp']").forEach((el) => {
    if (waHref) { el.href = waHref; el.target = "_blank"; el.rel = "noopener"; }
    else { el.href = "contact.html"; }
  });
  document.querySelectorAll("[data-link='tel']").forEach((el) => {
    if (CONFIG.telephones[0]) el.href = "tel:+" + CONFIG.telephones[0];
  });
  document.querySelectorAll("[data-link='tel2']").forEach((el) => {
    if (CONFIG.telephones[1]) el.href = "tel:+" + CONFIG.telephones[1];
  });
  document.querySelectorAll("[data-link='mail']").forEach((el) => {
    if (CONFIG.email) el.href = "mailto:" + CONFIG.email;
  });
}

/* 237655998370 devient 655 998 370 */
function formatPhone(n) {
  const local = n.replace(/^237/, "");
  return local.replace(/(\d{3})(?=\d)/g, "$1 ");
}

/* ---------- Année du pied de page ---------- */
function setYear() {
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
}

/* ---------- Menu mobile ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 860) close(); });

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Apparition au défilement ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

/* ---------- Filtres des réalisations ---------- */
function initFilters() {
  const chips = document.querySelectorAll(".chip[data-filter]");
  const projects = document.querySelectorAll(".project[data-category]");
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      projects.forEach((p) => { p.hidden = !(filter === "tous" || p.dataset.category === filter); });
    });
  });
}

/* ---------- Formulaire de contact ---------- */
function initForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  const setError = (input, message) => {
    const err = document.getElementById(input.id + "-error");
    if (err) err.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const channel = e.submitter ? e.submitter.value : "whatsapp";
    const nom = form.elements["nom"];
    const tel = form.elements["telephone"];
    const message = form.elements["message"];
    let valid = true;

    [nom, tel, message].forEach((i) => setError(i, ""));
    if (nom.value.trim().length < 2) { setError(nom, "Indiquez votre nom."); valid = false; }
    if (tel.value.trim().length < 6) { setError(tel, "Indiquez un numéro pour vous rappeler."); valid = false; }
    if (message.value.trim().length < 5) { setError(message, "Décrivez brièvement votre projet."); valid = false; }

    status.className = "form-status";
    if (!valid) {
      status.textContent = "Merci de corriger les champs signalés.";
      status.classList.add("err");
      return;
    }

    const lignes = [
      "Bonjour Sci Mico,",
      "",
      "Nom : " + nom.value.trim(),
      "Téléphone : " + tel.value.trim(),
      form.elements["email"].value.trim() ? "E-mail : " + form.elements["email"].value.trim() : null,
      "Projet : " + form.elements["projet"].value,
      form.elements["localisation"].value.trim() ? "Localisation du terrain : " + form.elements["localisation"].value.trim() : null,
      "",
      message.value.trim(),
    ].filter((l) => l !== null);
    const texte = lignes.join("\n");

    if (channel === "whatsapp") {
      if (!CONFIG.whatsappNumero) {
        status.textContent = "Le numéro WhatsApp n'est pas encore configuré dans js/main.js.";
        status.classList.add("err");
        return;
      }
      window.open("https://wa.me/" + CONFIG.whatsappNumero + "?text=" + encodeURIComponent(texte), "_blank", "noopener");
    } else {
      if (!CONFIG.email) {
        status.textContent = "L'adresse e-mail n'est pas encore configurée dans js/main.js.";
        status.classList.add("err");
        return;
      }
      window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Demande de devis : " + form.elements["projet"].value) + "&body=" + encodeURIComponent(texte);
    }
    status.textContent = "Votre message est prêt. Envoyez-le dans l'application qui vient de s'ouvrir.";
    status.classList.add("ok");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fillContacts();
  setYear();
  initNav();
  initReveal();
  initFilters();
  initForm();
});
