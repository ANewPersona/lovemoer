// DOM Elements
const envelopeContainer = document.getElementById('envelopeContainer');
const envelope = document.querySelector('.envelope');
const letterContainer = document.getElementById('letterContainer');
const musicControl = document.getElementById('musicControl');
const playBtn = document.getElementById('playBtn');
const bgMusic = document.getElementById('bgMusic');
const giftBox = document.getElementById('giftBox');
const giftMessage = document.getElementById('giftMessage');
const floatingHearts = document.getElementById('floatingHearts');

let isMusicPlaying = false;
let isOpened = false;

// Music Control
playBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
});

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        playBtn.textContent = '🎵 Play Music';
    } else {
        bgMusic.play().catch(err => {
            console.log('Audio playback failed:', err);
        });
        playBtn.textContent = '⏸ Pause Music';
    }
    isMusicPlaying = !isMusicPlaying;
}

// Open Envelope
envelopeContainer.addEventListener('click', () => {
    if (!isOpened) {
        isOpened = true;
        
        // Open envelope animation
        envelope.classList.add('open');
        
        // Start music if not already playing
        if (!isMusicPlaying) {
            toggleMusic();
        }
        
        // Hide envelope after animation
        setTimeout(() => {
            envelopeContainer.classList.add('hidden');
            letterContainer.classList.add('show');
            
            // Start floating hearts
            createFloatingHearts();
            
            // Scroll to top of letter
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 800);
    }
});

// Gift Box Interaction
giftBox.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (!giftBox.classList.contains('opened')) {
        giftBox.classList.add('opened');
        
        setTimeout(() => {
            giftMessage.style.display = 'block';
            createHeartExplosion();
        }, 300);
    }
});

// Create Floating Hearts Background
function createFloatingHearts() {
    const hearts = ['💕', '💖', '💗', '💓', '💞', '💘', '❤️', '🩷'];
    
    // Create hearts periodically
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        floatingHearts.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 15000);
    }, 800);
}

// Heart Explosion on Gift Open
function createHeartExplosion() {
    const hearts = ['💕', '💖', '💗', '💓', '💞', '💘', '❤️', '🩷', '✨', '🌟'];
    const rect = giftBox.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.position = 'fixed';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.zIndex = '100';
            
            // Random direction
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 100 + 50;
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity;
            
            heart.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            });
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 1500);
        }, i * 50);
    }
}

// Smooth scroll animations for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections when letter is shown
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add subtle parallax effect to timeline items
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        const speed = 0.1 + (index * 0.02);
        item.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Touch-friendly interactions for mobile
if ('ontouchstart' in window) {
    // Add touch feedback
    document.querySelectorAll('.moment-card, .photo-frame, .heart-item').forEach(el => {
        el.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        el.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Console message for developers
console.log('%c Made with 💕 for someone special ', 'background: #ec4899; color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
