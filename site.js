const defaults = {
  heroEyebrow: "WILLKOMMEN BEI",
  heroTitle: "TiLe Podcast.",
  heroSubtitle: "Gespräche, Geschichten und alles dazwischen.",
  aboutText: "Willkommen beim TiLe Podcast! Wir sprechen über interessante Themen, erzählen lustige Geschichten und teilen unsere Meinungen. Ehrlich, unterhaltsam und ganz ohne Drehbuch.",
  contactText: "Fragen, Ideen oder Feedback? Schreib uns gerne eine Nachricht.",
  email: "tile.scool1@gmail.com",
  team: ["Moderator 1","Moderator 2","Moderator 3","Moderator 4"]
};

function applyContent(data) {
  const d = {...defaults, ...(data || {})};
  document.getElementById("heroEyebrow").textContent = d.heroEyebrow;
  document.getElementById("heroTitle").innerHTML =
    d.heroTitle.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace("Podcast.", "<em>Podcast.</em>");
  document.getElementById("heroSubtitle").textContent = d.heroSubtitle;
  document.getElementById("aboutText").textContent = d.aboutText;
  document.getElementById("contactText").textContent = d.contactText;
  const email = d.email || defaults.email;
  document.getElementById("emailText").textContent = email;
  document.getElementById("emailText").href = "mailto:" + email;
  document.getElementById("emailButton").href = "mailto:" + email;
  document.getElementById("teamGrid").replaceChildren();
  d.team.forEach((name, i) => {
    const card = document.createElement("article");
    card.className = "person";
    const number = document.createElement("div");
    number.className = "number";
    number.textContent = String(i + 1).padStart(2, "0");
    const heading = document.createElement("h3");
    heading.textContent = name;
    const role = document.createElement("p");
    role.textContent = "Moderator";
    card.append(number, heading, role);
    document.getElementById("teamGrid").append(card);
  });
}

async function loadContent() {
  try {
    const response = await fetch("/api/content", {cache:"no-store"});
    if (response.ok) applyContent(await response.json());
    else applyContent(defaults);
  } catch { applyContent(defaults); }
}
loadContent();
document.getElementById("year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}


// Live-Vorschau im Admin-Editor: Änderungen werden im Vorschau-Frame
// angezeigt, ohne sie bereits öffentlich zu speichern.
window.addEventListener("message", event => {
  if (event.origin !== window.location.origin) return;
  if (event.data?.type === "tile-preview" && event.data.data) {
    applyContent(event.data.data);
  }
});
