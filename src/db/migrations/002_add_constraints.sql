-- sqlite can't add constraints to existing tables, so rebuild them

ALTER TABLE users RENAME TO users_old;
ALTER TABLE sessions RENAME TO sessions_old;
ALTER TABLE goals RENAME TO goals_old;
ALTER TABLE weight_entries RENAME TO weight_entries_old;

CREATE TABLE users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
);

CREATE TABLE sessions (
    token      TEXT PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users (id),
    expires_at INTEGER NOT NULL
);

CREATE TABLE goals (
    user_id      INTEGER PRIMARY KEY REFERENCES users (id),
    start_weight REAL NOT NULL CHECK (start_weight > 0),
    goal_weight  REAL NOT NULL CHECK (goal_weight > 0)
);

CREATE TABLE weight_entries (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users (id),
    weight      REAL NOT NULL CHECK (weight > 0),
    recorded_at INTEGER NOT NULL
);

INSERT INTO users (id, username, password_hash) SELECT id, username, password_hash FROM users_old;
INSERT INTO sessions (token, user_id, expires_at) SELECT token, user_id, expires_at FROM sessions_old;
INSERT INTO goals (user_id, start_weight, goal_weight) SELECT user_id, start_weight, goal_weight FROM goals_old;
INSERT INTO weight_entries (id, user_id, weight, recorded_at)
    SELECT id, user_id, weight, recorded_at FROM weight_entries_old;

DROP TABLE sessions_old;
DROP TABLE goals_old;
DROP TABLE weight_entries_old;
DROP TABLE users_old;

-- old index got dropped with weight_entries_old
CREATE INDEX entries_by_user_and_time ON weight_entries (user_id, recorded_at);
