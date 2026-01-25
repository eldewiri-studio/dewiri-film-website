// Animations JavaScript for enhanced user experience

class AnimationManager {
    constructor() {
        this.observers = new Map();
        this.animationQueue = [];
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupTypeWriter();
        this.setupCounterAnimations();
        this.setupParallaxEffects();
        this.setupMorphingText();
    }

    setupIntersectionObserver() {
        // Observer for fade-in animations
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target, 'fade-in');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observer for slide animations
        const slideObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animation = entry.target.getAttribute('data-animation') || 'slide-up';
                    this.triggerAnimation(entry.target, animation);
                    slideObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observer for scale animations
        const scaleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target, 'scale-in');
                    scaleObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Store observers
        this.observers.set('fade', fadeObserver);
        this.observers.set('slide', slideObserver);
        this.observers.set('scale', scaleObserver);

        // Observe elements
        document.querySelectorAll('.fade-in-up').forEach(el => fadeObserver.observe(el));
        document.querySelectorAll('.slide-up, .slide-down, .slide-left, .slide-right').forEach(el => {
            slideObserver.observe(el);
        });
        document.querySelectorAll('.scale-in').forEach(el => scaleObserver.observe(el));
    }

    triggerAnimation(element, animationType) {
        if (this.isReducedMotion) return;

        element.classList.add('animate-' + animationType);
        
        // Add completion callback
        element.addEventListener('animationend', () => {
            element.classList.add('animation-completed');
        }, { once: true });
    }

    setupScrollAnimations() {
        // Smooth scroll reveal for sections
        const sections = document.querySelectorAll('section');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                    this.animateSectionContent(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    animateSectionContent(section) {
        const elements = section.querySelectorAll('.section-header, .about-content, .director-content, .cast-grid, .crew-grid');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate-fadeInUp', 'visible');
            }, index * 200);
        });
    }

    setupTypeWriter() {
        // Typewriter effect for titles
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        typewriterElements.forEach(element => {
            this.typeWriter(element);
        });
    }

    typeWriter(element, speed = 100) {
        if (this.isReducedMotion) {
            element.textContent = element.getAttribute('data-text') || element.textContent;
            return;
        }

        const text = element.getAttribute('data-text') || element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--primary-color)';

        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, speed);
    }

    setupCounterAnimations() {
        // Animate numbers
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target') || element.textContent);
        const duration = parseInt(element.getAttribute('data-duration') || 2000);
        const start = 0;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (target - start) * easeOutQuart);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    }

    setupParallaxEffects() {
        // Parallax scrolling for background elements
        const parallaxElements = document.querySelectorAll('.parallax');
        
        if (parallaxElements.length === 0) return;

        const handleParallax = this.throttle(() => {
            const scrollY = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-speed') || 0.5);
                const yPos = -(scrollY * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }, 16);

        window.addEventListener('scroll', handleParallax);
    }

    setupMorphingText() {
        // Text morphing effects
        const morphElements = document.querySelectorAll('.morph-text');
        
        morphElements.forEach(element => {
            this.morphText(element);
        });
    }

    morphText(element) {
        const texts = element.getAttribute('data-texts')?.split(',') || [];
        if (texts.length < 2) return;

        let currentIndex = 0;
        
        const morph = () => {
            if (this.isReducedMotion) {
                element.textContent = texts[currentIndex];
                return;
            }

            element.style.opacity = '0';
            
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % texts.length;
                element.textContent = texts[currentIndex];
                element.style.opacity = '1';
            }, 500);

            setTimeout(morph, 3000);
        };

        morph();
    }

    // Particle System
    createParticles(container, options = {}) {
        const config = {
            count: options.count || 50,
            color: options.color || 'var(--primary-color)',
            size: options.size || 2,
            speed: options.speed || 1,
            ...options
        };

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        container.appendChild(canvas);
        
        const resizeCanvas = () => {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        const particles = Array.from({ length: config.count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * config.speed,
            vy: (Math.random() - 0.5) * config.speed,
            size: Math.random() * config.size + 1
        }));
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Bounce off edges
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = config.color;
                ctx.globalAlpha = 0.6;
                ctx.fill();
                
                // Connect nearby particles
                particles.forEach(otherParticle => {
                    const distance = Math.sqrt(
                        Math.pow(particle.x - otherParticle.x, 2) +
                        Math.pow(particle.y - otherParticle.y, 2)
                    );
                    
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);
                        ctx.strokeStyle = config.color;
                        ctx.globalAlpha = (100 - distance) / 100 * 0.2;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                });
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
        
        return {
            destroy: () => {
                canvas.remove();
                window.removeEventListener('resize', resizeCanvas);
            }
        };
    }

    // Loading animations
    createLoadingAnimation(container, type = 'spinner') {
        const loader = document.createElement('div');
        loader.className = `loader loader-${type}`;
        
        switch (type) {
            case 'spinner':
                loader.innerHTML = '<div class="spinner"></div>';
                break;
            case 'dots':
                loader.innerHTML = '<div class="dots"><span></span><span></span><span></span></div>';
                break;
            case 'pulse':
                loader.innerHTML = '<div class="pulse"></div>';
                break;
        }
        
        container.appendChild(loader);
        
        return {
            remove: () => loader.remove()
        };
    }

    // Page transition animations
    animatePageTransition(direction = 'fade') {
        const page = document.querySelector('main') || document.body;
        
        if (this.isReducedMotion) return;
        
        page.classList.add('page-transition', `transition-${direction}`);
        
        setTimeout(() => {
            page.classList.remove('page-transition', `transition-${direction}`);
        }, 600);
    }

    // Button hover effects
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                if (!this.isReducedMotion) {
                    this.createRipple(e.target, e);
                }
            });
        });
    }

    createRipple(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    // Text reveal animations
    revealText(element, delay = 0) {
        const text = element.textContent;
        const words = text.split(' ');
        
        element.textContent = '';
        
        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.textContent = word + (index < words.length - 1 ? ' ' : '');
            span.style.cssText = `
                opacity: 0;
                transform: translateY(20px);
                display: inline-block;
                transition: all 0.6s ease;
            `;
            
            setTimeout(() => {
                span.style.opacity = '1';
                span.style.transform = 'translateY(0)';
            }, delay + index * 100);
            
            element.appendChild(span);
        });
    }

    // Utility functions
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, delay) {
        let timeoutId;
        return function() {
            const args = arguments;
            const context = this;
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // Performance monitoring
    measureAnimationPerformance() {
        if (!performance.mark) return;
        
        performance.mark('animation-start');
        
        setTimeout(() => {
            performance.mark('animation-end');
            performance.measure('animation-duration', 'animation-start', 'animation-end');
            
            const measures = performance.getEntriesByName('animation-duration');
            if (measures.length > 0) {
                console.log('Animation performance:', measures[0].duration, 'ms');
            }
        }, 1000);
    }
}

// CSS for animations (injected dynamically)
const animationStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse-scale {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid rgba(192, 154, 80, 0.3);
        border-top: 4px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    .dots {
        display: flex;
        gap: 8px;
    }
    
    .dots span {
        width: 12px;
        height: 12px;
        background: var(--primary-color);
        border-radius: 50%;
        animation: dots-bounce 1.4s ease-in-out infinite both;
    }
    
    .dots span:nth-child(1) { animation-delay: -0.32s; }
    .dots span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes dots-bounce {
        0%, 80%, 100% {
            transform: scale(0);
        }
        40% {
            transform: scale(1);
        }
    }
    
    .pulse {
        width: 40px;
        height: 40px;
        background: var(--primary-color);
        border-radius: 50%;
        animation: pulse-scale 2s ease-in-out infinite;
    }
    
    .page-transition {
        transition: all 0.6s ease-in-out;
    }
    
    .transition-fade {
        opacity: 0;
    }
    
    .transition-slide {
        transform: translateX(100%);
    }
    
    .animation-completed {
        /* Keep the final state of the animation */
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
    window.animationManager.setupButtonEffects();
});

// Handle reduced motion preference
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
mediaQuery.addEventListener('change', (e) => {
    if (e.matches) {
        // Disable animations for users who prefer reduced motion
        document.body.classList.add('reduced-motion');
    } else {
        document.body.classList.remove('reduced-motion');
    }
});

// Export for use in other modules
window.AnimationManager = AnimationManager;