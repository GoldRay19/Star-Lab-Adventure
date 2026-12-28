const test = require("node:test");
const assert = require("node:assert");
const { buildTranscript } = require("./chat-export.js");

test("empty chat or welcome message only exports nothing", () => {
    assert.strictEqual(buildTranscript([]), "");
    assert.strictEqual(buildTranscript([{ sender: "bot", text: "Welcome" }]), "");
});

test("keeps order, labels, Unicode and multiple lines", () => {
    const result = buildTranscript([
        { sender: "user", text: "नमस्ते 🚀" },
        { sender: "bot", text: "Line one\nLine two\n" }
    ]);
    assert.strictEqual(result, "You:\nनमस्ते 🚀\n\nAssistant:\nLine one\nLine two\n");
});