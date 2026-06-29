// Run: node --experimental-strip-types src/lib/commands.test.ts
import assert from "node:assert";
import { runCommand, type CommandApi } from "./commands.ts";

function spyApi() {
  const calls: string[] = [];
  const api: CommandApi = {
    goto: (id) => calls.push(`goto:${id}`),
    setTimeOfDay: (t) => calls.push(`time:${t}`),
    toggleWireframe: () => calls.push("wireframe"),
    clearScreen: () => calls.push("clear"),
    githubStats: null,
  };
  return { api, calls };
}

// goto resolves project names to districts
{
  const { api, calls } = spyApi();
  const out = runCommand("goto pulse", api);
  assert.deepEqual(calls, ["goto:engineering"]);
  assert.match(out[0], /Transporting to pulse/);
}

// time hits the right setter
{
  const { api, calls } = spyApi();
  runCommand("night", api);
  assert.deepEqual(calls, ["time:night"]);
}

// easter eggs
assert.deepEqual(runCommand("sudo hire eziz", spyApi().api), [
  "Permission granted.",
  "Welcome aboard.",
]);
assert.deepEqual(runCommand("rm -rf city", spyApi().api), [
  "Nice try.",
  "System protection enabled.",
]);

// stats: loading message when no data, live numbers when present
assert.match(runCommand("stats", spyApi().api)[0], /Fetching live GitHub data/);
{
  const { api } = spyApi();
  api.githubStats = {
    user: "ez1z", repos: 12, followers: 3, stars: 7,
    languages: ["TypeScript", "Dart"], since: 2021, topRepos: [],
  };
  const out = runCommand("stats", api);
  assert.match(out.join("\n"), /Public repos\s+: 12/);
  assert.match(out.join("\n"), /Languages\s+: TypeScript, Dart/);
}

// unknown command
assert.match(runCommand("frobnicate", spyApi().api)[0], /command not found/);

// empty input is a no-op
assert.deepEqual(runCommand("   ", spyApi().api), []);

console.log("commands.test.ts: all assertions passed");
