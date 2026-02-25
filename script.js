/* ========================================
   BIRTHDAY WEBSITE - SCRIPT
   ======================================== */

// --- Confetti System ---
class ConfettiSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.running = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle() {
        const colors = [
            '#e91e8c', '#ff6eb4', '#7c3aed', '#c084fc',
            '#f59e0b', '#fbbf24', '#6ee7b7', '#818cf8',
            '#f5576c', '#4facfe'
        ];
        return {
            x: Math.random() * this.canvas.width,
            y: -20,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.1,
            drift: (Math.random() - 0.5) * 1.5,
            opacity: 1,
        };
    }

    burst(count = 120) {
        for (let i = 0; i < count; i++) {
            const p = this.createParticle();
            p.x = this.canvas.width / 2 + (Math.random() - 0.5) * 400;
            p.y = this.canvas.height / 2 + (Math.random() - 0.5) * 200;
            p.speed = Math.random() * 5 + 3;
            const angle = Math.random() * Math.PI * 2;
            p.vx = Math.cos(angle) * p.speed * 2;
            p.vy = Math.sin(angle) * p.speed * 2 - 4;
            p.gravity = 0.08;
            p.isBurst = true;
            this.particles.push(p);
        }
        if (!this.running) this.animate();
    }

    rain(duration = 5000) {
        this.running = true;
        const interval = setInterval(() => {
            for (let i = 0; i < 4; i++) {
                this.particles.push(this.createParticle());
            }
        }, 50);
        setTimeout(() => clearInterval(interval), duration);
        this.animate();
    }

    animate() {
        this.running = true;
        const loop = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.particles = this.particles.filter(p => {
                if (p.isBurst) {
                    p.x += p.vx;
                    p.vy += p.gravity;
                    p.y += p.vy;
                    p.opacity -= 0.008;
                } else {
                    p.y += p.speed;
                    p.x += p.drift;
                    p.opacity -= 0.003;
                }
                p.angle += p.rotSpeed;

                if (p.opacity <= 0 || p.y > this.canvas.height + 20) return false;

                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.angle);
                this.ctx.globalAlpha = Math.max(0, p.opacity);
                this.ctx.fillStyle = p.color;
                this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                this.ctx.restore();
                return true;
            });

            if (this.particles.length > 0) {
                requestAnimationFrame(loop);
            } else {
                this.running = false;
            }
        };
        loop();
    }
}

// --- Sparkles ---
function createSparkles() {
    const container = document.getElementById('sparkle-container');
    if (!container) return;
    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 3}s`;
        sparkle.style.animationDuration = `${1.5 + Math.random() * 2}s`;
        container.appendChild(sparkle);
    }
}

// --- Floating Emojis ---
function createFloatingEmojis() {
    const container = document.getElementById('floating-elements');
    if (!container) return;
    const emojis = ['🎈', '🎀', '🌸', '💖', '🎊', '🎁', '🦋', '🌺', '💐', '🍰'];

    function addEmoji() {
        const emoji = document.createElement('div');
        emoji.className = 'float-emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = `${Math.random() * 100}%`;
        emoji.style.animationDuration = `${10 + Math.random() * 15}s`;
        emoji.style.animationDelay = `${Math.random() * 5}s`;
        emoji.style.fontSize = `${1 + Math.random() * 1.5}rem`;
        container.appendChild(emoji);

        setTimeout(() => emoji.remove(), 25000);
    }

    // Initial batch
    for (let i = 0; i < 12; i++) {
        setTimeout(addEmoji, i * 400);
    }
    // Continuous
    setInterval(addEmoji, 2500);
}

// --- Floating Hearts in Footer ---
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💜', '🩷'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.bottom = '0';
        heart.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }, 800);
}

// --- Scroll Reveal ---
function setupScrollReveal() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.15 }
    );

    // Observe elements
    const targets = [
        '#cake-image',
        '#message-card',
        '.wish-card',
    ];

    targets.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => observer.observe(el));
    });
}

// --- Entrance Animation ---
function setupEntrance() {
    const overlay = document.getElementById('entrance-overlay');
    const giftBox = document.getElementById('gift-box');
    const giftLid = document.getElementById('gift-lid');
    const mainContent = document.getElementById('main-content');
    const canvas = document.getElementById('confetti-canvas');
    const confetti = new ConfettiSystem(canvas);

    let opened = false;

    giftBox.addEventListener('click', () => {
        if (opened) return;
        opened = true;

        // Open lid
        giftLid.classList.add('open');

        // Burst confetti
        setTimeout(() => confetti.burst(150), 400);

        // Hide overlay
        setTimeout(() => {
            overlay.classList.add('hidden');
            mainContent.classList.add('visible');

            // Start rain confetti
            setTimeout(() => confetti.rain(6000), 500);
        }, 1000);
    });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    setupEntrance();
    createSparkles();
    createFloatingEmojis();
    createFloatingHearts();
    setupScrollReveal();
});
