const chatContainer = document.getElementById("chat");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// ⚠️ Your Gemini API key (visible to anyone using this file!)
const GEMINI_API_KEY = "AIzaSyAuEkAzI3KBlyCmy6_NOtACrY0jSHHiFBM";

// Send message function
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage("you", text);
    userInput.value = "";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text }] }]
                }),
            }
        );

        const data = await response.json();
        const botReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response";

        appendMessage("HELPER", botReply);
    } catch (err) {
        appendMessage("HELPER", "❌ Error: " + err.message);
    }
}

// Append message in chat
function appendMessage(sender, text) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);

    const avatar = document.createElement("div");
    avatar.classList.add("avatar");
    avatar.innerText = sender === "you" ? "You" : "P";

    const bubble = document.createElement("div");
    bubble.classList.add("bubble", sender);
    bubble.innerText = text;

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatContainer.appendChild(msg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});
