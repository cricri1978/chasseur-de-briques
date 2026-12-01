// Relais vers Brickognize : reçoit une petite photo, renvoie les pièces reconnues.
export default async (req) => {
  if (req.method !== "POST") {
    return Response.json({ error: "POST uniquement." }, { status: 405 });
  }
  const bytes = await req.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > 4_000_000) {
    return Response.json({ error: "Image vide ou trop grosse." }, { status: 400 });
  }
  const form = new FormData();
  form.append("query_image", new Blob([bytes], { type: "image/jpeg" }), "tile.jpg");
  const res = await fetch("https://api.brickognize.com/predict/parts/", {
    method: "POST",
    body: form,
  });
  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
};

export const config = { path: "/api/identify" };
