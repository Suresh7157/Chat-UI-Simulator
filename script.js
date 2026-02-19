// DOM Elements
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const chatMessages = document.getElementById('chatMessages');
const themeToggle = document.getElementById('themeToggle');

// State
let chatHistory = [];

// Initialize app
function init() {
    loadChatHistory();
    loadTheme();
    attachEventListeners();
}

// Event Listeners
function attachEventListeners() {
    sendButton.addEventListener('click', handleSendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
    themeToggle.addEventListener('click', toggleTheme);
}

// Handle sending message
function handleSendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    messageInput.value = '';
    messageInput.focus();

    // Simulate bot typing and response
    setTimeout(() => {
        showTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 1500);
    }, 500);
}

// Add message to chat
function addMessage(text, sender) {
    const messageData = {
        text,
        sender,
        timestamp: new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        })
    };

    chatHistory.push(messageData);
    saveChatHistory();

    const messageElement = createMessageElement(messageData);
    chatMessages.appendChild(messageElement);
    scrollToBottom();
}

// Create message element
function createMessageElement(data) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${data.sender}-message`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    const textP = document.createElement('p');
    textP.textContent = data.text;

    const timestampSpan = document.createElement('span');
    timestampSpan.className = 'timestamp';
    timestampSpan.textContent = data.timestamp;

    contentDiv.appendChild(textP);
    contentDiv.appendChild(timestampSpan);
    messageDiv.appendChild(contentDiv);

    return messageDiv;
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.id = 'typingIndicator';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content typing-indicator';

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'typing-dot';
        contentDiv.appendChild(dot);
    }

    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

// Generate bot response
function generateBotResponse(userMessage) {
    const responses = {
        greetings: [
            "Hello! How can I assist you today?",
            "Hi there! What can I help you with?",
            "Hey! Great to hear from you!"
        ],
        help: [
            "I'm here to help! You can ask me anything.",
            "Sure! I'd be happy to assist you with that.",
            "I'm your AI assistant. Feel free to ask me questions!"
        ],
        thanks: [
            "You're welcome! Happy to help!",
            "Anytime! Let me know if you need anything else.",
            "Glad I could help!"
        ],
        default: [
            "That's interesting! Tell me more.",
            "I understand. How can I help with that?",
            "Thanks for sharing! What else would you like to know?",
            "I see. Is there anything specific you'd like help with?",
            "Interesting question! Let me think about that."
        ]
    };

    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.match(/\b(hi|hello|hey|greetings)\b/)) {
        return getRandomResponse(responses.greetings);
    } else if (lowerMessage.match(/\b(help|assist|support)\b/)) {
        return getRandomResponse(responses.help);
    } else if (lowerMessage.match(/\b(thanks|thank you|thx)\b/)) {
        return getRandomResponse(responses.thanks);
    } else {
        return getRandomResponse(responses.default);
    }
}

// Get random response
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// Scroll to bottom
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Theme toggle
function toggleTheme() {
    const body = document.body;
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    
    themeIcon.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Load theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
    }
}

// Save chat history
function saveChatHistory() {
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
}

// Load chat history
function loadChatHistory() {
    const saved = localStorage.getItem('chatHistory');
    if (saved) {
        chatHistory = JSON.parse(saved);
        // Skip the initial bot message and render saved history
        chatMessages.innerHTML = '';
        chatHistory.forEach(msg => {
            const messageElement = createMessageElement(msg);
            chatMessages.appendChild(messageElement);
        });
        scrollToBottom();
    } else {
        // Add initial bot message to history
        chatHistory.push({
            text: "Hello! I'm your AI assistant. How can I help you today?",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            })
        });
        saveChatHistory();
    }
}

// Initialize on load
init();
