const DEFAULT_CONTENT = {
  heroEyebrow: "WILLKOMMEN BEI",
  heroTitle: "TiLe Podcast.",
  heroSubtitle: "Gespräche, Geschichten und alles dazwischen.",
  aboutText: "Willkommen beim TiLe Podcast! Wir sprechen über interessante Themen, erzählen lustige Geschichten und teilen unsere Meinungen. Ehrlich, unterhaltsam und ganz ohne Drehbuch.",
  contactText: "Fragen, Ideen oder Feedback? Schreib uns gerne eine Nachricht.",
  email: "tile.scool1@gmail.com",
  team: ["Moderator 1", "Moderator 2", "Moderator 3", "Moderator 4"]
};

function json(data, status=200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });
}

export async function onRequestPut({ request, env }) {
  // Protect this URL with Cloudflare Access. Only the admin identity
  // allowed by your Access policy should be able to reach this endpoint.
  const length = Number(request.headers.get("Content-Length") || "0");
  if (length > 12000) return json({error:"Daten sind zu gross."}, 413);

  let input;
  try { input = await request.json(); }
  catch { return json({error:"Ungültige JSON-Daten."}, 400); }

  const clean = {
    heroEyebrow: text(input.heroEyebrow, 80),
    heroTitle: text(input.heroTitle, 100),
    heroSubtitle: text(input.heroSubtitle, 180),
    aboutText: text(input.aboutText, 1200),
    contactText: text(input.contactText, 300),
    email: text(input.email, 254),
    team: Array.isArray(input.team)
      ? input.team.slice(0,4).map(v => text(v, 60))
      : DEFAULT_CONTENT.team
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return json({error:"Bitte eine gültige E-Mail-Adresse eingeben."}, 400);
  }
  if (!clean.heroTitle || !clean.heroSubtitle) {
    return json({error:"Titel und Untertitel dürfen nicht leer sein."}, 400);
  }

  await env.TILE_CONTENT.put("site-content", JSON.stringify(clean));
  return json({ok:true});
}

function text(value, max) {
  return typeof value === "string"
    ? value.replace(/[<>]/g, "").trim().slice(0, max)
    : "";
}
