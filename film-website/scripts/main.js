// Main JavaScript for El Dewiri Studio Film Website

class FilmWebsite {
    constructor() {
        this.currentLanguage = 'ar';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupIntersectionObserver();
        this.setupFormHandling();
        this.setupLoadingStates();
        this.setupNotificationSystem();
        this.initLanguage();
    }

    setupEventListeners() {
        // Language Toggle
        const langToggle = document.querySelector('.lang-toggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }

        // Mobile Menu Toggle
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) {
            hamburger.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Smooth Scrolling for Navigation Links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Smooth Scrolling for Mobile Links
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleMobileNavClick(e));
        });

        // Form Submission
        const contactForm = document.querySelector('.form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Gallery Modal Events
        this.setupGalleryEvents();

        // Window Events
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('load', () => this.handlePageLoad());

        // Preloader
        window.addEventListener('load', () => this.hidePreloader());
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'ar' ? 'en' : 'ar';
        this.updateLanguage();
    }

    updateLanguage() {
        // Hide all language elements
        document.querySelectorAll('[data-lang]').forEach(element => {
            if (element.getAttribute('data-lang') === this.currentLanguage) {
                element.style.display = '';
            } else {
                element.style.display = 'none';
            }
        });

        // Update document language and direction
        document.documentElement.lang = this.currentLanguage;
        document.documentElement.dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';

        // Update font family based on language
        document.body.style.fontFamily = this.currentLanguage === 'ar' ? 
            'var(--font-arabic)' : 'var(--font-english)';

        // Save language preference
        localStorage.setItem('preferredLanguage', this.currentLanguage);

        // Trigger language change animation
        this.animateLanguageChange();
    }

    animateLanguageChange() {
        document.body.style.opacity = '0.8';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }

    initLanguage() {
        // Get saved language preference
        const savedLanguage = localStorage.getItem('preferredLanguage');
        if (savedLanguage && ['ar', 'en'].includes(savedLanguage)) {
            this.currentLanguage = savedLanguage;
        }

        this.updateLanguage();
    }

    toggleMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        }
    }

    handleNavClick(e) {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        if (target && target.startsWith('#')) {
            this.scrollToSection(target);
        }
    }

    handleMobileNavClick(e) {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        if (target && target.startsWith('#')) {
            this.scrollToSection(target);
            this.toggleMobileMenu(); // Close mobile menu after clicking
        }
    }

    scrollToSection(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    setupScrollEffects() {
        // Add scroll-based animations
        window.addEventListener('scroll', () => {
            this.updateNavbarOnScroll();
            this.updateScrollProgress();
        });
    }

    updateNavbarOnScroll() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(10, 10, 10, 0.98)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
        }
    }

    updateScrollProgress() {
        // Create scroll progress indicator if it doesn't exist
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
                z-index: 9999;
                transition: width 0.1s ease;
            `;
            document.body.appendChild(progressBar);
        }

        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }

    setupIntersectionObserver() {
        // Create intersection observer for scroll animations
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Add stagger effect for grid items
                    if (entry.target.classList.contains('cast-grid') || 
                        entry.target.classList.contains('crew-grid') ||
                        entry.target.classList.contains('gallery-grid')) {
                        this.animateGridItems(entry.target);
                    }
                }
            });
        }, options);

        // Observe elements with animation classes
        document.querySelectorAll('.scroll-reveal, .fade-in-up, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
            observer.observe(el);
        });
    }

    animateGridItems(container) {
        const items = container.children;
        Array.from(items).forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate-fadeInUp', 'visible');
            }, index * 100);
        });
    }

    setupFormHandling() {
        const form = document.querySelector('.form');
        if (form) {
            // Real-time validation
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearFieldError(input));
            });
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = this.currentLanguage === 'ar' ? 'هذا الحقل مطلوب' : 'This field is required';
        }

        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = this.currentLanguage === 'ar' ? 'بريد إلكتروني غير صحيح' : 'Invalid email address';
            }
        }

        // Phone validation (if needed in future)
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = this.currentLanguage === 'ar' ? 'رقم هاتف غير صحيح' : 'Invalid phone number';
            }
        }

        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    showFieldValidation(field, isValid, errorMessage) {
        // Remove existing validation classes
        field.classList.remove('form-error', 'form-success');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        if (isValid) {
            field.classList.add('form-success');
        } else {
            field.classList.add('form-error');
            
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.innerHTML = `
                <span style="color: var(--status-error);">⚠</span>
                ${errorMessage}
            `;
            field.parentNode.appendChild(errorDiv);
        }
    }

    clearFieldError(field) {
        field.classList.remove('form-error');
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Validate all fields
        let isFormValid = true;
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            this.showNotification(
                this.currentLanguage === 'ar' ? 
                'يرجى تصحيح الأخطاء في النموذج' : 
                'Please fix the errors in the form',
                'error'
            );
            return;
        }

        // Show loading state
        this.showLoadingState(submitButton);
        
        // Simulate form submission (replace with actual form handler)
        setTimeout(() => {
            this.hideLoadingState(submitButton);
            this.showNotification(
                this.currentLanguage === 'ar' ? 
                'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً' : 
                'Your message has been sent successfully! We will contact you soon',
                'success'
            );
            form.reset();
        }, 2000);
    }

    showLoadingState(button) {
        const originalText = button.textContent;
        button.setAttribute('data-original-text', originalText);
        button.innerHTML = `
            <span class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px; margin: 0;"></span>
            ${this.currentLanguage === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
        `;
        button.disabled = true;
    }

    hideLoadingState(button) {
        const originalText = button.getAttribute('data-original-text');
        button.textContent = originalText;
        button.disabled = false;
        button.removeAttribute('data-original-text');
    }

    setupGalleryEvents() {
        // Gallery filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleGalleryFilter(e));
        });

        // Gallery modal events
        const modal = document.getElementById('galleryModal');
        const modalClose = document.querySelector('.modal-close');
        const modalPrev = document.querySelector('.modal-prev');
        const modalNext = document.querySelector('.modal-next');

        if (modalClose) {
            modalClose.addEventListener('click', () => this.closeGalleryModal());
        }

        if (modalPrev) {
            modalPrev.addEventListener('click', () => this.showPreviousImage());
        }

        if (modalNext) {
            modalNext.addEventListener('click', () => this.showNextImage());
        }

        // Close modal on background click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeGalleryModal();
                }
            });
        }

        // Keyboard navigation for modal
        document.addEventListener('keydown', (e) => {
            if (modal && modal.classList.contains('active')) {
                switch (e.key) {
                    case 'Escape':
                        this.closeGalleryModal();
                        break;
                    case 'ArrowLeft':
                        this.showPreviousImage();
                        break;
                    case 'ArrowRight':
                        this.showNextImage();
                        break;
                }
            }
        });
    }

    handleGalleryFilter(e) {
        const filter = e.target.getAttribute('data-filter');
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Filter gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.style.display = 'block';
                item.classList.add('animate-fadeInUp');
            } else {
                item.style.display = 'none';
            }
        });
    }

    closeGalleryModal() {
        const modal = document.getElementById('galleryModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    showPreviousImage() {
        // Implementation for previous image in gallery
        console.log('Show previous image');
    }

    showNextImage() {
        // Implementation for next image in gallery
        console.log('Show next image');
    }

    setupLoadingStates() {
        // Add loading states to images
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('load', function() {
                this.classList.remove('loading');
            });
            
            img.addEventListener('error', function() {
                this.classList.remove('loading');
                this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23141414"/><text x="200" y="150" text-anchor="middle" fill="%23C09A50" font-family="Arial" font-size="18">Image not found</text></svg>';
            });
        });
    }

    setupNotificationSystem() {
        // Create notification container if it doesn't exist
        if (!document.querySelector('.notification-container')) {
            const container = document.createElement('div');
            container.className = 'notification-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                pointer-events: none;
            `;
            document.body.appendChild(container);
        }
    }

    showNotification(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const icon = this.getNotificationIcon(type);
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 1.2rem;">${icon}</span>
                <span>${message}</span>
            </div>
        `;

        const container = document.querySelector('.notification-container');
        container.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Hide notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || icons.info;
    }

    handleScroll() {
        // Throttle scroll events for performance
        if (!this.scrollTimeout) {
            this.scrollTimeout = setTimeout(() => {
                this.updateScrollEffects();
                this.scrollTimeout = null;
            }, 16); // ~60fps
        }
    }

    updateScrollEffects() {
        // Update any scroll-based effects here
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    handleResize() {
        // Throttle resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.updateResponsiveElements();
        }, 250);
    }

    updateResponsiveElements() {
        // Update any responsive elements here
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile && document.querySelector('.nav-menu.active')) {
            this.toggleMobileMenu(); // Close mobile menu on resize to desktop
        }
    }

    handlePageLoad() {
        // Add page load animations
        document.body.classList.add('page-loaded');
        
        // Animate hero section
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero .hero-content > *');
            heroElements.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('animate-fadeInUp', 'visible');
                }, index * 200);
            });
        }, 300);
    }

    hidePreloader() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    }

    // Utility Methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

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

    // Public API methods
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    scrollToElement(element) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

// Initialize the website when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.filmWebsite = new FilmWebsite();
});

// Add scroll to top functionality
function addScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color);
        color: var(--bg-primary);
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        opacity: 0;
        transform: translateY(20px);
        box-shadow: var(--shadow-lg);
    `;

    scrollToTopBtn.addEventListener('click', () => {
        window.filmWebsite.scrollToTop();
    });

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.transform = 'translateY(0)';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.transform = 'translateY(20px)';
        }
    });

    document.body.appendChild(scrollToTopBtn);
}

// Add scroll to top button after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(addScrollToTop, 1000);
});

// Service Worker Registration (for PWA features in future)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}