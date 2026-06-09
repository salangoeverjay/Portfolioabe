// ===== ANIMATED STARFIELD =====
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
let width, height;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initStars();
}

function initStars() {
    stars = [];
    const starCount = Math.floor((width * height) / 4500);
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            z: Math.random() * 1.5 + 0.3,
            size: Math.random() * 1.8 + 0.2,
            opacity: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            color: pickStarColor()
        });
    }
}

function pickStarColor() {
    const colors = ['#FFFFFF', '#E0E0FF', '#FFD9F0', '#D9F0FF', '#FFFFE0'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function drawStars() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0) {
            star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Parallax drift
        star.y += star.z * 0.15;
        if (star.y > height) {
            star.y = 0;
            star.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = Math.abs(star.opacity);

        // Glow for bigger stars
        if (star.size > 1.2) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = star.color;
        } else {
            ctx.shadowBlur = 0;
        }

        ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(drawStars);
}

resizeCanvas();
drawStars();
window.addEventListener('resize', resizeCanvas);

// ===== TYPED TEXT ANIMATION =====
const typedEl = document.getElementById('typed-text');
const phrases = [
    'Web Developer',
    'UI/UX Designer',
    'Creative Coder',
    'Digital Explorer',
    'Cosmic Designer'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500;
    }

    setTimeout(typeText, typingSpeed);
}
typeText();

// ===== SCROLL REVEAL ANIMATIONS =====
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ===== STAT COUNTER ANIMATION =====
const statNumbers = document.querySelectorAll('.stat-number');
let countersAnimated = false;

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            statNumbers.forEach(stat => {
                const target = +stat.dataset.target;
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target + '+';
                    }
                };
                updateCounter();
            });
        }
    });
}, { threshold: 0.3 });

const aboutSection = document.querySelector('.about');
if (aboutSection) counterObserver.observe(aboutSection);

// ===== SKILL BAR ANIMATION =====
const skillBars = document.querySelectorAll('.skill-bar-fill');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            skillsAnimated = true;
            skillBars.forEach((bar, i) => {
                setTimeout(() => {
                    bar.style.width = bar.dataset.progress + '%';
                }, i * 150);
            });
        }
    });
}, { threshold: 0.3 });

const skillsBlock = document.querySelector('.skills');
if (skillsBlock) skillObserver.observe(skillsBlock);

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 0';
        navbar.style.background = 'rgba(5, 7, 20, 0.9)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.background = 'rgba(5, 7, 20, 0.7)';
    }

    // Active nav link
    const sections = document.querySelectorAll('section');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== MOBILE MENU =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button');
    const originalContent = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>Launching...</span> <i class="fas fa-rocket"></i>';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
        contactForm.reset();

        setTimeout(() => {
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
        }, 2500);
    }, 1500);
});

// ===== PARALLAX MOUSE MOVE =====
const planets = document.querySelectorAll('.planet');
const nebulas = document.querySelectorAll('.nebula');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    planets.forEach((planet, i) => {
        const speed = (i + 1) * 8;
        planet.style.transform += ` translate(${x * speed}px, ${y * speed}px)`;
    });

    nebulas.forEach((nebula, i) => {
        const speed = (i + 1) * 15;
        nebula.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// ===== CREATE RANDOM TWINKLING STARS =====
function createTwinklingStars() {
    const cosmicBg = document.querySelector('.cosmic-bg');
    for (let i = 0; i < 40; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            box-shadow: 0 0 ${Math.random() * 6 + 2}px white;
            animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        cosmicBg.appendChild(star);
    }

    // Inject the twinkle keyframe
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.2; transform: scale(0.8); }
            50% { opacity: 1; transform: scale(1.3); }
        }
    `;
    document.head.appendChild(style);
}
createTwinklingStars();

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

console.log('%c Welcome to my Cosmic Portfolio! ', 'background: linear-gradient(135deg, #7B2CBF, #00D9FF); color: white; padding: 10px 20px; font-size: 16px; border-radius: 8px;');
