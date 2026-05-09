import { json, getVoter, getSetting, now, ipHash, VALID_DESTINATIONS } from "./_helpers.js";

export async function onRequestPost({ request, env }) {
  const voter = await getVoter(request, env);
  if (!voter) return json({ error: "unauth" }, 401);

  if ((await getSetting(env, "voting_open")) !== "1") {
    return json({ error: "voting_closed" }, 403);
  }

  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }

  const dest    = String(body?.destination_id || "").trim();
  const voter_name = String(body?.voter_name  || "").trim().slice(0, 60);
  const comment    = String(body?.comment     || "").trim().slice(0, 280);

  if (!VALID_DESTINATIONS.has(dest)) return json({ error: "bad_destination" }, 400);

  const ts = now();
  const ua = (request.headers.get("User-Agent") || "").slice(0, 160);
  const ip = await ipHash(request);

  await env.DB.prepare(`
    INSERT INTO votes (voter_code, voter_name, destination_id, comment, user_agent, ip_hash, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(voter_code) DO UPDATE SET
      voter_name      = excluded.voter_name,
      destination_id  = excluded.destination_id,
      comment         = excluded.comment,
      user_agent      = excluded.user_agent,
      ip_hash         = excluded.ip_hash,
      updated_at      = excluded.updated_at
  `).bind(voter.code, voter_name || voter.voter_label, dest, comment, ua, ip, ts, ts).run();

  return json({ ok: true });
}
