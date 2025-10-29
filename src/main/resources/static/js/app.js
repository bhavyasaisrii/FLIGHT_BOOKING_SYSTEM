// SkyBook Flight Booking - Main JavaScript

// Utility Functions
const SkyBook = {
    // Format currency
    formatCurrency: function(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    },

    // Format date
    formatDate: function(date) {
        return new Intl.DateTimeFormat('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(new Date(date));
    },

    // Format time
    formatTime: function(date) {
        return new Intl.DateTimeFormat('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).format(new Date(date));
    },

    // Show toast notification
    showToast: function(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // AJAX helper
    ajax: async function(url, options = {}) {
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('AJAX Error:', error);
            this.showToast('An error occurred. Please try again.', 'error');
            throw error;
        }
    },

    // Search flights
    searchFlights: async function(params) {
        const response = await this.ajax('/api/flights/search', {
            method: 'POST',
            body: JSON.stringify(params)
        });
        return response;
    },

    // Get alternative dates
    getAlternativeDates: async function(departureDate) {
        const response = await this.ajax(`/api/flights/alternative-dates?departureDate=${departureDate}`);
        return response;
    },

    // Chat with AI
    chatWithAI: async function(message, language = 'EN', context = null) {
        const response = await this.ajax('/api/ai/chat', {
            method: 'POST',
            body: JSON.stringify({ message, language, context })
        });
        return response;
    },

    // Initialize date inputs with min date
    initDateInputs: function() {
        const today = new Date().toISOString().split('T')[0];
        const dateInputs = document.querySelectorAll('input[type="date"]');
        dateInputs.forEach(input => {
            if (!input.hasAttribute('min')) {
                input.setAttribute('min', today);
            }
        });
    },

    // Initialize flight search form
    initFlightSearchForm: function() {
        const form = document.querySelector('#flightSearchForm');
        if (!form) return;

        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const params = {
                origin: formData.get('origin'),
                destination: formData.get('destination'),
                departureDate: formData.get('departureDate'),
                returnDate: formData.get('returnDate'),
                passengers: parseInt(formData.get('passengers')),
                travelClass: formData.get('travelClass')
            };

            try {
                const flights = await SkyBook.searchFlights(params);
                // Handle the response - could redirect or update DOM
                SkyBook.showToast(`Found ${flights.length} flights!`, 'success');
            } catch (error) {
                console.error('Search failed:', error);
            }
        });
    },

    // Initialize AI chat
    initAIChat: function() {
        const chatButton = document.querySelector('#aiChatButton');
        const chatModal = document.querySelector('#aiChatModal');
        const chatInput = document.querySelector('#aiChatInput');
        const chatMessages = document.querySelector('#aiChatMessages');

        if (!chatButton || !chatModal) return;

        chatButton.addEventListener('click', () => {
            chatModal.classList.remove('hidden');
        });

        chatInput?.addEventListener('keypress', async (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                const message = chatInput.value.trim();
                if (!message) return;

                // Add user message to chat
                const userMsg = document.createElement('div');
                userMsg.className = 'chat-message user';
                userMsg.textContent = message;
                chatMessages.appendChild(userMsg);

                chatInput.value = '';

                // Get AI response
                try {
                    const response = await SkyBook.chatWithAI(message);
                    const aiMsg = document.createElement('div');
                    aiMsg.className = 'chat-message ai';
                    aiMsg.textContent = response.response;
                    chatMessages.appendChild(aiMsg);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                } catch (error) {
                    console.error('AI chat error:', error);
                }
            }
        });
    },

    // Initialize all features
    init: function() {
        this.initDateInputs();
        this.initFlightSearchForm();
        this.initAIChat();
        console.log('SkyBook initialized ✈️');
    }
};

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => SkyBook.init());
} else {
    SkyBook.init();
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
