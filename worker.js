export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/notify" && request.method === "POST") {
      let body = {};
      try {
        body = await request.json();
      } catch {
        body = {};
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
        return new Response(JSON.stringify({ ok: resp.ok }), {
          status: resp.ok ? 200 : resp.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: String(err) }), {
          status: 502,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    const assetResp = await env.ASSETS.fetch(request);
    const contentType = assetResp.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const headers = new Headers(assetResp.headers);
      headers.set("Cache-Control", "no-store, must-revalidate");
      return new Response(assetResp.body, {
        status: assetResp.status,
        statusText: assetResp.statusText,
        headers
      });
    }
    return assetResp;
  }
};
