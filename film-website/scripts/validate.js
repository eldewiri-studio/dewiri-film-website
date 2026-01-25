#!/usr/bin/env node

/**
 * Script to validate the film website
 * Checks HTML, CSS, JS, and data files
 */

const fs = require('fs');
const path = require('path');

class WebsiteValidator {
    constructor() {
        this.errors = [];
        this.warnings = [];
        this.success = [];
    }

    async validate() {
        console.log('🔍 بدء فحص موقع فيلم مرايتي...\n');

        await this.checkRequiredFiles();
        await this.validateHTML();
        await this.validateCSS();
        await this.validateJS();
        await this.validateData();
        await this.checkImages();
        await this.checkLinks();

        this.printResults();
        return this.errors.length === 0;
    }

    checkRequiredFiles() {
        const requiredFiles = [
            'index.html',
            'admin.html',
            'data.json',
            'styles/main.css',
            'styles/components.css',
            'styles/animations.css',
            'styles/admin.css',
            'styles/notifications.css',
            'scripts/main.js',
            'scripts/gallery.js',
            'scripts/animations.js',
            'scripts/admin.js',
            'scripts/data-loader.js',
            'README.md',
            'ADMIN-GUIDE.md'
        ];

        requiredFiles.forEach(file => {
            if (fs.existsSync(file)) {
                this.success.push(`✅ ${file} موجود`);
            } else {
                this.errors.push(`❌ ${file} مفقود`);
            }
        });
    }

    validateHTML() {
        const htmlFiles = ['index.html', 'admin.html'];
        
        htmlFiles.forEach(file => {
            if (!fs.existsSync(file)) return;

            const content = fs.readFileSync(file, 'utf8');
            
            // Check for basic HTML structure
            if (!content.includes('<!DOCTYPE html>')) {
                this.errors.push(`❌ ${file}: يفتقر إلى DOCTYPE declaration`);
            }

            if (!content.includes('<html lang=')) {
                this.warnings.push(`⚠️ ${file}: يفتقر إلى lang attribute`);
            }

            if (!content.includes('<meta charset="UTF-8">')) {
                this.errors.push(`❌ ${file}: يفتقر إلى charset meta tag`);
            }

            if (!content.includes('<meta name="viewport"')) {
                this.errors.push(`❌ ${file}: يفتقر إلى viewport meta tag`);
            }

            if (!content.includes('styles/')) {
                this.errors.push(`❌ ${file}: لا يحتوي على روابط CSS`);
            }

            if (!content.includes('scripts/')) {
                this.errors.push(`❌ ${file}: لا يحتوي على روابط JavaScript`);
            }

            this.success.push(`✅ ${file}: HTML structure صحيح`);
        });
    }

    validateCSS() {
        const cssFiles = [
            'styles/main.css',
            'styles/components.css', 
            'styles/animations.css',
            'styles/admin.css',
            'styles/notifications.css'
        ];

        cssFiles.forEach(file => {
            if (!fs.existsSync(file)) return;

            const content = fs.readFileSync(file, 'utf8');
            
            if (content.length < 100) {
                this.warnings.push(`⚠️ ${file}: الملف يبدو فارغاً أو صغيراً جداً`);
            }

            if (!content.includes(':root') && !file.includes('admin') && !file.includes('notifications')) {
                this.warnings.push(`⚠️ ${file}: لا يحتوي على CSS custom properties`);
            }

            this.success.push(`✅ ${file}: CSS structure صحيح`);
        });
    }

    validateJS() {
        const jsFiles = [
            'scripts/main.js',
            'scripts/gallery.js',
            'scripts/animations.js',
            'scripts/admin.js',
            'scripts/data-loader.js'
        ];

        jsFiles.forEach(file => {
            if (!fs.existsSync(file)) return;

            const content = fs.readFileSync(file, 'utf8');
            
            if (content.length < 50) {
                this.warnings.push(`⚠️ ${file}: الملف يبدو فارغاً أو صغيراً جداً`);
            }

            if (content.includes('console.log') && !file.includes('admin')) {
                this.warnings.push(`⚠️ ${file}: يحتوي على console.log statements`);
            }

            this.success.push(`✅ ${file}: JavaScript structure صحيح`);
        });
    }

    validateData() {
        const dataFile = 'data.json';
        
        if (!fs.existsSync(dataFile)) {
            this.errors.push(`❌ ${dataFile} مفقود`);
            return;
        }

        try {
            const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
            
            const requiredSections = ['film', 'director', 'cast', 'settings', 'gallery'];
            requiredSections.forEach(section => {
                if (data[section]) {
                    this.success.push(`✅ ${dataFile}: قسم ${section} موجود`);
                } else {
                    this.errors.push(`❌ ${dataFile}: قسم ${section} مفقود`);
                }
            });

        } catch (error) {
            this.errors.push(`❌ ${dataFile}: خطأ في JSON format - ${error.message}`);
        }
    }

    checkImages() {
        const imageDir = 'assets/images';
        
        if (!fs.existsSync(imageDir)) {
            this.warnings.push(`⚠️ ${imageDir}: مجلد الصور غير موجود`);
            return;
        }

        const images = fs.readdirSync(imageDir).filter(file => 
            /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file)
        );

        if (images.length === 0) {
            this.warnings.push(`⚠️ ${imageDir}: لا توجد صور`);
        } else {
            this.success.push(`✅ ${imageDir}: يحتوي على ${images.length} صورة`);
        }
    }

    checkLinks() {
        const indexContent = fs.readFileSync('index.html', 'utf8');
        const adminContent = fs.readFileSync('admin.html', 'utf8');

        // Check for internal links
        const internalLinks = indexContent.match(/href="#[^"]*"/g) || [];
        if (internalLinks.length > 0) {
            this.success.push(`✅ الموقع: يحتوي على ${internalLinks.length} رابط داخلي`);
        }

        // Check for external resources
        const externalResources = (indexContent + adminContent).match(/https?:\/\//g) || [];
        if (externalResources.length > 0) {
            this.warnings.push(`⚠️ الموقع: يحتوي على ${externalResources.length} مورد خارجي`);
        }
    }

    printResults() {
        console.log('\n📊 نتائج الفحص:\n');

        if (this.success.length > 0) {
            console.log('✅ العناصر الناجحة:');
            this.success.forEach(item => console.log(`   ${item}`));
        }

        if (this.warnings.length > 0) {
            console.log('\n⚠️ التحذيرات:');
            this.warnings.forEach(item => console.log(`   ${item}`));
        }

        if (this.errors.length > 0) {
            console.log('\n❌ الأخطاء:');
            this.errors.forEach(item => console.log(`   ${item}`));
        }

        console.log('\n📈 ملخص الفحص:');
        console.log(`   ✅ نجح: ${this.success.length}`);
        console.log(`   ⚠️ تحذيرات: ${this.warnings.length}`);
        console.log(`   ❌ أخطاء: ${this.errors.length}`);

        if (this.errors.length === 0) {
            console.log('\n🎉 الموقع جاهز للنشر!');
        } else {
            console.log('\n⚠️ يجب إصلاح الأخطاء قبل النشر');
        }
    }
}

// Run validation
if (require.main === module) {
    const validator = new WebsiteValidator();
    validator.validate().then(success => {
        process.exit(success ? 0 : 1);
    });
}

module.exports = WebsiteValidator;