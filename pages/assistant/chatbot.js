// Get correct elements
const chatContainer = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-btn");

// Only what Markdown needs. No images, because loading one tells another site about the reader.
const SAFE_HTML = {
    ALLOWED_TAGS: ["a", "blockquote", "br", "code", "del", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "li", "ol", "p", "pre", "strong", "table", "tbody", "td", "th", "thead", "tr", "ul"],
    ALLOWED_ATTR: ["href", "title", "start", "align"],
    ALLOWED_URI_REGEXP: /^(?:https?|mailto):/i,
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false
};

// Show an answer as Markdown, or as plain text when a library did not load
function renderAnswer(element, text) {
    if (typeof marked === "undefined" || typeof DOMPurify === "undefined" || !DOMPurify.isSupported) {
        element.textContent = text;
        return;
    }
    element.innerHTML = DOMPurify.sanitize(marked.parse(text), SAFE_HTML);
    for (const link of element.querySelectorAll("a[href]")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }
}

// Add a message to chat
function addMessage(text, sender, fullText = null) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", sender);
    if (sender === "bot") renderAnswer(messageElement, text);
    else messageElement.textContent = text;

    if (fullText && fullText.length > text.length) {
        const readMoreBtn = document.createElement("button");
        readMoreBtn.textContent = "Read More";
        readMoreBtn.classList.add("read-more-btn");

        readMoreBtn.onclick = function () {
            renderAnswer(messageElement, fullText);
        };

        messageElement.appendChild(readMoreBtn);
    }

    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Show welcome message when page loads
document.addEventListener("DOMContentLoaded", function () {
    addMessage("Welcome, Explorer! What topic should we explore today?", "bot");
});

function showError(reason) {
    addMessage(`⚠️ Sorry, something went wrong: ${reason}`, "bot");
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (message === "") return;

    addMessage(message, "user");
    userInput.value = "";

    try {
        const response = await fetch("/api/gemini", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: message })
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || typeof data?.text !== "string") {
            const known = !response.ok && typeof data?.error === "string";
            showError(known ? data.error : "Please try again.");
            return;
        }

        const fullText = data.truncated ? `${data.text}\n\n*(The answer was cut off here.)*` : data.text;
        const preview = fullText.length > 250 ? fullText.substring(0, 250) + "..." : fullText;
        addMessage(preview, "bot", fullText);

    } catch (error) {
        console.error("Chat request failed:", error.name);
        showError("Please check your connection and try again.");
    }
}

// Event listeners
sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});
