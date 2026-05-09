import { json, requireAdmin, now, genCode } from "../_helpers.js";

export async function onRequestPost({ request, env }) {
  if (!(await requireAdmin(request, env))) return json({ error: "unauth" }, 401);
  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }

  const family_label = String(body?.family_label || "").trim().slice(0, 80);
  const voter_label  = String(body?.voter_label  || "").trim().slice(0, 60);
  const password     = String(body?.password     || "").trim();
  if (!family_label) return json({ error: "missing_family_label" }, 400);
  if (!voter_label)  return json({ error: "missing_voter_label" },  400);
  if (!password)     return json({ error: "missing_password" },     400);

  let code = String(body?.code || "").trim().toUpperCase();
  if (!code) {
    // derive prefix from family
    const prefix = (family_label.match(/[A-Z]{2,8}/i)?.[0] || "FAM").toUpperCase().slice(0, 8);
    code = genCode(prefix);
  }
  if (!/^[A-Z0-9-]{3,40}$/.test(code)) return json({ error: "bad_code" }, 400);

  const exists = await env.DB.prepare("SELECT code FROM voters WHERE code = ?")
    .bind(code).first();
  if (exists) return json({ error: "code_taken" }, 409);

  await env.DB.prepare(
    "INSERT INTO voters (code, family_label, voter_label, password, created_at, note) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(code, family_label, voter_label, password, now(), null).run();

  return json({ ok: true, code, family_label, voter_label, password });
}

export async function onRequestDelete({ request, env }) {
  if (!(await requireAdmin(request, env))) return json({ error: "unauth" }, 401);
  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }
  const code = String(body?.code || "").trim().toUpperCase();
  if (!code) return json({ error: "missing_code" }, 400);
  await env.DB.prepare("DELETE FROM votes  WHERE voter_code = ?").bind(code).run();
  await env.DB.prepare("DELETE FROM voters WHERE code       = ?").bind(code).run();
  return json({ ok: true });
}
