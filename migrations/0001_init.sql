-- Family Fall Trip Vote — schema
-- Run with: npm run db:init   (local)  or  npm run db:init:remote  (production)
--
-- Each voter has a unique code (handed out via personal link `?u=CODE`)
-- and a password (sent separately). 3 families × 2 voters = 6 codes.

DROP TABLE IF EXISTS votes;
DROP TABLE IF EXISTS voters;
DROP TABLE IF EXISTS families;
DROP TABLE IF EXISTS settings;

CREATE TABLE voters (
    code           TEXT PRIMARY KEY,         -- personal invitation code (in URL ?u=)
    family_label   TEXT NOT NULL,            -- groups voters into families
    voter_label    TEXT NOT NULL,            -- display name (e.g. "枫·爸")
    password       TEXT NOT NULL,            -- plain-text gate (sent over private DM)
    created_at     INTEGER NOT NULL,
    note           TEXT
);

CREATE TABLE votes (
    voter_code     TEXT PRIMARY KEY,
    voter_name     TEXT,                     -- self-typed in modal (can differ from voter_label)
    destination_id TEXT NOT NULL,
    comment        TEXT,
    user_agent     TEXT,
    ip_hash        TEXT,
    created_at     INTEGER NOT NULL,
    updated_at     INTEGER NOT NULL,
    FOREIGN KEY (voter_code) REFERENCES voters(code)
);

CREATE INDEX idx_votes_destination ON votes(destination_id);
CREATE INDEX idx_votes_created     ON votes(created_at);

CREATE TABLE settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

-- results_unlocked: '0' (admin-only) or '1' (public results page)
-- voting_open:     '0' (closed) or '1' (open)
INSERT INTO settings (key, value) VALUES
    ('results_unlocked', '0'),
    ('voting_open',      '1');
