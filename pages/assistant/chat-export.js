// Turns a list of chat messages into plain text.
// Kept separate from the page code so it can be tested.
function buildTranscript(messages) {
    const cleaned = messages
        .map(({ sender, text }) => ({
            speaker: sender === "user" ? "You" : "Assistant",
            text: text.trim()
        }))
        .filter((message) => message.text !== "");

    // A chat with only the welcome message counts as empty
    if (!cleaned.some((message) => message.speaker === "You")) return "";

    return cleaned
        .map((message) => `${message.speaker}:\n${message.text}`)
        .join("\n\n") + "\n";
}

// Lets Node.js load this function for testing
if (typeof module !== "undefined") {
    module.exports = { buildTranscript };
}