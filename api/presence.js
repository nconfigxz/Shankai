// Live player counter. No storage service, no dependencies.
// Each open game sends a heartbeat with a random id every 20 seconds.
// Ids older than 45 seconds are removed. The left count is the online number.
// Note: serverless functions may cold start and state lives in one process,
// so the count is best effort. It resets when the function sleeps.
// Im gay (YO WHAT)
const seen = new Map();
const TTL = 45000;

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    const url = new URL(req.url, "http://localhost");
    const id = String(url.searchParams.get("id") || "").slice(0, 64);
    const now = Date.now();
    for (const [k, t] of seen) if (now - t > TTL) seen.delete(k);
    if (id) seen.set(id, now);
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ online: seen.size }));
  } catch (e) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ online: 0 }));
  }
}
