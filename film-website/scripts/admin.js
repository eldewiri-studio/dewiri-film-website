// Admin Panel JavaScript
class AdminPanel {
    constructor() {
        this.currentTab = 'film-info';
        this.isDirty = false;
        this.data = {};
        this.init();
    }

    init() {
        this.loadData();
        this.bindEvents();
        this.renderCastCrew();
        this.renderGallery();
    }

    // Data Management
    loadData() {
        // Load from localStorage or default data
        const savedData = localStorage.getItem('adminData');
        if (savedData) {
            this.data = JSON.parse(savedData);
        } else {
            this.data = this.getDefaultData();
        }
        this.populateForm();
    }

    getDefaultData() {
        return {
            film: {
                titleAr: 'يا مرايتي.. يا مرايتي.. مين أوحش مني!',
                titleEn: 'Oh Mirror, Mirror... Who Is Worse Than Me!',
                duration: '24:45',
                year: '2025',
                genre: 'دراما نفسية، مونولوج نسوي وجودي، كوميديا سوداء، فانتازيا',
                synopsisAr: 'فيلم يستكشف الهوية والأنوثة من خلال منظور نسوي',
                synopsisEn: 'A film that explores identity and femininity through a feminist perspective'
            },
            director: {
                nameAr: 'طارق الدويري',
                nameEn: 'Tarek El Dewiri',
                award: 'جائزة الدولة 2006',
                bioAr: 'مخرج وكاتب مصري حاصل على جائزة الدولة للمسرح عام 2006',
                bioEn: 'Egyptian director and screenwriter who received the State Award for Theater in 2006'
            },
            cast: [
                {
                    nameAr: 'نادلين إميل',
                    nameEn: 'Nadine Emile',
                    role: 'Nousa'
                },
                {
                    nameAr: 'شيماء فوزي',
                    nameEn: 'Shimaa Fawzy',
                    role: 'Rouka'
                },
                {
                    nameAr: 'شذا شريت',
                    nameEn: 'Shaza Shereet',
                    role: 'Nouga'
                }
            ],
            crew: [],
            pressKit: {
                summaryAr: 'ملخص صحفي عن الفيلم',
                summaryEn: 'Press summary about the film',
                productionAr: 'معلومات الإنتاج',
                productionEn: 'Production information'
            },
            settings: {
                email1: 'tarekdewiri2017@gmail.com',
                email2: 'dewiristudio1999@gmail.com',
                phone1: '01224457888',
                phone2: '01285594006',
                defaultLanguage: 'ar',
                primaryColor: '#C09A50'
            },
            gallery: []
        };
    }

    saveData() {
        localStorage.setItem('adminData', JSON.stringify(this.data));
        this.isDirty = false;
        this.showToast('تم حفظ البيانات بنجاح', 'success');
    }

    // Form Population
    populateForm() {
        // Film Info
        document.getElementById('filmTitleAr').value = this.data.film.titleAr;
        document.getElementById('filmTitleEn').value = this.data.film.titleEn;
        document.getElementById('filmDuration').value = this.data.film.duration;
        document.getElementById('filmYear').value = this.data.film.year;
        document.getElementById('filmGenre').value = this.data.film.genre;
        document.getElementById('filmSynopsisAr').value = this.data.film.synopsisAr;
        document.getElementById('filmSynopsisEn').value = this.data.film.synopsisEn;

        // Director
        document.getElementById('directorNameAr').value = this.data.director.nameAr;
        document.getElementById('directorNameEn').value = this.data.director.nameEn;
        document.getElementById('directorAward').value = this.data.director.award;
        document.getElementById('directorBioAr').value = this.data.director.bioAr;
        document.getElementById('directorBioEn').value = this.data.director.bioEn;

        // Press Kit
        document.getElementById('pressSummaryAr').value = this.data.pressKit.summaryAr;
        document.getElementById('pressSummaryEn').value = this.data.pressKit.summaryEn;
        document.getElementById('productionInfoAr').value = this.data.pressKit.productionAr;
        document.getElementById('productionInfoEn').value = this.data.pressKit.productionEn;

        // Settings
        document.getElementById('contactEmail1').value = this.data.settings.email1;
        document.getElementById('contactEmail2').value = this.data.settings.email2;
        document.getElementById('contactPhone1').value = this.data.settings.phone1;
        document.getElementById('contactPhone2').value = this.data.settings.phone2;
        document.getElementById('defaultLanguage').value = this.data.settings.defaultLanguage;
        document.getElementById('primaryColor').value = this.data.settings.primaryColor;
    }

