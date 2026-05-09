-- ⚠️  DEMO PLACEHOLDERS — replace before running this on a public deploy.
-- Anyone reading this repo can see these codes + passwords.
-- After your real seed (or after you re-customize voters via the admin UI),
-- the values below stop matching reality and become harmless documentation.
--
-- Seed 6 voters: 3 families × 2 voters each.
-- Each voter's personal link looks like:
--   https://YOUR-SITE/?u=<code>
-- Hand the password out separately (private DM, not in the link).

INSERT INTO voters (code, family_label, voter_label, password, created_at) VALUES
    ('ANCHOR-A-V7K2-2026', '主办家庭 (Host)',  '主办·1',  'mooncake', unixepoch()),
    ('ANCHOR-B-X3M9-2026', '主办家庭 (Host)',  '主办·2',  'mooncake', unixepoch()),
    ('MAPLE-A-D8H4-2026',  '枫家 (Maple)',     '枫·1',    'maple',    unixepoch()),
    ('MAPLE-B-N6P5-2026',  '枫家 (Maple)',     '枫·2',    'maple',    unixepoch()),
    ('RIVER-A-S2W7-2026',  '河家 (River)',     '河·1',    'river',    unixepoch()),
    ('RIVER-B-T9Q4-2026',  '河家 (River)',     '河·2',    'river',    unixepoch());
