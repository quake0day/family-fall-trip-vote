import { json, makeAdminToken } from "../_helpers.js";

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); }
  catch (_) { return json({ error: "bad_json" }, 400); }

  const pw = String(body?.password || "");
  if (!env.ADMIN_PASSWORD) return json({ error: "admin_not_configured" }, 500);
  if (pw !== env.ADMIN_PASSWORD) {
    // small delay to discourage brute force
    await new Promise((r) => setTimeout(r, 400));
    return json({ error: "wrong_password" }, 401);
  }
  const token = await makeAdminToken(env);
  return json({ token, expires_in: 24 * 3600 });
}