    collectFormData() {
        // Film Info
        this.data.film.titleAr = document.getElementById('filmTitleAr').value;
        this.data.film.titleEn = document.getElementById('filmTitleEn').value;
        this.data.film.duration = document.getElementById('filmDuration').value;
        this.data.film.year = document.getElementById('filmYear').value;
        this.data.film.genre = document.getElementById('filmGenre').value;
        this.data.film.synopsisAr = document.getElementById('filmSynopsisAr').value;
        this.data.film.synopsisEn = document.getElementById('filmSynopsisEn').value;

        // Director
        this.data.director.nameAr = document.getElementById('directorNameAr').value;
        this.data.director.nameEn = document.getElementById('directorNameEn').value;
        this.data.director.award = document.getElementById('directorAward').value;
        this.data.director.bioAr = document.getElementById('directorBioAr').value;
        this.data.director.bioEn = document.getElementById('directorBioEn').value;

        // Press Kit
        this.data.pressKit.summaryAr = document.getElementById('pressSummaryAr').value;
        this.data.pressKit.summaryEn = document.getElementById('pressSummaryEn').value;
        this.data.pressKit.productionAr = document.getElementById('productionInfoAr').value;
        this.data.pressKit.productionEn = document.getElementById('productionInfoEn').value;

        // Settings
        this.data.settings.email1 = document.getElementById('contactEmail1').value;
        this.data.settings.email2 = document.getElementById('contactEmail2').value;
        this.data.settings.phone1 = document.getElementById('contactPhone1').value;
        this.data.settings.phone2 = document.getElementById('contactPhone2').value;
        this.data.settings.defaultLanguage = document.getElementById('defaultLanguage').value;
        this.data.settings.primaryColor = document.getElementById('primaryColor').value;
    }

