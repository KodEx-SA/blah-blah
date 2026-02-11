// Floating Hearts Background
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '♥';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    const colors = ['#2E7D32', '#87A96B', '#5F7161', '#6B8E23'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    document.getElementById('heartsContainer').appendChild(heart);
    
    setTimeout(() => heart.remove(), 15000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 800);

// Initial hearts
for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingHeart, i * 200);
}

// Interactive Hearts on Click
document.addEventListener('click', (e) => {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.textContent = '♥';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.color = ['#2E7D32', '#87A96B', '#5F7161'][Math.floor(Math.random() * 3)];
    
    document.getElementById('interactiveHearts').appendChild(heart);
    
    setTimeout(() => heart.remove(), 2000);
});

// Countdown Timer
function updateCountdown() {
    const valentine = new Date('2026-02-14T00:00:00');
    const now = new Date();
    const diff = valentine - now;

    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    } else {
        document.getElementById('countdown').innerHTML = '<h2 style="font-size: 2rem; color: #2E7D32;">Happy Valentine\'s Day! ♥</h2>';
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Love Letter Generator
const loveLetters = [
    "My dearest, every moment with you feels like a beautiful dream. Your smile lights up my world, and your laughter is the melody my heart dances to. I am endlessly grateful for your love.",
    
    "To the one who holds my heart, you are my sunshine on cloudy days, my comfort in times of need, and my greatest adventure. Loving you is the best decision I've ever made.",
    
    "Darling, words cannot express the depth of my feelings for you. You've transformed my life into something magical. Every day with you is a gift I treasure beyond measure.",
    
    "My love, in a world full of chaos, you are my peace. In moments of doubt, you are my certainty. In the journey of life, you are my favorite destination. I love you endlessly.",
    
    "Sweetheart, you've painted my world in the most beautiful colors. Your kindness, warmth, and love have made me the luckiest person alive. Forever grateful to call you mine.",
    
    "To my beloved, you are the poetry my soul has been writing since the day we met. Every heartbeat whispers your name, every breath is a prayer of gratitude for your existence.",
    
    "My precious one, loving you has been the greatest privilege of my life. You've shown me what true happiness feels like, and I promise to cherish you today, tomorrow, and always.",
    
    "Dearest love, you are my safe haven, my inspiration, and my reason to believe in magic. Thank you for being the extraordinary person you are and for choosing to love me.",
];

function generateLetter() {
    const randomLetter = loveLetters[Math.floor(Math.random() * loveLetters.length)];
    const letterElement = document.getElementById('letterText');
    
    letterElement.style.opacity = '0';
    
    setTimeout(() => {
        letterElement.textContent = randomLetter;
        letterElement.style.transition = 'opacity 1s ease-in';
        letterElement.style.opacity = '1';
    }, 300);
}

// Card Maker
function updateCard() {
    const recipientName = document.getElementById('recipientName').value;
    const senderName = document.getElementById('senderName').value;
    
    document.getElementById('cardTo').textContent = recipientName ? `To ${recipientName}` : 'To Someone Special';
    document.getElementById('cardFrom').textContent = senderName ? `With love, ${senderName}` : 'With love';
}

// Love Quotes
const quotes = [
    { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
    { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
    { text: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.", author: "Unknown" },
    { text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.", author: "Dr. Seuss" },
    { text: "Love is a friendship set to music.", author: "Joseph Campbell" },
    { text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.", author: "Maya Angelou" },
    { text: "I love you not only for what you are, but for what I am when I am with you.", author: "Roy Croft" },
    { text: "Love is when the other person's happiness is more important than your own.", author: "H. Jackson Brown Jr." },
    { text: "The greatest happiness of life is the conviction that we are loved; loved for ourselves, or rather, loved in spite of ourselves.", author: "Victor Hugo" },
    { text: "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.", author: "Maya Angelou" },
];

let currentQuoteIndex = 0;

function displayQuote() {
    const quote = quotes[currentQuoteIndex];
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
        quoteText.style.transition = 'opacity 0.5s ease-in';
        quoteAuthor.style.transition = 'opacity 0.5s ease-in';
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

function nextQuote() {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    displayQuote();
}

function previousQuote() {
    currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length;
    displayQuote();
}

// Auto-rotate quotes every 8 seconds
setInterval(nextQuote, 8000);

// Toast Notification Function
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Copy Letter Function
function copyLetter() {
    const letterText = document.getElementById('letterText').textContent;
    
    if (letterText === 'Click the button above to generate a beautiful love letter...') {
        showToast('Please generate a letter first!');
        return;
    }
    
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(letterText)
            .then(() => {
                showToast('Love letter copied! ♥');
            })
            .catch(() => {
                // Fallback if modern API fails
                fallbackCopy(letterText);
            });
    } else {
        // Use fallback for older browsers
        fallbackCopy(letterText);
    }
}

// Fallback copy function
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.width = '1px';
    textarea.style.height = '1px';
    textarea.style.padding = '0';
    textarea.style.border = 'none';
    textarea.style.outline = 'none';
    textarea.style.boxShadow = 'none';
    textarea.style.background = 'transparent';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showToast('Copied! ♥');
        } else {
            showToast('Please copy manually');
        }
    } catch (err) {
        console.error('Copy failed:', err);
        showToast('Please copy manually');
    }
    
    document.body.removeChild(textarea);
}

// Share Letter Function
function shareLetter() {
    const letterText = document.getElementById('letterText').textContent;
    
    if (letterText === 'Click the button above to generate a beautiful love letter...') {
        showToast('Please generate a letter first!');
        return;
    }
    
    const shareData = {
        title: 'Love Notes - A Letter for You',
        text: letterText + '\n\n💚 Created with Love Notes',
    };
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => {
                console.log('Shared successfully');
            })
            .catch((err) => {
                if (err.name !== 'AbortError') {
                    // User didn't cancel, so copy instead
                    copyLetter();
                }
            });
    } else {
        // Fallback to copy
        copyLetter();
    }
}

// Copy Card Function
function copyCard() {
    const cardTo = document.getElementById('cardTo').textContent;
    const cardMessageElement = document.getElementById('cardMessage');
    const cardFrom = document.getElementById('cardFrom').textContent;
    
    // Get text content and preserve line breaks from <br> tags
    const cardMessage = cardMessageElement.innerHTML
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .trim();
    
    const cardText = `${cardTo}\n\n${cardMessage}\n\n${cardFrom}\n\n💚 Created with Love Notes`;
    
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cardText)
            .then(() => {
                showToast('Valentine card copied! ♥');
            })
            .catch(() => {
                // Fallback if modern API fails
                fallbackCopy(cardText);
            });
    } else {
        // Use fallback for older browsers
        fallbackCopy(cardText);
    }
}

