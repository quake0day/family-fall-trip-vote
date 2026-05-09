import { json, requireAdmin } from "../_helpers.js";

const VALID_KEYS = new Set(["results_unlocked", "voting_open"]);

export async function onRequestPost({ request, env }) {
  if (!(await requireAdmin(request, env))) return json({ error: "unauth" }, 401);
  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }

  const key   = String(body?.key   || "");
  const value = String(body?.value || "");
  if (!VALID_KEYS.has(key))            return json({ error: "bad_key" },   400);
  if (value !== "0" && value !== "1") return json({ error: "bad_value" }, 400);

  await env.DB.prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).bind(key, value).run();

  return json({ ok: true, key, value });
}
