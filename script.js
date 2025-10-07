// Mock message data for demonstration
const mockMessages = {
    'Alice Morgan': {
        whatsapp: [
            { type: 'received', text: 'Hi! What time is the pickup tomorrow?', time: '2025-10-06 3:45 PM' },
            { type: 'sent', text: 'Hello Alice! Pickup is at 8:30 AM at Downtown Central Station.', time: '2025-10-06 3:47 PM' },
            { type: 'received', text: 'Perfect, thank you! See you then.', time: '2025-10-06 3:48 PM' }
        ],
        sms: [
            { type: 'sent', text: 'Reminder: Trip tomorrow at 8:30 AM', time: '2025-10-06 6:00 PM' },
            { type: 'received', text: 'Thanks for the reminder!', time: '2025-10-06 6:15 PM' }
        ]
    },
    'Bob Thompson': {
        sms: [
            { type: 'sent', text: 'Hi Bob, confirming your seat for tomorrow\'s trip.', time: '2025-10-06 4:30 PM' },
            { type: 'received', text: 'Confirmed, thanks!', time: '2025-10-06 5:00 PM' }
        ]
    },
    'Carol Williams': {
        whatsapp: [
            { type: 'received', text: 'Can I bring luggage?', time: '2025-10-06 2:00 PM' },
            { type: 'sent', text: 'Yes, we have space for one bag per passenger.', time: '2025-10-06 2:05 PM' }
        ],
        sms: []
    },
    'David Garcia': {
        whatsapp: [
            { type: 'sent', text: 'Looking forward to the trip tomorrow!', time: '2025-10-06 1:00 PM' }
        ],
        sms: [
            { type: 'sent', text: 'Trip confirmed for tomorrow', time: '2025-10-05 9:00 AM' }
        ]
    }
};

// Open message panel
function openMessagePanel(name, phone, type, initials) {
    const panel = document.getElementById('messagePanel');
    const overlay = document.getElementById('panelOverlay');
    const panelName = document.getElementById('panelName');
    const panelPhone = document.getElementById('panelPhone');
    const panelAvatar = document.getElementById('panelAvatar');
    const messageTypeBadge = document.getElementById('messageTypeBadge');
    const messageHistory = document.getElementById('messageHistory');

    // Update panel header
    panelName.textContent = name;
    panelPhone.textContent = phone;
    panelAvatar.textContent = initials || name.split(' ').map(n => n[0]).join('');

    // Update message type badge
    messageTypeBadge.textContent = type === 'whatsapp' ? 'WhatsApp' : 'SMS';
    messageTypeBadge.className = 'message-type-badge ' + type;

    // Load message history
    loadMessages(name, type);

    // Show panel and overlay
    panel.classList.add('active');
    overlay.classList.add('active');

    // Prevent body scroll when panel is open
    document.body.style.overflow = 'hidden';
}

// Close message panel
function closeMessagePanel() {
    const panel = document.getElementById('messagePanel');
    const overlay = document.getElementById('panelOverlay');

    panel.classList.remove('active');
    overlay.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = '';
}

// Load messages for a passenger
function loadMessages(name, type) {
    const messageHistory = document.getElementById('messageHistory');
    messageHistory.innerHTML = '';

    // Get messages for this passenger and type
    const messages = mockMessages[name]?.[type] || [];

    if (messages.length === 0) {
        // Show empty state
        messageHistory.innerHTML = `
            <div class="message-empty">
                <div class="message-empty-icon">💬</div>
                <div class="message-empty-text">No messages yet<br>Start the conversation!</div>
            </div>
        `;
        return;
    }

    // Render messages
    messages.forEach(message => {
        const messageItem = document.createElement('div');
        messageItem.className = `message-item ${message.type}`;

        messageItem.innerHTML = `
            <div class="message-bubble">${escapeHtml(message.text)}</div>
            <div class="message-time">${message.time}</div>
        `;

        messageHistory.appendChild(messageItem);
    });

    // Scroll to bottom
    messageHistory.scrollTop = messageHistory.scrollHeight;
}

// Send message
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();

    if (!messageText) {
        return;
    }

    const messageHistory = document.getElementById('messageHistory');
    const panelName = document.getElementById('panelName').textContent;
    const messageTypeBadge = document.getElementById('messageTypeBadge');
    const messageType = messageTypeBadge.textContent.toLowerCase() === 'whatsapp' ? 'whatsapp' : 'sms';

    // Create new message element
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item sent';

    const now = new Date();
    const timeString = now.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    messageItem.innerHTML = `
        <div class="message-bubble">${escapeHtml(messageText)}</div>
        <div class="message-time">${timeString}</div>
    `;

    // Remove empty state if exists
    const emptyState = messageHistory.querySelector('.message-empty');
    if (emptyState) {
        emptyState.remove();
    }

    // Add message to history
    messageHistory.appendChild(messageItem);

    // Store message in mock data
    if (!mockMessages[panelName]) {
        mockMessages[panelName] = { whatsapp: [], sms: [] };
    }
    if (!mockMessages[panelName][messageType]) {
        mockMessages[panelName][messageType] = [];
    }
    mockMessages[panelName][messageType].push({
        type: 'sent',
        text: messageText,
        time: timeString
    });

    // Clear input
    messageInput.value = '';

    // Scroll to bottom
    messageHistory.scrollTop = messageHistory.scrollHeight;

    // Focus back on input
    messageInput.focus();

    // Simulate a response after 2 seconds (for demo purposes)
    setTimeout(() => {
        simulateResponse(panelName, messageType);
    }, 2000);
}

// Simulate a response from passenger (for demo)
function simulateResponse(name, type) {
    const messageHistory = document.getElementById('messageHistory');
    const panelName = document.getElementById('panelName').textContent;

    // Only simulate if panel is still open for the same person
    if (panelName !== name) {
        return;
    }

    const responses = [
        'Thank you!',
        'Got it, thanks!',
        'Sounds good!',
        'Perfect, see you soon!',
        'Thanks for the update!'
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const messageItem = document.createElement('div');
    messageItem.className = 'message-item received';

    const now = new Date();
    const timeString = now.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    messageItem.innerHTML = `
        <div class="message-bubble">${escapeHtml(randomResponse)}</div>
        <div class="message-time">${timeString}</div>
    `;

    messageHistory.appendChild(messageItem);

    // Store response in mock data
    mockMessages[name][type].push({
        type: 'received',
        text: randomResponse,
        time: timeString
    });

    // Scroll to bottom
    messageHistory.scrollTop = messageHistory.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle Enter key in message input
document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('messageInput');

    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    // Close panel on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMessagePanel();
        }
    });
});
