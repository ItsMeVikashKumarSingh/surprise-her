module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const title = String(body.title || "Surprise Update");
  const message = String(body.message || "");
  const text = `${title}\n${message}`.trim();

  try {
    const resp = await fetch("https://ntfy.sh/cutu", {
      method: "POST",
      headers: { "Content-Type": "text/plain; charset=utf-8" },
      body: text
    });
    const detail = resp.ok ? undefined : await resp.text().catch(() => "");
    return res.status(resp.ok ? 200 : resp.status).json({ ok: resp.ok, detail });
  } catch (err) {
    return res.status(502).json({ ok: false, error: String(err) });
  }
};
