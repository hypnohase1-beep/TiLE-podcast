const DEFAULT_CONTENT = {
  heroEyebrow: "WILLKOMMEN BEI",
  heroTitle: "TiLe Podcast.",
  heroSubtitle: "Gespräche, Geschichten und alles dazwischen.",
  aboutText: "Willkommen beim TiLe Podcast! Wir sprechen über interessante Themen, erzählen lustige Geschichten und teilen unsere Meinungen. Ehrlich, unterhaltsam und ganz ohne Drehbuch.",
  contactText: "Fragen, Ideen oder Feedback? Schreib uns gerne eine Nachricht.",
  email: "tile.scool1@gmail.com",
  team: ["Moderator 1", "Moderator 2", "Moderator 3", "Moderator 4"]
};

export async function onRequestGet({ env }) {
  try {
    const stored = await env.TILE_CONTENT.get("site-content", "json");
    return Response.json(stored || DEFAULT_CONTENT, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch {
    return Response.json(DEFAULT_CONTENT, {
      headers: { "Cache-Control": "no-store" }
    });
  }
}
