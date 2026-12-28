// Get correct elements
const chatContainer = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-btn");

// Add a message to chat
function addMessage(text, sender, fullText = null) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", sender);
    messageElement.innerHTML = marked.parse(text);

    if (fullText && fullText.length > text.length) {
        const readMoreBtn = document.createElement("button");
        readMoreBtn.textContent = "Read More";
        readMoreBtn.classList.add("read-more-btn");

        readMoreBtn.onclick = function () {
            messageElement.innerHTML = marked.parse(fullText);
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

        const data = await response.json();
        console.log("API Raw Response:", data);

        if (!response.ok || data.error) {
            throw new Error(data.error?.message || "API request failed");
        }

        let fullText = data.candidates[0].content.parts[0].text.trim();
        let preview = fullText.length > 250 ? fullText.substring(0, 250) + "..." : fullText;
        addMessage(preview, "bot", fullText);

    } catch (error) {
        console.error("Error:", error);
        addMessage(`⚠️ Sorry, something went wrong: ${error.message}`, "bot");
    }
}

// Event listeners
sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});



// Export the visible chat as a text file, without sending it anywhere
const exportButton = document.getElementById("export-btn");

function getVisibleMessages() {
    return Array.from(chatContainer.querySelectorAll(".message")).map((element) => {
        // Hide "Read More" briefly so its label isn't exported
        const readMore = element.querySelector(".read-more-btn");
        if (readMore) readMore.style.display = "none";
        const text = element.innerText;
        if (readMore) readMore.style.display = "";

        return {
            sender: element.classList.contains("user") ? "user" : "bot",
            text
        };
    });
}

function exportChat() {
    const transcript = buildTranscript(getVisibleMessages());

    if (!transcript) {
        alert("There is nothing to export yet. Ask a question first.");
        return;
    }

    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "starlab-chat.txt";
    link.click();
    URL.revokeObjectURL(link.href);
}

exportButton.addEventListener("click", exportChat);