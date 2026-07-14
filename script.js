document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const form = document.getElementById("contact-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "Merci ! Ceci est un aperçu de démonstration — une fois votre site activé, ce formulaire vous enverra directement les demandes de vos clients.";
  form.reset();
});

// Secteur habituel autour de Massy : communes limitrophes réelles (fait géographique),
// pas une confirmation du secteur exact couvert par l'artisan — d'où le message prudent en cas d'absence de correspondance.
const communesEnvironnantes = [
  "massy", "palaiseau", "antony", "verrieres-le-buisson", "verrieres le buisson",
  "wissous", "chilly-mazarin", "chilly mazarin", "igny", "champlan",
];

function normaliser(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

const zoneInput = document.getElementById("zone-input");
const zoneBtn = document.getElementById("zone-check-btn");
const zoneResult = document.getElementById("zone-result");

function verifierZone() {
  const valeur = zoneInput.value.trim();
  if (!valeur) {
    zoneResult.textContent = "Indiquez votre adresse ou votre ville pour vérifier.";
    zoneResult.removeAttribute("data-state");
    return;
  }
  const normalisee = normaliser(valeur);
  const trouve = communesEnvironnantes.some((commune) => normalisee.includes(commune) || commune.includes(normalisee));
  if (trouve) {
    zoneResult.textContent = "C'est dans mes déplacements habituels — écrivez-moi pour un devis.";
    zoneResult.setAttribute("data-state", "hit");
  } else {
    zoneResult.textContent = "Je ne me déplace pas encore régulièrement par ici, mais contactez-moi : on regarde ensemble si c'est possible.";
    zoneResult.setAttribute("data-state", "miss");
  }
}

zoneBtn.addEventListener("click", verifierZone);
zoneInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    verifierZone();
  }
});
