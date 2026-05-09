import { json, getVoter, getSetting } from "./_helpers.js";

export async function onRequestGet({ request, env }) {
  const voter = await getVoter(request, env);
  if (!voter) return json({ error: "unauth" }, 401);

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
