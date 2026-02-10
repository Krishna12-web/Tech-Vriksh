// ================================
// TECH VRIKSH - INTERACTIVE FEATURES
// Smooth Animations & Dynamic Content
// ================================

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavbar();
    initParticles();
    initAnimatedCounters();
    initTestimonials();
    initTestimonialSubmission();
    initGalleryFilters();
    initScrollToTop();
    initAOS();
    initEventCountdowns();
    initFormHandlers();
    initFloatingActionButton();
    initScrollProgress();
    initAdvancedAnimations();
    initThemeToggle();
    initNewsletterForm();
    initDropdownMenus();
});

// ========== PRELOADER ==========
function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 1500);
    });
}

// ========== NAVBAR FUNCTIONALITY ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========== SMOOTH SCROLL ==========
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========== PARTICLE ANIMATION ==========
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(0, 102, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Connect nearby particles
        particles.forEach((particle1, i) => {
            particles.slice(i + 1).forEach(particle2 => {
                const dx = particle1.x - particle2.x;
                const dy = particle1.y - particle2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.strokeStyle = `rgba(0, 102, 255, ${0.2 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particle1.x, particle1.y);
                    ctx.lineTo(particle2.x, particle2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ========== ANIMATED COUNTERS ==========
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed
    let animated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };

        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => animateCounter(counter));
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// ========== EVENT COUNTDOWNS ==========
function initEventCountdowns() {
    const countdowns = document.querySelectorAll('.event-countdown');

    countdowns.forEach((countdown, index) => {
        const dateStr = countdown.getAttribute('data-date');
        if (!dateStr) return;

        const eventDate = new Date(dateStr).getTime();
        const countdownId = index + 1;

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                countdown.innerHTML = '<span class="countdown-item"><strong>Event Started!</strong></span>';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysEl = document.getElementById(`days-${countdownId}`);
            const hoursEl = document.getElementById(`hours-${countdownId}`);
            const minsEl = document.getElementById(`mins-${countdownId}`);

            if (daysEl) daysEl.textContent = days;
            if (hoursEl) hoursEl.textContent = hours;
            if (minsEl) minsEl.textContent = minutes;
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);
    });
}

// ========== TESTIMONIALS SLIDER ==========
function initTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    
    // Display all testimonials (no carousel)
    testimonials.forEach(testimonial => {
        testimonial.style.display = 'block';
    });
}

// ========== GALLERY FILTERS ==========
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter items
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ========== EVENT TABS ==========
const tabButtons = document.querySelectorAll('.tab-btn');
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Here you would typically load different content
        const tab = button.getAttribute('data-tab');
        console.log(`Loading ${tab} events...`);
    });
});

// ========== FLOATING ACTION BUTTON ==========
function initFloatingActionButton() {
    const fabMain = document.getElementById('fabMain');
    const fabMenu = document.getElementById('fabMenu');
    const fabContainer = document.getElementById('fabContainer');
    
    if (!fabMain || !fabMenu) return;
    
    fabMain.addEventListener('click', (e) => {
        e.stopPropagation();
        fabMain.classList.toggle('active');
        fabMenu.classList.toggle('active');
    });
    
    document.addEventListener('click', (e) => {
        if (!fabContainer.contains(e.target)) {
            fabMain.classList.remove('active');
            fabMenu.classList.remove('active');
        }
    });
    
    // Show/hide based on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            fabContainer.style.opacity = '1';
            fabContainer.style.visibility = 'visible';
        } else {
            fabContainer.style.opacity = '0';
            fabContainer.style.visibility = 'hidden';
        }
    });
}

// ========== SCROLL PROGRESS ==========
function initScrollProgress() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        navbar.style.setProperty('--scroll-progress', scrolled + '%');
    });
}

// ========== ADVANCED ANIMATIONS ==========
function initAdvancedAnimations() {
    // Add stagger animation to cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                staggerObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.stat-card, .event-card, .team-card, .resource-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        staggerObserver.observe(card);
    });
    
    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        document.querySelectorAll('.section-title').forEach(title => {
            const speed = 0.5;
            title.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });
}

// ========== SCROLL TO TOP ==========
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn?.classList.add('visible');
        } else {
            scrollBtn?.classList.remove('visible');
        }
    });

    scrollBtn?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== AOS (Animate On Scroll) ==========
function initAOS() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(element => {
        element.style.opacity = '0';
        
        const effect = element.getAttribute('data-aos');
        
        switch(effect) {
            case 'fade-up':
                element.style.transform = 'translateY(50px)';
                break;
            case 'fade-down':
                element.style.transform = 'translateY(-50px)';
                break;
            case 'fade-left':
                element.style.transform = 'translateX(50px)';
                break;
            case 'fade-right':
                element.style.transform = 'translateX(-50px)';
                break;
            case 'zoom-in':
                element.style.transform = 'scale(0.9)';
                break;
        }
        
        element.style.transition = 'all 0.6s ease';
        observer.observe(element);
    });
}

// ========== FORM HANDLERS ==========
async function initFormHandlers() {
    // --- REPLACE THIS URL with your Backend Dev Tunnel URL ---
    const BACKEND_URL = "http://localhost:5000"; 

    // 1. Contact Form
    const contactForm = document.querySelector('.contact-form');
    contactForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch(`${BACKEND_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                showNotification('Message sent to backend successfully!', 'success');
                contactForm.reset();
            } else {
                showNotification('Server error. Please try again.', 'error');
            }
        } catch (error) {
            showNotification('Could not connect to the server.', 'error');
        }
    });

    // 2. Sponsor Form
    const sponsorForm = document.querySelector('.sponsor-form');
    sponsorForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(sponsorForm);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch(`${BACKEND_URL}/api/sponsor`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                showNotification('Sponsorship inquiry sent!', 'success');
                sponsorForm.reset();
            }
        } catch (error) {
            showNotification('Connection failed.', 'error');
        }
    });

    // 3. Newsletter Form
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;

            try {
                const response = await fetch(`${BACKEND_URL}/api/newsletter`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email })
                });

                if (response.ok) {
                    showNotification('Subscribed to newsletter!', 'success');
                    form.reset();
                }
            } catch (error) {
                showNotification('Subscription failed.', 'error');
            }
        });
    });
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        backgroundColor: type === 'success' ? '#00C292' : '#0066FF',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '1rem',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        minWidth: '300px',
        maxWidth: '400px'
    });

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
    }
    
    .notification-content i {
        font-size: 1.5rem;
    }
