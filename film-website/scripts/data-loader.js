// Data Loader for Main Website
class DataLoader {
    constructor() {
        this.data = null;
        this.currentLang = localStorage.getItem('preferredLang') || 'ar';
        this.init();
    }

    async init() {
        await this.loadData();
        this.populateContent();
        this.setupDataSync();
    }

    async loadData() {
        try {
            // Try to load from localStorage first (admin panel data)
            const adminData = localStorage.getItem('adminData');
            if (adminData) {
                this.data = JSON.parse(adminData);
                console.log('تم تحميل البيانات من لوحة التحكم');
            } else {
                // Fallback to JSON file
                const response = await fetch('data.json');
                this.data = await response.json();
                console.log('تم تحميل البيانات من الملف');
            }
        } catch (error) {
            console.error('خطأ في تحميل البيانات:', error);
            this.data = this.getFallbackData();
        }
    }

    getFallbackData() {
        return {
            film: {
                titleAr: "يا مرايتي.. يا مرايتي.. مين أوحش مني!",
                titleEn: "Oh Mirror, Mirror... Who Is Worse Than Me!",
                duration: "24:45",
                year: "2025",
                genre: "دراما نفسية، مونولوج نسوي وجودي، كوميديا سوداء، فانتازيا",
                synopsisAr: "فيلم يستكشف الهوية والأنوثة من خلال منظور نسوي عميق",
                synopsisEn: "A film that explores identity and femininity through a deep feminist perspective"
            },
            director: {
                nameAr: "طارق الدويري",
                nameEn: "Tarek El Dewiri",
                award: "جائزة الدولة 2006",
                bioAr: "مخرج وكاتب مصري مبدع حاصل على جائزة الدولة للمسرح عام 2006",
                bioEn: "Innovative Egyptian director and screenwriter who received the State Award for Theater in 2006"
            },
            cast: [],
            crew: [],
            settings: {
                email1: "tarekdewiri2017@gmail.com",
                email2: "dewiristudio1999@gmail.com",
                phone1: "01224457888",
                phone2: "01285594006"
            },
            gallery: []
        };
    }

    populateContent() {
        if (!this.data) return;

        // Update film title and basic info
        this.updateElement('filmTitle', this.currentLang === 'ar' ? this.data.film.titleAr : this.data.film.titleEn);
        this.updateElement('filmTitleEn', this.data.film.titleEn);
        this.updateElement('filmDuration', this.data.film.duration);
        this.updateElement('filmYear', this.data.film.year);
        this.updateElement('filmGenre', this.data.film.genre);
        this.updateElement('filmSynopsis', this.currentLang === 'ar' ? this.data.film.synopsisAr : this.data.film.synopsisEn);

        // Update director info
        this.updateElement('directorName', this.currentLang === 'ar' ? this.data.director.nameAr : this.data.director.nameEn);
        this.updateElement('directorAward', this.data.director.award);
        this.updateElement('directorBio', this.currentLang === 'ar' ? this.data.director.bioAr : this.data.director.bioEn);

        // Update contact info
        this.updateElement('contactEmail1', this.data.settings.email1);
        this.updateElement('contactEmail2', this.data.settings.email2);
        this.updateElement('contactPhone1', this.data.settings.phone1);
        this.updateElement('contactPhone2', this.data.settings.phone2);

        // Update cast and crew
        this.renderCastCrew();
        this.renderGallery();

        // Update page title
        document.title = `${this.data.film.titleAr} - El Dewiri Studio`;
    }

    updateElement(id, content) {
        const element = document.getElementById(id);
        if (element && content) {
            element.textContent = content;
        }
    }

    renderCastCrew() {
        // Render cast
        const castContainer = document.getElementById('castContainer');
        if (castContainer && this.data.cast.length > 0) {
            castContainer.innerHTML = this.data.cast.map(member => `
                <div class="cast-member" data-aos="fade-up">
                    ${member.photo ? `<img src="${member.photo}" alt="${member.nameAr}" loading="lazy">` : 
                      '<div class="cast-placeholder"><i class="fas fa-user"></i></div>'}
                    <h3>${this.currentLang === 'ar' ? member.nameAr : member.nameEn}</h3>
                    <p class="role">${member.role}</p>
                </div>
            `).join('');
        }

        // Render crew
        const crewContainer = document.getElementById('crewContainer');
        if (crewContainer && this.data.crew.length > 0) {
            crewContainer.innerHTML = this.data.crew.map(member => `
                <div class="crew-member" data-aos="fade-up">
                    ${member.photo ? `<img src="${member.photo}" alt="${member.nameAr}" loading="lazy">` : 
                      '<div class="crew-placeholder"><i class="fas fa-users"></i></div>'}
                    <h3>${this.currentLang === 'ar' ? member.nameAr : member.nameEn}</h3>
                    <p class="role">${member.role}</p>
                </div>
            `).join('');
        }
    }

    renderGallery() {
        const galleryContainer = document.getElementById('galleryContainer');
        if (galleryContainer && this.data.gallery.length > 0) {
            galleryContainer.innerHTML = this.data.gallery.map((image, index) => `
                <div class="gallery-item" data-category="stills" data-aos="zoom-in" data-delay="${index * 100}">
                    <img src="${image.src}" alt="${image.name}" loading="lazy" onclick="openLightbox(${index})">
                    <div class="gallery-overlay">
                        <h4>${image.name}</h4>
                        <p>${image.description || ''}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    setupDataSync() {
        // Listen for changes from admin panel
        window.addEventListener('storage', (e) => {
            if (e.key === 'adminData') {
                this.handleDataUpdate();
            }
        });

        // Poll for data changes every 30 seconds
        setInterval(() => {
            this.checkForUpdates();
        }, 30000);
    }

    handleDataUpdate() {
        const adminData = localStorage.getItem('adminData');
        if (adminData) {
            this.data = JSON.parse(adminData);
            this.populateContent();
            this.showUpdateNotification();
        }
    }

    checkForUpdates() {
        // This would be implemented to check for remote data updates
        // For now, just check localStorage
        const adminData = localStorage.getItem('adminData');
        if (adminData && adminData !== JSON.stringify(this.data)) {
            this.handleDataUpdate();
        }
    }

    showUpdateNotification() {
        // Show a subtle notification that data was updated
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = '<i class="fas fa-refresh"></i> تم تحديث المحتوى';
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Update methods for admin panel integration
    updateFilmData(newData) {
        this.data.film = { ...this.data.film, ...newData };
        this.populateContent();
    }

    updateDirectorData(newData) {
        this.data.director = { ...this.data.director, ...newData };
        this.populateContent();
    }

    updateCastData(newCast) {
        this.data.cast = newCast;
        this.renderCastCrew();
    }

    updateGalleryData(newGallery) {
        this.data.gallery = newGallery;
        this.renderGallery();
    }

    updateSettingsData(newSettings) {
        this.data.settings = { ...this.data.settings, ...newSettings };
        this.populateContent();
    }

    // Export current data
    exportData() {
        return this.data;
    }

    // Language switching
    switchLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('preferredLang', lang);
        this.populateContent();
    }
}

// Initialize data loader
let dataLoader;
document.addEventListener('DOMContentLoaded', () => {
    dataLoader = new DataLoader();
});

// Global functions for compatibility
window.updateFilmData = (data) => dataLoader?.updateFilmData(data);
window.updateDirectorData = (data) => dataLoader?.updateDirectorData(data);
window.updateCastData = (data) => dataLoader?.updateCastData(data);
window.updateGalleryData = (data) => dataLoader?.updateGalleryData(data);
window.updateSettingsData = (data) => dataLoader?.updateSettingsData(data);