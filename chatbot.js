/**
 * Zerokulabs AI Lead Qualifier Chat Widget
 * Easy integration script for embedding Vercel-hosted chatbot
 */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION - UPDATE THIS!
    // ============================================
    const CONFIG = {
        chatbotUrl: 'https://zerokulabs-chatbot.vercel.app/', // Replace with your Vercel URL
        position: 'right', // 'right' or 'left'
        brandColor: '#667eea', // Customize your brand color
        botName: 'AI Lead Qualifier',
        botStatus: 'Online • We\'re here to help',
        showNotification: true, // Show notification badge after 3 seconds
        notificationDelay: 3000, // milliseconds
    };

    // ============================================
    // STYLES
    // ============================================
    const styles = `
        .zkl-chat-widget-container {
            position: fixed;
            bottom: 20px;
            ${CONFIG.position}: 20px;
            z-index: 9999;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .zkl-chat-bubble {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, ${CONFIG.brandColor} 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            position: relative;
        }

        .zkl-chat-bubble:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
        }

        .zkl-chat-bubble svg {
            width: 30px;
            height: 30px;
            fill: white;
        }

        .zkl-chat-window {
            position: fixed;
            bottom: 100px;
            ${CONFIG.position}: 20px;
            width: 400px;
            height: 600px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
            display: none;
            flex-direction: column;
            overflow: hidden;
            z-index: 9998;
        }

        .zkl-chat-window.zkl-open {
            display: flex;
            animation: zkl-slideUp 0.3s ease;
        }

        @keyframes zkl-slideUp {
            from {
                transform: translateY(20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        .zkl-chat-header {
            background: linear-gradient(135deg, ${CONFIG.brandColor} 0%, #764ba2 100%);
            color: white;
            padding: 16px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .zkl-chat-header h3 {
            margin: 0;
            font-size: 18px;
            font-weight: 600;
        }

        .zkl-chat-header .zkl-status {
            font-size: 12px;
            opacity: 0.9;
            margin-top: 2px;
        }

        .zkl-close-btn {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.2s;
            line-height: 1;
        }

        .zkl-close-btn:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .zkl-chat-iframe {
            flex: 1;
            border: none;
            width: 100%;
            height: 100%;
        }

        .zkl-notification-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            background: #ff4444;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
            animation: zkl-pulse 2s infinite;
        }

        .zkl-notification-badge.zkl-show {
            display: flex;
        }

        @keyframes zkl-pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.1);
            }
        }

        .zkl-chat-loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            display: none;
        }

        .zkl-chat-loading.zkl-show {
            display: block;
        }

        .zkl-spinner {
            border: 3px solid #f3f3f3;
            border-top: 3px solid ${CONFIG.brandColor};
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: zkl-spin 1s linear infinite;
        }

        @keyframes zkl-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
            .zkl-chat-window {
                width: calc(100vw - 40px);
                height: calc(100vh - 140px);
                bottom: 100px;
                ${CONFIG.position}: 20px;
                ${CONFIG.position === 'right' ? 'left: 20px' : 'right: 20px'};
            }
        }
    `;

    // ============================================
    // HTML STRUCTURE
    // ============================================
    const html = `
        <div class="zkl-chat-widget-container" id="zklChatWidget">
            <div class="zkl-chat-bubble" id="zklChatBubble" tabindex="0" role="button" aria-label="Open chat">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                </svg>
                <div class="zkl-notification-badge" id="zklNotificationBadge">1</div>
            </div>

            <div class="zkl-chat-window" id="zklChatWindow">
              
                <div class="zkl-chat-loading" id="zklChatLoading">
                    <div class="zkl-spinner"></div>
                </div>
                <iframe 
                    id="zklChatIframe"
                    class="zkl-chat-iframe" 
                    src=""
                    allow="microphone; camera"
                    loading="lazy"
                    title="AI Lead Qualifier Chat"
                ></iframe>
            </div>
        </div>
    `;

    // ============================================
    // INITIALIZATION
    // ============================================
    function initChatWidget() {
        // Inject styles
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);

        // Inject HTML
        const container = document.createElement('div');
        container.innerHTML = html;
        document.body.appendChild(container);

        // Get elements
        const chatBubble = document.getElementById('zklChatBubble');
        const chatWindow = document.getElementById('zklChatWindow');
        const closeBtn = document.getElementById('zklCloseBtn');
        const chatIframe = document.getElementById('zklChatIframe');
        const chatLoading = document.getElementById('zklChatLoading');
        const notificationBadge = document.getElementById('zklNotificationBadge');

        let isChatOpen = false;
        let isIframeLoaded = false;

        // Toggle chat
        function toggleChat() {
            isChatOpen = !isChatOpen;
            
            if (isChatOpen) {
                chatWindow.classList.add('zkl-open');
                
                if (!isIframeLoaded) {
                    chatLoading.classList.add('zkl-show');
                    chatIframe.src = CONFIG.chatbotUrl;
                    isIframeLoaded = true;
                }
                
                notificationBadge.classList.remove('zkl-show');
            } else {
                chatWindow.classList.remove('zkl-open');
            }
        }

        // Event listeners
        chatBubble.addEventListener('click', toggleChat);
        
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            isChatOpen = false;
            chatWindow.classList.remove('zkl-open');
        });

        chatIframe.addEventListener('load', function() {
            chatLoading.classList.remove('zkl-show');
        });

        // Keyboard support
        chatBubble.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleChat();
            }
        });

        // Show notification badge
        if (CONFIG.showNotification) {
            setTimeout(function() {
                if (!isChatOpen) {
                    notificationBadge.classList.add('zkl-show');
                }
            }, CONFIG.notificationDelay);
        }

        // Close on outside click (optional)
        document.addEventListener('click', function(e) {
            if (isChatOpen && 
                !chatWindow.contains(e.target) && 
                !chatBubble.contains(e.target)) {
                isChatOpen = false;
                chatWindow.classList.remove('zkl-open');
            }
        });

        console.log('Zerokulabs Chat Widget initialized successfully!');
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatWidget);
    } else {
        initChatWidget();
    }

    // Expose public API (optional)
    window.ZerokulabsChat = {
        open: function() {
            document.getElementById('zklChatBubble').click();
        },
        close: function() {
            const chatWindow = document.getElementById('zklChatWindow');
            chatWindow.classList.remove('zkl-open');
        }
    };

})();