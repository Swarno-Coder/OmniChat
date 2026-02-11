// ===== MODEL REGISTRY =====
const MODELS = [
    {
        group: "OpenAI GPT-5.2",
        models: [
            { id: "gpt-5.2", name: "GPT-5.2" },
            { id: "gpt-5.2-chat", name: "GPT-5.2 Chat" },
            { id: "gpt-5.2-pro", name: "GPT-5.2 Pro" },
        ]
    },
    {
        group: "OpenAI GPT-5.1",
        models: [
            { id: "gpt-5.1", name: "GPT-5.1" },
            { id: "gpt-5.1-chat-latest", name: "GPT-5.1 Chat Latest" },
            { id: "gpt-5.1-codex", name: "GPT-5.1 Codex" },
            { id: "gpt-5.1-codex-max", name: "GPT-5.1 Codex Max" },
            { id: "gpt-5.1-codex-mini", name: "GPT-5.1 Codex Mini" },
        ]
    },
    {
        group: "OpenAI GPT-5",
        models: [
            { id: "gpt-5", name: "GPT-5" },
            { id: "gpt-5-mini", name: "GPT-5 Mini" },
            { id: "gpt-5-nano", name: "GPT-5 Nano" },
            { id: "gpt-5-chat-latest", name: "GPT-5 Chat Latest" },
        ]
    },
    {
        group: "OpenAI GPT-4",
        models: [
            { id: "gpt-4.1", name: "GPT-4.1" },
            { id: "gpt-4.1-mini", name: "GPT-4.1 Mini" },
            { id: "gpt-4.1-nano", name: "GPT-4.1 Nano" },
            { id: "gpt-4.5-preview", name: "GPT-4.5 Preview" },
            { id: "gpt-4o", name: "GPT-4o" },
            { id: "gpt-4o-mini", name: "GPT-4o Mini" },
        ]
    },
    {
        group: "OpenAI Reasoning",
        models: [
            { id: "o1", name: "o1" },
            { id: "o1-mini", name: "o1 Mini" },
            { id: "o1-pro", name: "o1 Pro" },
            { id: "o3", name: "o3" },
            { id: "o3-mini", name: "o3 Mini" },
            { id: "o4-mini", name: "o4 Mini" },
        ]
    },
    {
        group: "xAI Grok",
        models: [
            { id: "x-ai/grok-4", name: "Grok 4" },
            { id: "x-ai/grok-4.1-fast", name: "Grok 4.1 Fast" },
            { id: "x-ai/grok-4-fast", name: "Grok 4 Fast" },
            { id: "x-ai/grok-3", name: "Grok 3" },
            { id: "x-ai/grok-3-beta", name: "Grok 3 Beta" },
            { id: "x-ai/grok-3-fast", name: "Grok 3 Fast" },
            { id: "x-ai/grok-3-mini", name: "Grok 3 Mini" },
            { id: "x-ai/grok-3-mini-fast", name: "Grok 3 Mini Fast" },
            { id: "x-ai/grok-3-mini-beta", name: "Grok 3 Mini Beta" },
            { id: "x-ai/grok-2", name: "Grok 2" },
            { id: "x-ai/grok-2-vision", name: "Grok 2 Vision" },
            { id: "x-ai/grok-vision-beta", name: "Grok Vision Beta" },
            { id: "x-ai/grok-code-fast-1", name: "Grok Code Fast 1" },
            { id: "x-ai/grok-beta", name: "Grok Beta" },
        ]
    },
    {
        group: "Anthropic Claude",
        models: [
            { id: "claude-sonnet-4", name: "Claude Sonnet 4" },
            { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5" },
            { id: "claude-opus-4", name: "Claude Opus 4" },
            { id: "claude-opus-4-1", name: "Claude Opus 4.1" },
            { id: "claude-opus-4-5", name: "Claude Opus 4.5" },
            { id: "claude-opus-4-6", name: "Claude Opus 4.6" },
            { id: "claude-haiku-4-5", name: "Claude Haiku 4.5" },
        ]
    },
    {
        group: "Moonshot Kimi K2",
        models: [
            { id: "moonshotai/kimi-k2", name: "Kimi K2" },
            { id: "moonshotai/kimi-k2-0905", name: "Kimi K2 0905" },
            { id: "moonshotai/kimi-k2-thinking", name: "Kimi K2 Thinking" },
            { id: "moonshotai/kimi-k2.5", name: "Kimi K2.5" },
        ]
    },
];

// ===== STORAGE KEYS =====
const STORAGE_KEY = "puter_ai_chats";
const ACTIVE_CHAT_KEY = "puter_ai_active_chat";
const SELECTED_MODEL_KEY = "puter_ai_selected_model";

// ===== STATE =====
let chats = loadChats();
let activeChatId = localStorage.getItem(ACTIVE_CHAT_KEY) || null;
let isGenerating = false;

// ===== DOM ELEMENTS =====
const chatArea = document.getElementById("chat-area");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const modelSelect = document.getElementById("model-select");
const sendBtn = document.getElementById("send-btn");
const stopBtn = document.getElementById("stop-btn");
const chatList = document.getElementById("chat-list");
const newChatBtn = document.getElementById("new-chat-btn");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");
const searchInput = document.getElementById("search-input");
const clearAllBtn = document.getElementById("clear-all-btn");
const exportBtn = document.getElementById("export-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const confirmModal = document.getElementById("confirm-modal");
const confirmTitle = document.getElementById("confirm-title");
const confirmText = document.getElementById("confirm-text");
const confirmCancel = document.getElementById("confirm-cancel");
const confirmOk = document.getElementById("confirm-ok");

// ===== INIT =====
populateModelSelect();
renderChatList();

if (activeChatId && chats[activeChatId]) {
    switchToChat(activeChatId);
} else {
    showWelcome();
}

// Restore model
const savedModel = localStorage.getItem(SELECTED_MODEL_KEY);
if (savedModel) modelSelect.value = savedModel;

// ===== POPULATE MODEL SELECT =====
function populateModelSelect() {
    MODELS.forEach(group => {
        const optgroup = document.createElement("optgroup");
        optgroup.label = group.group;
        group.models.forEach(m => {
            const opt = document.createElement("option");
            opt.value = m.id;
            opt.textContent = m.name;
            optgroup.appendChild(opt);
        });
        modelSelect.appendChild(optgroup);
    });
}

// ===== STORAGE =====
function loadChats() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch { return {}; }
}

function saveChats() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
}