    // Event Binding
    bindEvents() {
        // Tab Navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Form Input Handlers
        document.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('input', () => this.markDirty());
        });

        // Save Button
        document.getElementById('saveAllBtn').addEventListener('click', () => this.saveAll());

        // Preview Button
        document.getElementById('previewBtn').addEventListener('click', () => this.previewSite());

        // Logout Button
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());

        // Add Cast/Crew Buttons
        document.getElementById('addCastBtn').addEventListener('click', () => this.openMemberModal('cast'));
        document.getElementById('addCrewBtn').addEventListener('click', () => this.openMemberModal('crew'));

        // Image Upload
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');

        uploadArea.addEventListener('click', () => imageInput.click());
        imageInput.addEventListener('change', (e) => this.handleImageUpload(e));

        // Drag and Drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            this.handleImageUpload(e);
        });

        // Modal Events
        document.querySelector('.close').addEventListener('click', () => this.closeModal());
        document.getElementById('saveMemberBtn').addEventListener('click', () => this.saveMember());
        document.getElementById('cancelMemberBtn').addEventListener('click', () => this.closeModal());

        // Backup/Import
        document.getElementById('exportDataBtn').addEventListener('click', () => this.exportData());
        document.getElementById('importDataBtn').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });
        document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));

        // Close modal on outside click
        document.getElementById('memberModal').addEventListener('click', (e) => {
            if (e.target.id === 'memberModal') {
                this.closeModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.saveAll();
                        break;
                }
            }
        });
    }

    // Tab Management
    switchTab(tabId) {
        // Update active tab
        document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
        document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

        // Update active content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');

        this.currentTab = tabId;
    }

    // Form Management
    markDirty() {
        this.isDirty = true;
        this.collectFormData();
    }

    saveAll() {
        this.collectFormData();
        this.showLoading();
        
        setTimeout(() => {
            this.saveData();
            this.hideLoading();
        }, 1000);
    }

    // Preview Function
    previewSite() {
        window.open('index.html', '_blank');
    }

    // Cast and Crew Management
    renderCastCrew() {
        const castGrid = document.getElementById('castGrid');
        const crewGrid = document.getElementById('crewGrid');

        castGrid.innerHTML = this.data.cast.map((member, index) => this.createMemberCard(member, index, 'cast')).join('');
        crewGrid.innerHTML = this.data.crew.map((member, index) => this.createMemberCard(member, index, 'crew')).join('');

        // Bind delete events
        document.querySelectorAll('.delete-member').forEach(btn => {
            btn.addEventListener('click', (e) => this.deleteMember(e));
        });
    }

    createMemberCard(member, index, type) {
        return `
            <div class="member-card">
                ${member.photo ? `<img src="${member.photo}" alt="${member.nameAr}" class="member-photo">` : 
                  '<div class="member-photo" style="background: var(--primary-color); display: flex; align-items: center; justify-content: center;"><i class="fas fa-user" style="color: var(--background);"></i></div>'}
                <div class="member-name-ar">${member.nameAr}</div>
                <div class="member-name-en">${member.nameEn}</div>
                <div class="member-role">${member.role}</div>
                <div class="member-actions">
                    <button class="btn btn-secondary" onclick="admin.editMember('${type}', ${index})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-danger delete-member" data-type="${type}" data-index="${index}">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </div>
        `;
    }

    openMemberModal(type) {
        this.modalType = type;
        document.getElementById('memberModal').classList.add('show');
        document.getElementById('modalTitle').textContent = type === 'cast' ? 'إضافة ممثل جديد' : 'إضافة عضو فريق جديد';
        
        // Clear form
        document.getElementById('memberNameAr').value = '';
        document.getElementById('memberNameEn').value = '';
        document.getElementById('memberRole').value = '';
        document.getElementById('memberPhoto').value = '';
        this.editIndex = -1;
    }

    closeModal() {
        document.getElementById('memberModal').classList.remove('show');
    }

    saveMember() {
        const nameAr = document.getElementById('memberNameAr').value;
        const nameEn = document.getElementById('memberNameEn').value;
        const role = document.getElementById('memberRole').value;
        const photo = document.getElementById('memberPhoto').files[0];

        if (!nameAr || !nameEn || !role) {
            this.showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }

        const member = { nameAr, nameEn, role };

        if (photo) {
            const reader = new FileReader();
            reader.onload = (e) => {
                member.photo = e.target.result;
                this.addMember(member);
            };
            reader.readAsDataURL(photo);
        } else {
            this.addMember(member);
        }
    }

    addMember(member) {
        if (this.editIndex >= 0) {
            this.data[this.modalType][this.editIndex] = member;
        } else {
            this.data[this.modalType].push(member);
        }
        
        this.renderCastCrew();
        this.closeModal();
        this.markDirty();
        this.showToast(`تم ${this.editIndex >= 0 ? 'تحديث' : 'إضافة'} العضو بنجاح`, 'success');
    }

    deleteMember(e) {
        const type = e.target.dataset.type;
        const index = parseInt(e.target.dataset.index);
        
        if (confirm('هل أنت متأكد من حذف هذا العضو؟')) {
            this.data[type].splice(index, 1);
            this.renderCastCrew();
            this.markDirty();
            this.showToast('تم حذف العضو بنجاح', 'success');
        }
    }

    editMember(type, index) {
        const member = this.data[type][index];
        this.openMemberModal(type);
        this.editIndex = index;
        
        document.getElementById('memberNameAr').value = member.nameAr;
        document.getElementById('memberNameEn').value = member.nameEn;
        document.getElementById('memberRole').value = member.role;
    }

    // Image Upload Management
    handleImageUpload(e) {
        const files = e.target.files || e.dataTransfer.files;
        
        if (files.length === 0) return;

        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) {
                this.showToast(`الملف ${file.name} ليس صورة صالحة`, 'error');
                return;
            }

            if (file.size > 10 * 1024 * 1024) {
                this.showToast(`حجم الصورة ${file.name} كبير جداً (حد أقصى 10MB)`, 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const imageData = {
                    src: e.target.result,
                    name: file.name,
                    type: 'gallery'
                };
                
                this.data.gallery.push(imageData);
                this.renderGallery();
                this.markDirty();
                this.showToast(`تم رفع الصورة ${file.name} بنجاح`, 'success');
            };
            reader.readAsDataURL(file);
        });
    }

    renderGallery() {
        const gallery = document.getElementById('currentGallery');
        gallery.innerHTML = this.data.gallery.map((image, index) => `
            <div class="gallery-item">
                <img src="${image.src}" alt="${image.name}" loading="lazy">
                <div class="gallery-item-actions">
                    <button class="btn btn-danger" onclick="admin.deleteImage(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    deleteImage(index) {
        if (confirm('هل أنت متأكد من حذف هذه الصورة؟')) {
            this.data.gallery.splice(index, 1);
            this.renderGallery();
            this.markDirty();
            this.showToast('تم حذف الصورة بنجاح', 'success');
        }
    }

    // Backup and Import
    exportData() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `film-website-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        this.showToast('تم تصدير البيانات بنجاح', 'success');
    }

    importData(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                this.data = { ...this.data, ...importedData };
                this.populateForm();
                this.renderCastCrew();
                this.renderGallery();
                this.showToast('تم استيراد البيانات بنجاح', 'success');
            } catch (error) {
                this.showToast('خطأ في ملف الاستيراد', 'error');
            }
        };
        reader.readAsText(file);
    }

    // Utility Functions
    showLoading() {
        document.getElementById('loadingOverlay').classList.add('show');
    }

    hideLoading() {
        document.getElementById('loadingOverlay').classList.remove('show');
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        const messageEl = toast.querySelector('.toast-message');
        const iconEl = toast.querySelector('.toast-icon');
        
        messageEl.textContent = message;
        toast.className = `toast ${type} show`;
        
        // Set icon based on type
        switch(type) {
            case 'success':
                iconEl.className = 'toast-icon fas fa-check-circle';
                break;
            case 'error':
                iconEl.className = 'toast-icon fas fa-exclamation-circle';
                break;
            case 'warning':
                iconEl.className = 'toast-icon fas fa-exclamation-triangle';
                break;
            default:
                iconEl.className = 'toast-icon fas fa-info-circle';
        }
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }

    logout() {
        if (this.isDirty && !confirm('لديك تغييرات غير محفوظة. هل أنت متأكد من الخروج؟')) {
            return;
        }
        
        // In a real app, this would clear the session
        this.showToast('تم تسجيل الخروج بنجاح', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    // Generate HTML for the main site
    generateMainSiteHTML() {
        const html = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${this.data.film.titleAr} - El Dewiri Studio</title>
    <!-- Include all existing CSS and JS files -->
    <link rel="stylesheet" href="styles/main.css">
    <link rel="stylesheet" href="styles/components.css">
    <link rel="stylesheet" href="styles/animations.css">
</head>
<body>
    <!-- Hero Section -->
    <section class="hero">
        <h1>${this.data.film.titleAr}</h1>
        <h2>${this.data.film.titleEn}</h2>
        <p>${this.data.film.duration} • ${this.data.film.year}</p>
    </section>
    
    <!-- About Section -->
    <section class="about">
        <h2>عن الفيلم</h2>
        <p>${this.data.film.synopsisAr}</p>
        <p class="en">${this.data.film.synopsisEn}</p>
    </section>
    
    <!-- Cast Section -->
    <section class="cast">
        <h2>فريق العمل</h2>
        <div class="cast-grid">
            ${this.data.cast.map(member => `
                <div class="cast-member">
                    ${member.photo ? `<img src="${member.photo}" alt="${member.nameAr}">` : ''}
                    <h3>${member.nameAr}</h3>
                    <p class="en">${member.nameEn}</p>
                    <span>${member.role}</span>
                </div>
            `).join('')}
        </div>
    </section>
    
    <!-- Gallery Section -->
    <section class="gallery">
        <h2>معرض الصور</h2>
        <div class="gallery-grid">
            ${this.data.gallery.map(image => `
                <div class="gallery-item">
                    <img src="${image.src}" alt="${image.name}">
                </div>
            `).join('')}
        </div>
    </section>
    
    <!-- Contact Section -->
    <section class="contact">
        <h2>اتصل بنا</h2>
        <p>البريد الإلكتروني: ${this.data.settings.email1}, ${this.data.settings.email2}</p>
        <p>الهاتف: ${this.data.settings.phone1}, ${this.data.settings.phone2}</p>
    </section>
    
    <script src="scripts/main.js"></script>
    <script src="scripts/gallery.js"></script>
    <script src="scripts/animations.js"></script>
</body>
</html>`;
        
        return html;
    }

    // Update main site
    updateMainSite() {
        const html = this.generateMainSiteHTML();
        // In a real implementation, this would update the main site files
        console.log('Generated HTML:', html);
        this.showToast('تم تحديث الموقع الرئيسي', 'success');
    }
}

// Initialize Admin Panel
let admin;
document.addEventListener('DOMContentLoaded', () => {
    admin = new AdminPanel();
});

// Utility functions for global access
window.admin = {
    editMember: (type, index) => admin.editMember(type, index),
    deleteImage: (index) => admin.deleteImage(index)
};