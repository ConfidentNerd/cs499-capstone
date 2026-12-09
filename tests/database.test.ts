import { Database } from "bun:sqlite";
import { afterEach, expect, test } from "bun:test";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { addEntry, createDatabase, createUser, listEntries } from "../src/db/database";

const path = join(tmpdir(), "tracker-migration-test.db");

afterEach(() => {
    rmSync(path, { force: true });
});

test("old databases keep their data and get the constraints", () => {
    const old = new Database(path, { create: true });
    old.exec(readFileSync(join(import.meta.dir, "../src/db/migrations/001_create_tables.sql"), "utf8"));
    old.exec("INSERT INTO users (username, password_hash) VALUES ('alice', 'hash')");
    old.exec("INSERT INTO weight_entries (user_id, weight, recorded_at) VALUES (1, 90, 1000)");
    old.close();

    const db = createDatabase(path);
    expect(listEntries(db, 1).map((entry) => entry.weight)).toEqual([90]);
    expect(() => createUser(db, "alice", "hash")).toThrow();
    expect(() => addEntry(db, 1, -5, 2000)).toThrow();
    db.close();
});