function saveActiveChat() {
    localStorage.setItem(ACTIVE_CHAT_KEY, activeChatId || "");
}

// ===== CHAT MANAGEMENT =====
function createNewChat() {
    const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    chats[id] = {
        id,
        title: "New Chat",
        messages: [],
        model: modelSelect.value,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    };
    activeChatId = id;
    saveChats();
    saveActiveChat();
    renderChatList();
    renderMessages();
    userInput.focus();
    return id;
}

function switchToChat(id) {
    if (!chats[id]) return;
    activeChatId = id;
    modelSelect.value = chats[id].model || "gpt-5-nano";
    saveActiveChat();
    renderChatList();
    renderMessages();
}

function deleteChat(id) {
    delete chats[id];
    saveChats();
    if (activeChatId === id) {
        const keys = Object.keys(chats);
        if (keys.length > 0) {
            switchToChat(keys[keys.length - 1]);
        } else {
            activeChatId = null;
            saveActiveChat();
            showWelcome();
        }
    }
    renderChatList();
}

function clearAllChats() {
    chats = {};
    activeChatId = null;
    saveChats();
    saveActiveChat();
    renderChatList();
    showWelcome();
}

// ===== AUTO-TITLE =====
function autoTitle(chatId) {
    const chat = chats[chatId];
    if (!chat || chat.messages.length === 0) return;
    const firstUserMsg = chat.messages.find(m => m.role === "user");
    if (firstUserMsg) {
        let title = firstUserMsg.content.slice(0, 50);
        if (firstUserMsg.content.length > 50) title += "…";
        chat.title = title;
        saveChats();
        renderChatList();
    }
}

