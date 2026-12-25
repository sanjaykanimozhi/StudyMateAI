
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-btn");

let conversation = [];

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.className = `message ${sender}`;
    message.textContent = text;

    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = userInput.value.trim();

    if (!question) return;

    addMessage(question, "user");

    userInput.value = "";
    sendButton.disabled = true;

    conversation.push({
        role: "user",
        content: question
    });

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: conversation
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "AI connection failed");
        }

        addMessage(data.reply, "bot");

        conversation.push({
            role: "assistant",
            content: data.reply
        });

    } catch (error) {
        addMessage(
            "Sorry! I cannot connect right now. Please try again.",
            "bot"
        );

        console.error(error);

    } finally {
        sendButton.disabled = false;
        userInput.focus();
    }
});
