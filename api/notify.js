export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { title = "Surprise Update", message = "" } = req.body || {};
  const text = `${title}\n${message}`.trim();

  try {
    const resp = await fetch("https://ntfy.sh/cutu", {
      method: "POST",
      body: text
    });
    return res.status(resp.ok ? 200 : resp.status).json({ ok: resp.ok });
  } catch (err) {
    return res.status(502).json({ ok: false, error: String(err) });
  }
}
