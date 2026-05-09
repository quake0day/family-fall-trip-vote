import { json, requireAdmin } from "../_helpers.js";

export async function onRequestGet({ request, env }) {
  if (!(await requireAdmin(request, env))) return json({ error: "unauth" }, 401);

  const voters = await env.DB.prepare(
    "SELECT code, family_label, voter_label, password, note, created_at FROM voters ORDER BY family_label ASC, voter_label ASC"
  ).all();
  const votes = await env.DB.prepare(
    "SELECT voter_code, voter_name, destination_id, comment, user_agent, ip_hash, created_at, updated_at FROM votes ORDER BY created_at ASC"
  ).all();
  const settings = await env.DB.prepare("SELECT key, value FROM settings").all();

  const settingsMap = {};
  (settings.results || []).forEach((r) => { settingsMap[r.key] = r.value === "1"; });

  return json({
    voters:   voters.results || [],
    votes:    votes.results  || [],
    settings: settingsMap,
  });
}
