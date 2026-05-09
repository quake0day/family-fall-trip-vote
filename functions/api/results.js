import { json, getSetting } from "./_helpers.js";

export async function onRequestGet({ env }) {
  if ((await getSetting(env, "results_unlocked")) !== "1") {
    return json({ error: "locked" }, 403);
  }
  const { results } = await env.DB.prepare(`
    SELECT v.voter_code,
           v.destination_id,
           v.voter_name,
           v.comment,
           v.created_at,
           p.voter_label,
           p.family_label
      FROM votes v
      LEFT JOIN voters p ON p.code = v.voter_code
     ORDER BY v.created_at ASC
  `).all();
  return json({ votes: results || [] });
}
