import { json, getSetting, resolveVoter } from "./_helpers.js";

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }

  const code = String(body?.code || "").trim().toUpperCase();
  const pw   = String(body?.password || "");
  if (!code || !pw) return json({ error: "missing_credentials" }, 400);

  // Small delay regardless of outcome to discourage brute force
  const start = Date.now();
  const voter = await resolveVoter(env, code + ":" + pw);
  const elapsed = Date.now() - start;
  if (elapsed < 250) await new Promise((r) => setTimeout(r, 250 - elapsed));

  if (!voter) return json({ error: "invalid" }, 401);

  const vote = await env.DB.prepare(
    "SELECT destination_id, voter_name, comment, created_at, updated_at FROM votes WHERE voter_code = ?"
  ).bind(voter.code).first();

  return json({
    code:         voter.code,
    family_label: voter.family_label,
    voter_label:  voter.voter_label,
    vote: vote || null,
    voting_open:      (await getSetting(env, "voting_open"))      === "1",
    results_unlocked: (await getSetting(env, "results_unlocked")) === "1",
  });
}
