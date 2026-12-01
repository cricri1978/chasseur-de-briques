// Relais vers Rebrickable : garde la clé secrète côté serveur.
export default async (req) => {
  const key = process.env.REBRICKABLE_KEY;
  if (!key) {
    return Response.json({ error: "Clé REBRICKABLE_KEY manquante sur Netlify." }, { status: 500 });
  }
  const url = new URL(req.url);
  const path = url.searchParams.get("path") || "";
  if (!path.startsWith("/api/v3/lego/")) {
    return Response.json({ error: "Chemin refusé." }, { status: 400 });
  }
  const res = await fetch("https://rebrickable.com" + path, {
    headers: { Authorization: "key " + key, Accept: "application/json" },
  });
  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
};

export const config = { path: "/api/rebrickable" };
