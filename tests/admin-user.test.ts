import { test } from "node:test";
import assert from "node:assert/strict";
import { configuredAdminUser } from "../worker/admin-user.ts";

test("there is no default admin username", () => {
  assert.equal(configuredAdminUser({}), null);
  assert.equal(configuredAdminUser({ ADMIN_USERNAME: "" }), null);
  assert.equal(configuredAdminUser({ ADMIN_USERNAME: "   " }), null);
});

test("well-known usernames are refused (case-insensitive)", () => {
  for (const u of ["admin", "Admin", " ADMIN ", "administrator", "root", "user", "test", "guest", "notetion"]) {
    assert.equal(configuredAdminUser({ ADMIN_USERNAME: u }), null, u);
  }
});

test("a chosen username is accepted and trimmed", () => {
  assert.equal(configuredAdminUser({ ADMIN_USERNAME: " ink-owner " }), "ink-owner");
  assert.equal(configuredAdminUser({ ADMIN_USERNAME: "管理者小明" }), "管理者小明");
});
