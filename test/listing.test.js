// server.json is what the MCP Registry lists. It rejects a release whose name
// or version disagrees with the npm package, so catch that before tagging.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";

const read = (file) => JSON.parse(fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8"));

test("server.json matches package.json", () => {
  const pkg = read("package.json");
  const server = read("server.json");
  assert.equal(server.name, pkg.mcpName);
  assert.equal(server.version, pkg.version);
  assert.equal(server.packages[0].identifier, pkg.name);
  assert.equal(server.packages[0].version, pkg.version);
  assert.ok(server.description.length <= 100, "the registry caps descriptions at 100 characters");
});