// ===== RENDER CHAT LIST =====
function renderChatList(filter = "") {
    chatList.innerHTML = "";
    const sortedIds = Object.keys(chats).sort((a, b) => (chats[b].updatedAt || 0) - (chats[a].updatedAt || 0));

    sortedIds.forEach(id => {
        const chat = chats[id];
        if (filter && !chat.title.toLowerCase().includes(filter.toLowerCase())) return;

        const item = document.createElement("div");
        item.className = "chat-item" + (id === activeChatId ? " active" : "");
        item.innerHTML = `
            <div class="chat-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
            </div>
            <div class="chat-item-text">
                <div class="chat-item-title">${escapeHtml(chat.title)}</div>
                <div class="chat-item-meta">${chat.messages.length} messages · ${formatModelName(chat.model)}</div>
            </div>
            <button class="chat-item-delete" title="Delete chat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `;

        item.addEventListener("click", (e) => {
            if (e.target.closest(".chat-item-delete")) return;
            switchToChat(id);
        });

        item.querySelector(".chat-item-delete").addEventListener("click", (e) => {
            e.stopPropagation();
            showConfirm("Delete Chat?", `"${escapeHtml(chat.title)}" will be permanently deleted.`, () => deleteChat(id));
        });

        chatList.appendChild(item);
    });
}

// ===== RENDER MESSAGES =====
function renderMessages() {
    if (!activeChatId || !chats[activeChatId]) {
        showWelcome();
        return;
    }

    const chat = chats[activeChatId];

    // Remove welcome if present
    const welcome = chatArea.querySelector(".welcome");
    if (welcome) welcome.remove();

    // Remove existing wrapper
    let wrapper = chatArea.querySelector(".messages-wrapper");
    if (wrapper) wrapper.remove();

    wrapper = document.createElement("div");
    wrapper.className = "messages-wrapper";

    if (chat.messages.length === 0) {
        showWelcome();
        return;
    }

    chat.messages.forEach(msg => {
        wrapper.appendChild(createMessageElement(msg));
    });

    chatArea.appendChild(wrapper);
    scrollToBottom();
}

function createMessageElement(msg) {
    const div = document.createElement("div");
    div.className = `message ${msg.role === "user" ? "user" : "ai"}`;
    div.innerHTML = `
        <div class="message-avatar">${msg.role === "user" ? "You" : "AI"}</div>
        <div class="message-body">
            <div class="message-content">${msg.role === "user" ? escapeHtml(msg.content) : renderMarkdown(msg.content)}</div>
        </div>
    `;
    return div;
}

function showWelcome() {
    // Remove messages wrapper if present
    const wrapper = chatArea.querySelector(".messages-wrapper");
    if (wrapper) wrapper.remove();

    // Add welcome back if not present
    if (!chatArea.querySelector(".welcome")) {
        chatArea.innerHTML = `
            <div class="welcome" id="welcome-screen">
                <div class="welcome-icon">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="url(#welcomeGrad2)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <defs>
                            <linearGradient id="welcomeGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#818cf8" />
                                <stop offset="100%" style="stop-color:#c084fc" />
                            </linearGradient>
                        </defs>
                        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                        <path d="M2 17l10 5 10-5"></path>
                        <path d="M2 12l10 5 10-5"></path>
                    </svg>
                </div>
                <h2>What can I help you with?</h2>
                <p class="welcome-sub">Choose a model from the dropdown above and start chatting. Your conversations are saved locally.</p>
                <div class="quick-prompts">
                    <button class="quick-prompt" data-prompt="Explain quantum computing in simple terms">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        Explain quantum computing
                    </button>
                    <button class="quick-prompt" data-prompt="Write a Python function to sort a list using merge sort with detailed comments">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                        Write merge sort in Python
                    </button>
                    <button class="quick-prompt" data-prompt="Compare React, Vue, and Svelte for building modern web apps">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                        Compare JS frameworks
                    </button>
                    <button class="quick-prompt" data-prompt="What are the best practices for system design interviews?">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                        System design tips
                    </button>
                </div>
            </div>
        `;
        attachQuickPromptListeners();
    }
}

