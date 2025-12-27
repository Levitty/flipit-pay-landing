// Smooth scrolling for navigation links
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

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Advanced Intersection Observer with stagger animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.classList.add('animate-in');
            }, index * 100);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .step, .security-content');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px) scale(0.95)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
    
    // Animate hero elements on load
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroActions = document.querySelector('.hero-actions');
    
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 1s ease, transform 1s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 100);
    }
    
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroSubtitle.style.transition = 'opacity 1s ease, transform 1s ease';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroActions) {
        heroActions.style.opacity = '0';
        heroActions.style.transform = 'translateY(30px)';
        setTimeout(() => {
            heroActions.style.transition = 'opacity 1s ease, transform 1s ease';
            heroActions.style.opacity = '1';
            heroActions.style.transform = 'translateY(0)';
        }, 500);
    }
});

// Advanced parallax and floating effects
let scrollY = 0;

window.addEventListener('scroll', () => {
    scrollY = window.pageYOffset;
});

function updateParallax() {
    const heroGradient = document.querySelector('.hero-gradient');
    const heroVisual = document.querySelector('.hero-visual');
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    const hero = document.querySelector('.hero');
    
    if (heroGradient) {
        heroGradient.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
    
    if (heroVisual) {
        const heroRect = hero ? hero.getBoundingClientRect() : { top: 0, height: 0 };
        const isVisible = heroRect.top < window.innerHeight && heroRect.bottom > 0;
        
        if (isVisible) {
            heroVisual.style.transform = `translateY(${-50 + scrollY * 0.1}%)`;
            heroVisual.style.opacity = Math.max(0.3, 1 - scrollY / 800);
        }
    }
    
    // Mouse parallax for Stripe cards
    const stripeCards = document.querySelectorAll('.stripe-card');
    if (hero && stripeCards.length > 0) {
        const rect = hero.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const x = (mouseX - centerX) / rect.width;
        const y = (mouseY - centerY) / rect.height;
        
        stripeCards.forEach((card, index) => {
            const scrollOffset = scrollY * (0.1 + index * 0.05);
            const mouseOffsetX = x * (8 + index * 4);
            const mouseOffsetY = y * (8 + index * 4);
            
            card.style.transform = `translate(${mouseOffsetX}px, ${mouseOffsetY + scrollOffset}px)`;
        });
    }
    
    requestAnimationFrame(updateParallax);
}

updateParallax();

// Mouse move tracking for parallax
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Enhanced feature card interactions with cursor tracking
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) / 10;
        const moveY = (y - centerY) / 10;
        
        this.style.transform = `translateY(-12px) scale(1.02) translate(${moveX}px, ${moveY}px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1) translate(0, 0)';
    });
});

// Animate stats counter
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '') +
                                 (element.textContent.includes('B') ? 'B' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '') +
                                 (element.textContent.includes('B') ? 'B' : '');
        }
    };
    
    updateCounter();
};

// Observe stats section and animate counters
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseFloat(text.replace(/[^0-9.]/g, ''));
                if (number && !stat.dataset.animated) {
                    stat.dataset.animated = 'true';
                    animateCounter(stat, number);
                }
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Add mobile menu toggle (for future enhancement)
const navLinks = document.querySelector('.nav-links');
if (window.innerWidth <= 968 && navLinks) {
    // Mobile menu functionality can be added here
}

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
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

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-secondary {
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

// Flow Diagram Interactive Animations
document.addEventListener('DOMContentLoaded', () => {
    const flowComponents = document.querySelectorAll('.flow-component');
    const connectionPaths = document.querySelectorAll('.connection-path');
    
    // Animate components on scroll into view
    const flowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                
                // Activate connection paths
                connectionPaths.forEach((path, index) => {
                    setTimeout(() => {
                        path.style.opacity = '1';
                        path.style.animation = 'dash 3s linear infinite';
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.3 });
    
    const flowDiagram = document.querySelector('.flow-diagram');
    if (flowDiagram) {
        flowObserver.observe(flowDiagram);
    }
    
    // Interactive component highlighting
    flowComponents.forEach(component => {
        component.addEventListener('mouseenter', function() {
            // Highlight this component
            this.classList.add('active');
            
            // Find and highlight connected paths
            const componentType = this.dataset.component;
            connectionPaths.forEach(path => {
                const pathClass = path.classList[1]; // Get path-1, path-2, etc.
                
                // Determine which paths to highlight based on component
                if (componentType === 'biometric' && (pathClass === 'path-1' || pathClass === 'path-4')) {
                    path.style.strokeWidth = '5';
                    path.style.filter = 'drop-shadow(0 0 8px rgba(0, 191, 166, 0.6))';
                } else if (componentType === 'cards' && (pathClass === 'path-1' || pathClass === 'path-2' || pathClass === 'path-5')) {
                    path.style.strokeWidth = '5';
                    path.style.filter = 'drop-shadow(0 0 8px rgba(255, 107, 107, 0.6))';
                } else if (componentType === 'loyalty' && (pathClass === 'path-2' || pathClass === 'path-3' || pathClass === 'path-4' || pathClass === 'path-5')) {
                    path.style.strokeWidth = '5';
                    path.style.filter = 'drop-shadow(0 0 8px rgba(255, 217, 61, 0.6))';
                } else if (componentType === 'analytics' && (pathClass === 'path-3' || pathClass === 'path-5')) {
                    path.style.strokeWidth = '5';
                    path.style.filter = 'drop-shadow(0 0 8px rgba(107, 203, 119, 0.6))';
                } else if (componentType === 'hub') {
                    // Highlight all paths when hovering hub
                    path.style.strokeWidth = '4';
                    path.style.filter = 'drop-shadow(0 0 6px rgba(0, 191, 166, 0.4))';
                }
            });
        });
        
        component.addEventListener('mouseleave', function() {
            this.classList.remove('active');
            
            // Reset all paths
            connectionPaths.forEach(path => {
                path.style.strokeWidth = '3';
                path.style.filter = 'drop-shadow(0 0 4px rgba(0, 191, 166, 0.3))';
            });
        });
    });
    
    // Sequential activation animation on load
    setTimeout(() => {
        flowComponents.forEach((component, index) => {
            setTimeout(() => {
                component.classList.add('active');
                setTimeout(() => {
                    component.classList.remove('active');
                }, 1000);
            }, index * 300);
        });
    }, 500);
    
    // Continuous pulse animation for center hub
    const centerHub = document.querySelector('.component-center');
    if (centerHub) {
        setInterval(() => {
            centerHub.style.transform = 'translate(-50%, -50%) scale(1.05)';
            setTimeout(() => {
                centerHub.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 500);
        }, 3000);
    }
});

