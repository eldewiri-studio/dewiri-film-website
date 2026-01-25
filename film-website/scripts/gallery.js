// Gallery JavaScript for El Dewiri Studio Film Website

class GalleryManager {
    constructor() {
        this.images = [];
        this.currentIndex = 0;
        this.filteredImages = [];
        this.init();
    }

    init() {
        this.setupGallery();
        this.loadImages();
        this.setupEventListeners();
        this.createGalleryItems();
    }

    setupGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) {
            console.warn('Gallery grid not found');
            return;
        }

        // Add loading state
        galleryGrid.innerHTML = '<div class="gallery-loading">Loading gallery...</div>';
    }

    loadImages() {
        // Sample gallery data - in a real implementation, this would come from a JSON file or API
        this.images = [
            {
                src: 'assets/film-stills/still-1.jpg',
                title: 'ناوسة - لحظة تأمل',
                titleEn: 'Nousa - Moment of Contemplation',
                description: 'لقطة من حوار النفس الداخلي',
                descriptionEn: 'Scene from internal dialogue',
                category: 'stills',
                alt: 'Film still showing Nousa in contemplation'
            },
            {
                src: 'assets/film-stills/still-2.jpg',
                title: 'روكة - مواجهة الذات',
                titleEn: 'Rouka - Facing the Self',
                description: 'مشهد عاطفي قوي',
                descriptionEn: 'Powerful emotional scene',
                category: 'stills',
                alt: 'Film still showing Rouka in emotional moment'
            },
            {
                src: 'assets/film-stills/still-3.jpg',
                title: 'نوجة - بحث عن الهوية',
                titleEn: 'Nouga - Quest for Identity',
                description: 'استكشاف عميق للشخصية',
                descriptionEn: 'Deep character exploration',
                category: 'stills',
                alt: 'Film still showing Nouga in identity quest'
            },
            {
                src: 'assets/behind-scenes/bts-1.jpg',
                title: 'خلف الكواليس - الإعداد',
                titleEn: 'Behind Scenes - Setup',
                description: 'التحضير للتصوير',
                descriptionEn: 'Preparing for shooting',
                category: 'behind',
                alt: 'Behind the scenes photo showing setup'
            },
            {
                src: 'assets/behind-scenes/bts-2.jpg',
                title: 'خلف الكواليس - فريق العمل',
                titleEn: 'Behind Scenes - Crew',
                description: 'فريق العمل التقني',
                descriptionEn: 'Technical crew at work',
                category: 'behind',
                alt: 'Behind the scenes photo of crew'
            },
            {
                src: 'assets/behind-scenes/bts-3.jpg',
                title: 'خلف الكواليس - الإضاءة',
                titleEn: 'Behind Scenes - Lighting',
                description: 'إعداد الإضاءة الفنية',
                descriptionEn: 'Setting up artistic lighting',
                category: 'behind',
                alt: 'Behind the scenes photo of lighting setup'
            },
            {
                src: 'assets/posters/poster-1.jpg',
                title: 'الملصق الرئيسي',
                titleEn: 'Main Poster',
                description: 'الملصق الرسمي للفيلم',
                descriptionEn: 'Official film poster',
                category: 'poster',
                alt: 'Official film poster design'
            },
            {
                src: 'assets/posters/poster-2.jpg',
                title: 'ملصق بديل',
                titleEn: 'Alternative Poster',
                description: 'تصميم بديل للملصق',
                descriptionEn: 'Alternative poster design',
                category: 'poster',
                alt: 'Alternative poster design'
            },
            {
                src: 'assets/director/director-work.jpg',
                title: 'المخرج في العمل',
                titleEn: 'Director at Work',
                description: 'طارق الدويري أثناء الإخراج',
                descriptionEn: 'Tarek El Dewiri directing',
                category: 'behind',
                alt: 'Director Tarek El Dewiri at work'
            },
            {
                src: 'assets/cast/cast-photo.jpg',
                title: 'فريق التمثيل',
                titleEn: 'Cast Photo',
                description: 'الممثلات الثلاث معاً',
                descriptionEn: 'All three actresses together',
                category: 'behind',
                alt: 'Cast photo of the three actresses'
            },
            {
                src: 'assets/studio/studio-logo.jpg',
                title: 'شعار الاستوديو',
                titleEn: 'Studio Logo',
                description: 'لوجو استوديو الدويري',
                descriptionEn: 'El Dewiri Studio logo',
                category: 'poster',
                alt: 'El Dewiri Studio logo design'
            },
            {
                src: 'assets/premiere/premiere-event.jpg',
                title: 'العرض الأول',
                titleEn: 'Premiere Event',
                description: 'حفل العرض الأول',
                descriptionEn: 'Premiere ceremony',
                category: 'behind',
                alt: 'Premiere event photo'
            }
        ];
    }

    createGalleryItems() {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) return;

        galleryGrid.innerHTML = '';

        this.images.forEach((image, index) => {
            const galleryItem = this.createGalleryItem(image, index);
            galleryGrid.appendChild(galleryItem);
        });

        this.filteredImages = [...this.images];
    }

    createGalleryItem(image, index) {
        const item = document.createElement('div');
        item.className = `gallery-item ${image.category}`;
        item.setAttribute('data-index', index);

        // Create loading placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'gallery-placeholder skeleton';
        placeholder.style.cssText = `
            width: 100%;
            height: 200px;
            background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
            background-size: 200% 100%;
            animation: skeleton-loading 1.5s infinite;
            border-radius: var(--radius-md);
        `;

        // Create actual image
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt || 'Gallery image';
        img.loading = 'lazy';
        img.style.display = 'none';

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';
        overlay.innerHTML = `
            <div class="gallery-info">
                <h4>${image.title}</h4>
                <p>${image.description}</p>
            </div>
        `;

        // Handle image load
        img.addEventListener('load', () => {
            placeholder.style.display = 'none';
            img.style.display = 'block';
            item.classList.add('loaded');
        });

        // Handle image error
        img.addEventListener('error', () => {
            this.handleImageError(img, placeholder, image, index);
        });

        // Add click event for modal
        item.addEventListener('click', () => this.openModal(index));

        // Add hover effects
        item.addEventListener('mouseenter', () => this.addHoverEffect(item));
        item.addEventListener('mouseleave', () => this.removeHoverEffect(item));

        item.appendChild(placeholder);
        item.appendChild(img);
        item.appendChild(overlay);

        return item;
    }

    handleImageError(img, placeholder, image, index) {
        console.warn(`Failed to load image: ${image.src}`);
        
        // Create fallback image
        const fallbackImg = document.createElement('img');
        fallbackImg.src = this.createFallbackImageDataURI(image);
        fallbackImg.alt = image.alt || 'Image not available';
        
        placeholder.style.display = 'none';
        img.style.display = 'block';
        
        // Replace the failed image with fallback
        img.src = this.createFallbackImageDataURI(image);
        item.classList.add('loaded', 'fallback');
    }

    createFallbackImageDataURI(image) {
        const width = 400;
        const height = 225;
        const bgColor = '#1a1a1a';
        const textColor = '#C09A50';
        
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                <rect width="100%" height="100%" fill="${bgColor}"/>
                <rect x="10" y="10" width="${width-20}" height="${height-20}" fill="none" stroke="${textColor}" stroke-width="2" stroke-dasharray="5,5"/>
                <text x="${width/2}" y="${height/2}" text-anchor="middle" fill="${textColor}" font-family="Arial" font-size="14">
                    Image Not Available
                </text>
                <text x="${width/2}" y="${height/2 + 20}" text-anchor="middle" fill="${textColor}" font-family="Arial" font-size="10">
                    ${image.category}
                </text>
            </svg>
        `;
        
        return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilterClick(e));
        });

        // Modal close events
        const modal = document.getElementById('galleryModal');
        if (modal) {
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeModal());
            }

            // Close on background click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });

            // Navigation buttons
            const prevBtn = modal.querySelector('.modal-prev');
            const nextBtn = modal.querySelector('.modal-next');
            
            if (prevBtn) {
                prevBtn.addEventListener('click', () => this.showPreviousImage());
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', () => this.showNextImage());
            }
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (modal && modal.classList.contains('active')) {
                switch (e.key) {
                    case 'Escape':
                        this.closeModal();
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

        // Touch/swipe support for mobile
        this.setupTouchEvents();
    }

    setupTouchEvents() {
        const modal = document.getElementById('galleryModal');
        if (!modal) return;

        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;

        modal.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        modal.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            this.handleSwipe();
        });

        this.handleSwipe = () => {
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const minSwipeDistance = 50;

            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    this.showPreviousImage();
                } else {
                    this.showNextImage();
                }
            }
        };
    }

    handleFilterClick(e) {
        const filter = e.target.getAttribute('data-filter');
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Filter gallery items
        this.filterImages(filter);
    }

    filterImages(filter) {
        const items = document.querySelectorAll('.gallery-item');
        this.filteredImages = [];

        items.forEach((item, index) => {
            const isVisible = filter === 'all' || item.classList.contains(filter);
            
            if (isVisible) {
                item.style.display = 'block';
                item.classList.add('animate-fadeInUp');
                this.filteredImages.push(this.images[index]);
            } else {
                item.style.display = 'none';
                item.classList.remove('animate-fadeInUp');
            }
        });

        // Update current index for modal navigation
        this.currentIndex = 0;
    }

    openModal(index) {
        const modal = document.getElementById('galleryModal');
        if (!modal) return;

        this.currentIndex = index;
        this.updateModalImage();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Add entrance animation
        setTimeout(() => {
            modal.classList.add('modal-enter');
        }, 10);
    }

    closeModal() {
        const modal = document.getElementById('galleryModal');
        if (!modal) return;

        modal.classList.remove('active', 'modal-enter');
        document.body.style.overflow = '';

        // Reset modal image
        const modalImg = document.getElementById('modalImage');
        if (modalImg) {
            modalImg.src = '';
        }
    }

    updateModalImage() {
        const image = this.images[this.currentIndex];
        const modalImg = document.getElementById('modalImage');
        
        if (!image || !modalImg) return;

        // Show loading state
        modalImg.style.opacity = '0';
        
        // Load new image
        const newImg = new Image();
        newImg.onload = () => {
            modalImg.src = image.src;
            modalImg.alt = image.alt;
            modalImg.style.opacity = '1';
        };
        newImg.onerror = () => {
            modalImg.src = this.createFallbackImageDataURI(image);
            modalImg.style.opacity = '1';
        };
        newImg.src = image.src;
    }

    showPreviousImage() {
        if (this.filteredImages.length > 0) {
            // Find the index in the original images array
            const currentImage = this.filteredImages[this.currentIndex];
            const originalIndex = this.images.findIndex(img => img === currentImage);
            
            // Look for previous visible image
            let newIndex = originalIndex;
            do {
                newIndex = (newIndex - 1 + this.images.length) % this.images.length;
            } while (!this.isImageVisible(newIndex) && newIndex !== originalIndex);
            
            if (newIndex !== originalIndex) {
                this.currentIndex = this.filteredImages.findIndex(img => img === this.images[newIndex]);
                this.updateModalImage();
            }
        }
    }

    showNextImage() {
        if (this.filteredImages.length > 0) {
            // Find the index in the original images array
            const currentImage = this.filteredImages[this.currentIndex];
            const originalIndex = this.images.findIndex(img => img === currentImage);
            
            // Look for next visible image
            let newIndex = originalIndex;
            do {
                newIndex = (newIndex + 1) % this.images.length;
            } while (!this.isImageVisible(newIndex) && newIndex !== originalIndex);
            
            if (newIndex !== originalIndex) {
                this.currentIndex = this.filteredImages.findIndex(img => img === this.images[newIndex]);
                this.updateModalImage();
            }
        }
    }

    isImageVisible(index) {
        const image = this.images[index];
        const filter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter');
        return filter === 'all' || image.category === filter;
    }

    addHoverEffect(item) {
        item.style.transform = 'scale(1.02)';
        const overlay = item.querySelector('.gallery-overlay');
        if (overlay) {
            overlay.style.opacity = '1';
        }
    }

    removeHoverEffect(item) {
        item.style.transform = 'scale(1)';
        const overlay = item.querySelector('.gallery-overlay');
        if (overlay) {
            overlay.style.opacity = '';
        }
    }

    // Public methods for external control
    getImageCount() {
        return this.images.length;
    }

    getImagesByCategory(category) {
        return this.images.filter(image => image.category === category);
    }

    searchImages(query) {
        const searchTerm = query.toLowerCase();
        return this.images.filter(image => 
            image.title.toLowerCase().includes(searchTerm) ||
            image.description.toLowerCase().includes(searchTerm) ||
            image.alt.toLowerCase().includes(searchTerm)
        );
    }

    preloadImages() {
        this.images.forEach(image => {
            const img = new Image();
            img.src = image.src;
        });
    }
}

// Initialize gallery when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.galleryManager = new GalleryManager();
});

// Add image loading optimization
class ImagePreloader {
    constructor() {
        this.loadedImages = new Set();
        this.loadingImages = new Set();
    }

    preload(imageSrc) {
        if (this.loadedImages.has(imageSrc) || this.loadingImages.has(imageSrc)) {
            return Promise.resolve();
        }

        this.loadingImages.add(imageSrc);
        
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.loadedImages.add(imageSrc);
                this.loadingImages.delete(imageSrc);
                resolve();
            };
            img.onerror = () => {
                this.loadingImages.delete(imageSrc);
                reject(new Error(`Failed to load image: ${imageSrc}`));
            };
            img.src = imageSrc;
        });
    }

    preloadAll(imageSources) {
        return Promise.all(imageSources.map(src => this.preload(src)));
    }
}

// Export for use in other modules
window.ImagePreloader = ImagePreloader;