`;
document.head.appendChild(style);

// ========== LIGHTBOX FOR GALLERY ==========
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
                <div class="lightbox-caption">
                    ${item.querySelector('.gallery-overlay').innerHTML}
                </div>
            </div>
        `;
        
        Object.assign(lightbox.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            zIndex: '10000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease'
        });
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.onclick = () => {
            lightbox.remove();
            document.body.style.overflow = '';
        };
        
        lightbox.onclick = (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
                document.body.style.overflow = '';
            }
        };
    });
});

// Add lightbox styles
const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    }
    
    .lightbox-content img {
        max-width: 100%;
        max-height: 80vh;
        border-radius: 1rem;
        box-shadow: 0 20px 80px rgba(0, 0, 0, 0.5);
    }
    
    .lightbox-close {
        position: absolute;
        top: -50px;
        right: 0;
        font-size: 3rem;
        color: white;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .lightbox-close:hover {
        transform: scale(1.2);
    }
    
    .lightbox-caption {
        margin-top: 1rem;
        color: white;
    }
    
    .lightbox-caption h4,
    .lightbox-caption p {
        color: white;
    }
`;
document.head.appendChild(lightboxStyle);

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const parallaxElements = document.querySelectorAll('.gradient-orb');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ========== SMOOTH SCROLL FOR ALL LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========== CONSOLE MESSAGE ==========
console.log('%c🌱 Tech Vriksh ', 'color: #0066FF; font-size: 24px; font-weight: bold;');
console.log('%cEmpowering Innovators | Built with ❤️ by Tech Vriksh Community', 'color: #00C292; font-size: 14px;');
console.log('%cInterested in joining our team? Visit techvriksh.com/join', 'color: #718096; font-size: 12px;');

// ========== PERFORMANCE OPTIMIZATION ==========
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== ACCESSIBILITY ENHANCEMENTS ==========
// Keyboard navigation for cards
document.querySelectorAll('.event-card, .team-card, .gallery-item').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            card.click();
        }
    });
});

// Focus visible for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid #0066FF !important;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ========== EXPORT FUNCTIONS ==========
window.scrollToSection = scrollToSection;

// ========== THEME TOGGLE ==========
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    const stored = localStorage.getItem('tv-theme');
    if (stored === 'light') {
        document.body.classList.add('theme-light');
        toggle.setAttribute('aria-pressed', 'true');
        toggle.setAttribute('aria-label', 'Activate dark mode');
        toggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    toggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('theme-light');
        if (isLight) {
            localStorage.setItem('tv-theme', 'light');
            toggle.setAttribute('aria-pressed', 'true');
            toggle.setAttribute('aria-label', 'Activate dark mode');
            toggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            localStorage.setItem('tv-theme', 'dark');
            toggle.setAttribute('aria-pressed', 'false');
            toggle.setAttribute('aria-label', 'Activate light mode');
            toggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ========== TESTIMONIAL SUBMISSION & DISPLAY ==========
function initTestimonialSubmission() {
    const form = document.getElementById('testimonialForm');
    const messageDiv = document.getElementById('testimonialMessage');
    
    if (!form) return;
    
    // Display existing testimonials on page load
    displayCommunityTestimonials();
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('testi-name').value;
        const title = document.getElementById('testi-title').value;
        const text = document.getElementById('testi-text').value;
        const email = document.getElementById('testi-email').value;
        const rating = document.getElementById('testi-rating').value;
        
        // Validate
        if (!name || !title || !text || !email || !rating) {
            showMessage('Please fill all fields', 'error');
            return;
        }
        
        // Create testimonial object
        const testimonial = {
            name,
            title,
            text,
            email,
            rating: parseInt(rating),
            timestamp: new Date().toISOString()
        };
        
        // Store in localStorage
        let testimonials = JSON.parse(localStorage.getItem('tv-testimonials') || '[]');
        testimonials.push(testimonial);
        localStorage.setItem('tv-testimonials', JSON.stringify(testimonials));
        
        // Show success message
        showMessage('Thank you! Your testimonial has been submitted successfully!', 'success');
        
        // Reset form
        form.reset();
        
        // Refresh the display
        displayCommunityTestimonials();
        
        // Hide message after 3 seconds
        setTimeout(() => {
            messageDiv.classList.remove('success');
        }, 3000);
    });
    
    function showMessage(msg, type) {
        messageDiv.textContent = msg;
        messageDiv.className = `form-message ${type}`;
    }
}

function displayCommunityTestimonials() {
    const container = document.getElementById('communityTestimonialsContainer');
    if (!container) return;
    
    let testimonials = JSON.parse(localStorage.getItem('tv-testimonials') || '[]');
    
    if (testimonials.length === 0) {
        return;
    }
    
    // Sort by timestamp (newest first)
    testimonials.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Generate star HTML based on rating
    const generateStars = (rating) => {
        return Array(5).fill(0).map((_, i) => 
            `<i class="fas fa-star" style="${i < rating ? '' : 'opacity: 0.3;'}"></i>`
        ).join('');
    };
    
    container.innerHTML = testimonials.map(testi => `
        <div class="testimonial-card">
            <div class="testimonial-stars">
                ${generateStars(testi.rating)}
            </div>
            <p class="testimonial-text">"${testi.text}"</p>
            <div class="testimonial-author">
                <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, #0066FF 0%, #00C292 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">
                    ${testi.name.charAt(0)}
                </div>
                <div>
                    <p class="author-name"><strong>${testi.name}</strong></p>
                    <p>${testi.title}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// ========== EVENT CALENDAR EXPORT ==========
function createICalEvent(title, date, description, location) {
    const startDate = new Date(date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDate = new Date(new Date(date).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    return `BEGIN:VEVENT
DTSTART:${startDate}
DTEND:${endDate}
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
UID:${Math.random()}@techvriksh.tech
END:VEVENT`;
}

window.exportToiCal = function() {
    const events = [
        { title: 'AI/ML Hackathon 2025', date: '2025-12-15', description: 'Build innovative AI solutions', location: 'Virtual' },
        { title: 'Cloud Computing Workshop', date: '2025-12-01', description: 'Master AWS, Azure, GCP', location: 'Bangalore' },
        { title: 'Web3 & Blockchain Summit', date: '2025-12-20', description: 'Explore decentralized future', location: 'Mumbai' }
    ];
    
    let iCal = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Tech Vriksh//Events//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Tech Vriksh Events
X-WR-TIMEZONE:Asia/Kolkata
`;
    
    events.forEach(event => {
        iCal += createICalEvent(event.title, event.date, event.description, event.location);
    });
    
    iCal += `END:VCALENDAR`;
    
    const blob = new Blob([iCal], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'techvriksh-events.ics';
    link.click();
};

window.exportToGoogleCalendar = function() {
    const event = {
        title: 'Tech Vriksh Events',
        date: '20251215',
        location: 'Multiple Locations'
    };
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/u/0/r/eventedit?text=${encodeURIComponent(event.title)}&dates=${event.date}T090000/${event.date}T110000&location=${encodeURIComponent(event.location)}`;
    window.open(googleCalendarUrl, '_blank');
};

window.downloadEventsList = function() {
    const events = [
        { title: 'AI/ML Hackathon 2025', date: '2025-12-15', time: '09:00', location: 'Virtual' },
        { title: 'Cloud Computing Workshop', date: '2025-12-01', time: '10:00', location: 'Bangalore' },
        { title: 'Web3 & Blockchain Summit', date: '2025-12-20', time: '10:00', location: 'Mumbai' }
    ];
    
    let csv = 'Event Title,Date,Time,Location\n';
    events.forEach(e => {
        csv += `"${e.title}","${e.date}","${e.time}","${e.location}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'techvriksh-events.csv';
    link.click();
};

// ========== NEWSLETTER FORM HANDLING ==========
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        // Store newsletter subscription
        let subscribers = JSON.parse(localStorage.getItem('tv-newsletter') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('tv-newsletter', JSON.stringify(subscribers));
        }
        
        // Reset form
        form.reset();
        
        // Show success feedback
        const btn = form.querySelector('button');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
        }, 2000);
    });
}

// ========== ENHANCED NAVBAR DROPDOWN ==========
function initDropdownMenus() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (!toggle || !menu) return;
        
        // Handle clicks on dropdown items
        menu.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', (e) => {
                // Close mobile menu if open
                const hamburger = document.getElementById('hamburger');
                const navLinks = document.getElementById('navLinks');
                if (hamburger && navLinks) {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
    });
}
