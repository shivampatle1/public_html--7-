// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Testimonial Slider - 3 Cards at a time
const testimonialGroups = document.querySelectorAll('.testimonial-group');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
const prevBtn = document.querySelector('.testimonial-nav-btn.prev-btn');
const nextBtn = document.querySelector('.testimonial-nav-btn.next-btn');
let currentGroup = 0;
let testimonialInterval;

function showGroup(n) {
    // Hide all groups
    testimonialGroups.forEach(group => {
        group.classList.remove('active');
    });
    
    // Remove active class from all dots
    testimonialDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show the selected group and activate corresponding dot
    if (testimonialGroups[n] && testimonialDots[n]) {
        testimonialGroups[n].classList.add('active');
        testimonialDots[n].classList.add('active');
        currentGroup = n;
    }
    
    // Update button states
    if (prevBtn && nextBtn) {
        prevBtn.disabled = currentGroup === 0;
        nextBtn.disabled = currentGroup === testimonialGroups.length - 1;
    }
}

// Previous button
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentGroup > 0) {
            showGroup(currentGroup - 1);
            clearInterval(testimonialInterval);
            testimonialInterval = setInterval(autoSlideTestimonials, 6000);
        }
    });
}

// Next button
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentGroup < testimonialGroups.length - 1) {
            showGroup(currentGroup + 1);
            clearInterval(testimonialInterval);
            testimonialInterval = setInterval(autoSlideTestimonials, 6000);
        }
    });
}

// Add click event to dots
testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showGroup(index);
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(autoSlideTestimonials, 6000);
    });
});

// Auto slide testimonials
function autoSlideTestimonials() {
    if (testimonialGroups.length > 0) {
        currentGroup = (currentGroup + 1) % testimonialGroups.length;
        showGroup(currentGroup);
    }
}

// Start auto-slide if testimonials exist
if (testimonialGroups.length > 0) {
    showGroup(0); // Initialize first group
    testimonialInterval = setInterval(autoSlideTestimonials, 6000);
}

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add animation to button
        const submitBtn = this.querySelector('button[type="submit"]');
        submitBtn.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            submitBtn.style.transform = '';
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        }, 200);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll indicator click handler
const scrollIndicator = document.querySelector('.hero-scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            const headerHeight = header ? header.offsetHeight : 80;
            const targetPosition = aboutSection.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
    scrollIndicator.style.cursor = 'pointer';
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));
    
    // Add animation classes to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
    
    // Add animation classes to team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Add animation to stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 300);
    });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statNumber = entry.target.querySelector('h3');
            if (statNumber) {
                const text = statNumber.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(number)) {
                    statNumber.textContent = '0';
                    animateCounter(statNumber, number);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    statsObserver.observe(item);
});

// Enhanced Parallax and Interactive effects for hero section
const hero = document.querySelector('.hero');
const heroOrbs = document.querySelectorAll('.hero-gradient-orb');
const heroParticles = document.querySelectorAll('.particle');

// Mouse parallax effect for hero orbs
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { width, height } = hero.getBoundingClientRect();
        const xPos = (clientX / width - 0.5) * 50;
        const yPos = (clientY / height - 0.5) * 50;
        
        heroOrbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.3;
            orb.style.transform = `translate(${xPos * speed}px, ${yPos * speed}px)`;
        });
    });
    
    // Scroll parallax for hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < hero.offsetHeight) {
            const parallaxSpeed = 0.3;
            hero.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
        }
    });
    
    // Animate particles on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll < hero.offsetHeight && currentScroll !== lastScroll) {
            heroParticles.forEach((particle, index) => {
                const delay = index * 0.1;
                setTimeout(() => {
                    particle.style.animationPlayState = 'running';
                }, delay);
            });
        }
        lastScroll = currentScroll;
    });
}

// WhatsApp button functionality
const whatsappButton = document.querySelector('.whatsapp-button');
if (whatsappButton) {
    whatsappButton.addEventListener('click', () => {
        // Replace with your WhatsApp number (format: country code + number without + or 0)
        const phoneNumber = '919876543210'; // Example: 91 for India, followed by number
        const message = encodeURIComponent('Hello! I would like to know more about Nexlino services.');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    });
}

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add smooth fade-in on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add typing effect to hero text (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Optional: Uncomment to enable typing effect on hero heading
// const heroHeading = document.querySelector('.hero h1');
// if (heroHeading) {
//     const originalText = heroHeading.textContent;
//     typeWriter(heroHeading, originalText, 50);
// }

// Handle client logo image errors
function handleImageError(img) {
    img.style.display = 'none';
    const span = img.nextElementSibling;
    if (span && span.tagName === 'SPAN') {
        span.style.display = 'flex';
    }
}

// Initialize client logos - show text if image doesn't exist
document.addEventListener('DOMContentLoaded', () => {
    const clientLogos = document.querySelectorAll('.client-logo');
    clientLogos.forEach(logo => {
        const img = logo.querySelector('img');
        const span = logo.querySelector('span');
        
        if (img) {
            // Check if image loaded successfully
            img.addEventListener('error', () => {
                img.style.display = 'none';
                if (span) {
                    span.style.display = 'flex';
                }
            });
            
            // If image loads successfully, hide span
            img.addEventListener('load', () => {
                if (span) {
                    span.style.display = 'none';
                }
            });
            
            // Check if image already failed to load
            if (!img.complete || img.naturalHeight === 0) {
                // Image might have failed, show text as fallback
                setTimeout(() => {
                    if (!img.complete || img.naturalHeight === 0) {
                        img.style.display = 'none';
                        if (span) {
                            span.style.display = 'flex';
                        }
                    }
                }, 100);
            } else {
                // Image loaded successfully
                if (span) {
                    span.style.display = 'none';
                }
            }
        } else {
            // No image, show text
            if (span) {
                span.style.display = 'flex';
            }
        }
    });
});

