const chatbotToggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chat-input textarea");
const sendChatBtn = document.querySelector(".chat-input span");

let userMessage = null; // Variable to store user's message
const inputInitHeight = chatInput.scrollHeight;

// n8n Chat Webhook
const N8N_WEBHOOK_URL = "https://n8n.sapiensai.online/webhook/bc659082-51de-4ad2-bccf-497ce46f3cce/chat";

// Session única por visitante (persiste en la pestaña)
const SESSION_ID = sessionStorage.getItem("chatSessionId") || (() => {
    const id = crypto.randomUUID();
    sessionStorage.setItem("chatSessionId", id);
    return id;
})();

const createChatLi = (message, className) => {
    // Create a chat <li> element with passed message and className
    const chatLi = document.createElement("li");
    chatLi.classList.add("chat", `${className}`);
    let chatContent = className === "outgoing" ? `<p></p>` : `<p></p>`;
    chatLi.innerHTML = chatContent;
    chatLi.querySelector("p").textContent = message;
    return chatLi;
}

const generateResponse = async (chatElement) => {
    const messageElement = chatElement.querySelector("p");
    try {
        const res = await fetch(N8N_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                action: "sendMessage",
                chatInput: userMessage,
                sessionId: SESSION_ID
            })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        // n8n AI Agent devuelve "output" (o "text" en versiones anteriores)
        messageElement.textContent = data.output || data.text || data.response || "No entendí la respuesta.";
    } catch (err) {
        messageElement.classList.add("error");
        messageElement.textContent = "Lo siento, hubo un error de conexión. Por favor intentá de nuevo.";
        console.error("[Sofía chatbot]", err);
    } finally {
        chatbox.scrollTo(0, chatbox.scrollHeight);
    }
}

const handleChat = () => {
    userMessage = chatInput.value.trim();
    if (!userMessage) return;

    // Clear the input textarea and set its height to default
    chatInput.value = "";
    chatInput.style.height = `${inputInitHeight}px`;

    // Append the user's message to the chatbox
    chatbox.appendChild(createChatLi(userMessage, "outgoing"));
    chatbox.scrollTo(0, chatbox.scrollHeight);

    // Display "Thinking..." message while waiting for n8n response
    const incomingChatLi = createChatLi("Escribiendo...", "incoming");
    chatbox.appendChild(incomingChatLi);
    chatbox.scrollTo(0, chatbox.scrollHeight);
    generateResponse(incomingChatLi);
}

// Manage send button state and textarea height
chatInput.addEventListener("input", () => {
    // Adjust the height of the input textarea based on its content
    chatInput.style.height = `${inputInitHeight}px`;
    chatInput.style.height = `${chatInput.scrollHeight}px`;

    // Toggle has-text class for send button visibility
    const chatInputContainer = document.querySelector('.chat-input');
    if (chatInput.value.trim()) {
        chatInputContainer.classList.add('has-text');
    } else {
        chatInputContainer.classList.remove('has-text');
    }
});

chatInput.addEventListener("keydown", (e) => {
    // If Enter key is pressed without Shift key and the window 
    // width is greater than 800px, handle the chat
    if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
        e.preventDefault();
        handleChat();
    }
});

sendChatBtn.addEventListener("click", handleChat);
closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