// ===== QUICK PROMPTS =====
function attachQuickPromptListeners() {
    document.querySelectorAll(".quick-prompt").forEach(btn => {
        btn.addEventListener("click", () => {
            userInput.value = btn.dataset.prompt;
            chatForm.dispatchEvent(new Event("submit"));
        });
    });
}

// Initial attach
attachQuickPromptListeners();

// ===== MARKDOWN RENDERER (lightweight) =====
function renderMarkdown(text) {
    if (!text) return "";

    // Escape HTML first
    let html = escapeHtml(text);

    // Code blocks (```lang\ncode\n```)
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
        const id = "code_" + Math.random().toString(36).slice(2, 8);
        return `<pre><code class="language-${lang}">${code.trim()}</code><button class="copy-code-btn" onclick="copyCode('${id}')">Copy</button><textarea id="${id}" style="display:none">${code.trim()}</textarea></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Headings
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

    // Blockquote
    html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');

    // Horizontal rule
    html = html.replace(/^---$/gm, '<hr>');

    // Unordered lists
    html = html.replace(/^[*-] (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

    // Ordered lists
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    // Paragraphs (double newlines)
    html = html.replace(/\n\n/g, '</p><p>');
    html = '<p>' + html + '</p>';

    // Single newlines to <br> (but not inside pre/code)
    html = html.replace(/(?<!\>)\n(?!\<)/g, '<br>');

    // Clean up empty <p> tags
    html = html.replace(/<p>\s*<\/p>/g, '');

    return html;
}

// Global copy function
window.copyCode = function (id) {
    const textarea = document.getElementById(id);
    if (textarea) {
        navigator.clipboard.writeText(textarea.value).then(() => {
            const btn = textarea.previousElementSibling;
            if (btn) {
                btn.textContent = "Copied!";
                setTimeout(() => btn.textContent = "Copy", 1500);
            }
        });
    }
};

// ===== SEND MESSAGE =====
chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = userInput.value.trim();
    if (!text || isGenerating) return;

    // Ensure we have an active chat
    if (!activeChatId || !chats[activeChatId]) {
        createNewChat();
    }

    const chat = chats[activeChatId];

    // Update model
    chat.model = modelSelect.value;
    localStorage.setItem(SELECTED_MODEL_KEY, modelSelect.value);

    // Add user message
    chat.messages.push({ role: "user", content: text });
    chat.updatedAt = Date.now();

    // Auto-title on first message
    if (chat.messages.filter(m => m.role === "user").length === 1) {
        autoTitle(activeChatId);
    }

    saveChats();
    renderMessages();
    userInput.value = "";
    autoResizeTextarea();

    // Show typing
    isGenerating = true;
    sendBtn.style.display = "none";
    stopBtn.style.display = "flex";
    showTypingIndicator();

    try {
        // Build conversation history for memory
        const conversationHistory = chat.messages.map(m => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content
        }));

        // Call Puter.js AI with full conversation context
        const response = await puter.ai.chat(conversationHistory, {
            model: chat.model
        });

        // Extract response text
        let aiText = "";
        if (response && response.message) {
            if (typeof response.message.content === "string") {
                aiText = response.message.content;
            } else if (Array.isArray(response.message.content)) {
                const textPart = response.message.content.find(c => c.type === "text");
                aiText = textPart ? textPart.text : "Received a non-text response.";
            }
        } else if (typeof response === "string") {
            aiText = response;
        } else {
            aiText = "Received an unexpected response format.";
        }

        // Add AI message
        chat.messages.push({ role: "assistant", content: aiText });
        chat.updatedAt = Date.now();
        saveChats();

    } catch (error) {
        console.error("Puter AI Error:", error);
        chat.messages.push({
            role: "assistant",
            content: `⚠️ **Error**: ${error.message || "Something went wrong."}\n\nPlease try again or switch to a different model.`
        });
        chat.updatedAt = Date.now();
        saveChats();
    } finally {
        isGenerating = false;
        sendBtn.style.display = "flex";
        stopBtn.style.display = "none";
        removeTypingIndicator();
        renderMessages();
        renderChatList();
    }
});

// ===== TYPING INDICATOR =====
function showTypingIndicator() {
    let wrapper = chatArea.querySelector(".messages-wrapper");
    if (!wrapper) return;

    const typingRow = document.createElement("div");
    typingRow.className = "typing-row";
    typingRow.id = "typing-indicator";
    typingRow.innerHTML = `
        <div class="message-avatar" style="background:var(--glass);border:1px solid var(--border);color:var(--primary-light);">AI</div>
        <div class="typing-dots">
            <span></span><span></span><span></span>
        </div>
    `;
    wrapper.appendChild(typingRow);
    scrollToBottom();
}

function removeTypingIndicator() {
    const el = document.getElementById("typing-indicator");
    if (el) el.remove();
}

// ===== TEXT AREA AUTO-RESIZE =====
userInput.addEventListener("input", autoResizeTextarea);

function autoResizeTextarea() {
    userInput.style.height = "auto";
    userInput.style.height = Math.min(userInput.scrollHeight, 200) + "px";
}

// Enter to send (shift+enter for newline)
userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        chatForm.dispatchEvent(new Event("submit"));
    }
});

// ===== MODEL SELECT CHANGE =====
modelSelect.addEventListener("change", () => {
    localStorage.setItem(SELECTED_MODEL_KEY, modelSelect.value);
    if (activeChatId && chats[activeChatId]) {
        chats[activeChatId].model = modelSelect.value;
        saveChats();
        renderChatList();
    }
});

// ===== SIDEBAR =====
newChatBtn.addEventListener("click", () => {
    createNewChat();
    showWelcome();
});

sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
});

searchInput.addEventListener("input", () => {
    renderChatList(searchInput.value);
});

clearAllBtn.addEventListener("click", () => {
    showConfirm("Clear All Chats?", "All conversations will be permanently deleted. This cannot be undone.", clearAllChats);
});

// ===== EXPORT =====
exportBtn.addEventListener("click", () => {
    if (!activeChatId || !chats[activeChatId]) return;
    const chat = chats[activeChatId];
    let text = `# ${chat.title}\nModel: ${chat.model}\nDate: ${new Date(chat.createdAt).toLocaleString()}\n\n`;
    chat.messages.forEach(m => {
        text += `## ${m.role === "user" ? "You" : "AI"}\n${m.content}\n\n`;
    });

    const blob = new Blob([text], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${chat.title.replace(/[^a-z0-9]/gi, "_")}.md`;
    a.click();
    URL.revokeObjectURL(url);
});

// ===== CONFIRM MODAL =====
let confirmCallback = null;

function showConfirm(title, text, callback) {
    confirmTitle.textContent = title;
    confirmText.textContent = text;
    confirmCallback = callback;
    confirmModal.style.display = "flex";
}

confirmCancel.addEventListener("click", () => {
    confirmModal.style.display = "none";
    confirmCallback = null;
});

confirmOk.addEventListener("click", () => {
    confirmModal.style.display = "none";
    if (confirmCallback) confirmCallback();
    confirmCallback = null;
});

confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) {
        confirmModal.style.display = "none";
        confirmCallback = null;
    }
});

// ===== HELPERS =====
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function scrollToBottom() {
    requestAnimationFrame(() => {
        chatArea.scrollTop = chatArea.scrollHeight;
    });
}

function formatModelName(modelId) {
    for (const group of MODELS) {
        const found = group.models.find(m => m.id === modelId);
        if (found) return found.name;
    }
    return modelId;
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", (e) => {
    // Ctrl+Shift+N: New Chat
    if (e.ctrlKey && e.shiftKey && e.key === "N") {
        e.preventDefault();
        createNewChat();
        showWelcome();
    }
    // Ctrl+B: Toggle sidebar
    if (e.ctrlKey && e.key === "b") {
        e.preventDefault();
        sidebar.classList.toggle("collapsed");
    }
    // Escape: close modal
    if (e.key === "Escape") {
        confirmModal.style.display = "none";
    }
});