// Share Card Function
function shareCard() {
    const cardTo = document.getElementById('cardTo').textContent;
    const cardMessageElement = document.getElementById('cardMessage');
    const cardFrom = document.getElementById('cardFrom').textContent;
    
    // Get text content and preserve line breaks from <br> tags
    const cardMessage = cardMessageElement.innerHTML
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .trim();
    
    const cardText = `${cardTo}\n\n${cardMessage}\n\n${cardFrom}`;
    
    const shareData = {
        title: 'Love Notes - Valentine\'s Card',
        text: cardText + '\n\n💚 Created with Love Notes',
    };
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => {
                console.log('Shared successfully');
            })
            .catch((err) => {
                if (err.name !== 'AbortError') {
                    copyCard(); // Fallback to copy
                }
            });
    } else {
        // Fallback to copy
        copyCard();
    }
}

// Copy Quote Function
function copyQuote() {
    const quoteText = document.getElementById('quoteText').textContent;
    const quoteAuthor = document.getElementById('quoteAuthor').textContent;
    
    const fullQuote = `${quoteText}\n${quoteAuthor}\n\n💚 Shared from Love Notes`;
    
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullQuote)
            .then(() => {
                showToast('Quote copied! ♥');
            })
            .catch(() => {
                // Fallback if modern API fails
                fallbackCopy(fullQuote);
            });
    } else {
        // Use fallback for older browsers
        fallbackCopy(fullQuote);
    }
}

// Share Quote Function
function shareQuote() {
    const quoteText = document.getElementById('quoteText').textContent;
    const quoteAuthor = document.getElementById('quoteAuthor').textContent;
    
    const fullQuote = `${quoteText}\n${quoteAuthor}`;
    
    const shareData = {
        title: 'Love Notes - Beautiful Quote',
        text: fullQuote + '\n\n💚 Shared from Love Notes',
    };
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => {
                console.log('Shared successfully');
            })
            .catch((err) => {
                if (err.name !== 'AbortError') {
                    copyQuote(); // Fallback to copy
                }
            });
    } else {
        // Fallback to copy
        copyQuote();
    }
}

// Smooth scrolling for better mobile experience
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Prevent double-tap zoom on buttons (iOS)
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);