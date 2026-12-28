import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/gemini.js";

const answer = (candidate) => ({ candidates: [candidate] });
const text = (value, more = {}) => answer({ content: { parts: [{ text: value }] }, finishReason: "STOP", ...more });

/** Call the route with a stand-in for Gemini. Returns the status, the body and what was logged. */
async function ask(t, upstream, request = { method: "POST", body: { prompt: "What is light?" } }) {
  process.env.GEMINI_API_KEY = "test-key";
  const logged = [];
  t.mock.method(console, "error", (...parts) => logged.push(parts.join(" ")));
  const calls = [];
  t.mock.method(globalThis, "fetch", async (...parts) => { calls.push(parts); return upstream(); });
  const result = { headers: {}, logged, calls };
  await handler(request, {
    setHeader: (name, value) => { result.headers[name] = value; },
    status(code) { result.status = code; return this; },
    json(body) { result.body = body; return this; },
  });
  t.mock.restoreAll();
  return result;
}
const json = (body, status = 200) => () => new Response(JSON.stringify(body), { status });

test("a normal answer gives only its text", async (t) => {
  const { status, body, calls } = await ask(t, json({ ...text(" Light is a wave. "), usageMetadata: { totalTokenCount: 9 } }));
  assert.equal(status, 200);
  assert.deepEqual(body, { text: "Light is a wave.", truncated: false });
  assert.equal(calls[0][1].headers["x-goog-api-key"], "test-key");
});

test("all text parts are joined and thoughts are left out", async (t) => {
  const parts = [{ text: "hidden", thought: true }, { text: "a" }, { functionCall: {} }, null, { text: "b" }];
  assert.equal((await ask(t, json(answer({ content: { parts } })))).body.text, "ab");
});

test("a cut off answer is marked", async (t) => {
  assert.equal((await ask(t, json(text("Light", { finishReason: "MAX_TOKENS" })))).body.truncated, true);
});

for (const [name, data, status, reason] of [
  ["a blocked prompt", { promptFeedback: { blockReason: "SAFETY" } }, 422, "blocked"],
  ["a blocked answer", answer({ finishReason: "SAFETY" }), 422, "blocked"],
  ["a blocked answer with some text", text("part", { finishReason: "PROHIBITED_CONTENT" }), 422, "blocked"],
  ["no candidates", {}, 502, "empty"],
  ["an empty list", { candidates: [] }, 502, "empty"],
  ["no content", answer({ finishReason: "STOP" }), 502, "empty"],
  ["only spaces", text("  \n"), 502, "empty"],
  ["a list", [], 502, "malformed"],
  ["null", null, 502, "malformed"],
  ["candidates that are no list", { candidates: "x" }, 502, "malformed"],
  ["a candidate that is no object", { candidates: ["x"] }, 502, "malformed"],
  ["parts that are no list", answer({ content: { parts: "x" } }), 502, "malformed"],
]) {
  test(`${name} gives the reason ${reason}`, async (t) => {
    const result = await ask(t, json(data));
    assert.equal(result.status, status);
    assert.equal(result.body.reason, reason);
    assert.deepEqual(Object.keys(result.body), ["error", "reason"]);
  });
}

for (const [name, upstream, status, reason] of [
  ["an upstream error", json({ error: { message: "secret detail" } }, 400), 502, "unavailable"],
  ["a wrong key", json({ error: { message: "secret detail" } }, 403), 502, "unavailable"],
  ["a rate limit", json({ error: { message: "secret detail" } }, 429), 429, "busy"],
  ["an answer that is not JSON", () => new Response("<html>secret detail"), 502, "malformed"],
  ["a timeout", () => { throw new DOMException("secret detail", "TimeoutError"); }, 504, "timeout"],
  ["a lost connection", () => { throw new TypeError("secret detail"); }, 502, "unavailable"],
]) {
  test(`${name} gives a message of our own and logs no details`, async (t) => {
    const result = await ask(t, upstream);
    assert.equal(result.status, status);
    assert.equal(result.body.reason, reason);
    assert.doesNotMatch(JSON.stringify(result.body) + result.logged.join(), /secret|What is light|test-key/);
  });
}

test("wrong requests are refused before Gemini is called", async (t) => {
  for (const [request, status] of [
    [{ method: "GET" }, 405],
    [{ method: "POST" }, 400],
    [{ method: "POST", body: { prompt: " " } }, 400],
    [{ method: "POST", body: { prompt: ["a"] } }, 400],
    [{ method: "POST", body: { prompt: "a".repeat(4001) } }, 400],
  ]) {
    const result = await ask(t, json(text("x")), request);
    assert.equal(result.status, status);
    assert.equal(result.calls.length, 0);
  }
});
