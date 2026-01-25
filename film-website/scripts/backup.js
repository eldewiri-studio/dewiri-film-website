#!/usr/bin/env node

/**
 * Script to create backups of the film website
 * Creates timestamped backups of all important files
 */

const fs = require('fs');
const path = require('path');

class WebsiteBackup {
    constructor() {
        this.timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        this.backupDir = `backups/backup-${this.timestamp}`;
    }

    async createBackup() {
        console.log('💾 بدء إنشاء نسخة احتياطية...\n');

        // Create backup directory
        this.createBackupDirectory();

        // Copy important files
        await this.copyFiles();
        await this.createMetadata();
        await this.validateBackup();

        console.log(`\n✅ تم إنشاء النسخة الاحتياطية في: ${this.backupDir}`);
        this.printSummary();
    }

    createBackupDirectory() {
        if (!fs.existsSync('backups')) {
            fs.mkdirSync('backups', { recursive: true });
        }
        fs.mkdirSync(this.backupDir, { recursive: true });
        console.log(`📁 تم إنشاء مجلد النسخة الاحتياطية: ${this.backupDir}`);
    }

    async copyFiles() {
        const filesToBackup = [
            // Core files
            { src: 'index.html', dest: 'index.html' },
            { src: 'admin.html', dest: 'admin.html' },
            { src: 'data.json', dest: 'data.json' },
            
            // Directories
            { src: 'styles', dest: 'styles' },
            { src: 'scripts', dest: 'scripts' },
            { src: 'assets', dest: 'assets' },
            
            // Documentation
            { src: 'README.md', dest: 'README.md' },
            { src: 'ADMIN-GUIDE.md', dest: 'ADMIN-GUIDE.md' },
            { src: 'QUICK-ADMIN-GUIDE.md', dest: 'QUICK-ADMIN-GUIDE.md' },
            { src: 'HOSTING-GUIDE.md', dest: 'HOSTING-GUIDE.md' },
            { src: 'PROJECT-SUMMARY.md', dest: 'PROJECT-SUMMARY.md' },
            
            // Config files
            { src: 'package.json', dest: 'package.json' },
            { src: '.gitignore', dest: '.gitignore' },
            { src: 'sitemap.xml', dest: 'sitemap.xml' },
            { src: 'robots.txt', dest: 'robots.txt' }
        ];

        for (const file of filesToBackup) {
            await this.copyFile(file.src, file.dest);
        }
    }

    async copyFile(src, dest) {
        const fullSrc = path.join(process.cwd(), src);
        const fullDest = path.join(this.backupDir, dest);

        try {
            if (fs.existsSync(fullSrc)) {
                if (fs.statSync(fullSrc).isDirectory()) {
                    // Copy directory recursively
                    await this.copyDirectory(fullSrc, fullDest);
                } else {
                    // Copy single file
                    fs.copyFileSync(fullSrc, fullDest);
                }
                console.log(`📄 تم نسخ: ${src}`);
            } else {
                console.log(`⚠️ لم يتم العثور على: ${src}`);
            }
        } catch (error) {
            console.log(`❌ خطأ في نسخ ${src}: ${error.message}`);
        }
    }

    async copyDirectory(src, dest) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }

        const items = fs.readdirSync(src);
        for (const item of items) {
            const srcPath = path.join(src, item);
            const destPath = path.join(dest, item);
            
            if (fs.statSync(srcPath).isDirectory()) {
                await this.copyDirectory(srcPath, destPath);
            } else {
                fs.copyFileSync(srcPath, destPath);
            }
        }
    }

    async createMetadata() {
        const metadata = {
            backupInfo: {
                timestamp: this.timestamp,
                createdAt: new Date().toISOString(),
                version: '1.0.0',
                website: 'يا مرايتي.. يا مرايتي.. مين أوحش مني!',
                director: 'طارق الدويري',
                studio: 'El Dewiri Studio'
            },
            fileList: await this.getFileList(),
            stats: await this.getStats(),
            notes: [
                'هذه نسخة احتياطية من موقع فيلم مرايتي',
                'تم إنشاؤها تلقائياً بواسطة نظام النسخ الاحتياطي',
                'تأكد من فحص الملفات بعد الاستعادة'
            ]
        };

        fs.writeFileSync(
            path.join(this.backupDir, 'backup-info.json'),
            JSON.stringify(metadata, null, 2)
        );

        console.log('📋 تم إنشاء ملف معلومات النسخة الاحتياطية');
    }

    async getFileList() {
        const fileList = [];
        
        const walk = (dir, baseDir = '') => {
            const items = fs.readdirSync(dir);
            for (const item of items) {
                const fullPath = path.join(dir, item);
                const relativePath = path.join(baseDir, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    fileList.push({ path: relativePath, type: 'directory', size: stat.size });
                    walk(fullPath, relativePath);
                } else {
                    fileList.push({ 
                        path: relativePath, 
                        type: 'file', 
                        size: stat.size,
                        modified: stat.mtime.toISOString()
                    });
                }
            }
        };

        walk(this.backupDir);
        return fileList;
    }

    async getStats() {
        const stats = {
            totalFiles: 0,
            totalSize: 0,
            largestFile: '',
            largestSize: 0,
            fileTypes: {}
        };

        const fileList = await this.getFileList();
        for (const file of fileList) {
            if (file.type === 'file') {
                stats.totalFiles++;
                stats.totalSize += file.size;
                
                if (file.size > stats.largestSize) {
                    stats.largestSize = file.size;
                    stats.largestFile = file.path;
                }
                
                const ext = path.extname(file.path).toLowerCase();
                stats.fileTypes[ext] = (stats.fileTypes[ext] || 0) + 1;
            }
        }

        return stats;
    }

    async validateBackup() {
        const requiredFiles = [
            'index.html',
            'admin.html',
            'data.json',
            'styles/main.css',
            'scripts/main.js',
            'README.md',
            'backup-info.json'
        ];

        let allValid = true;
        for (const file of requiredFiles) {
            const filePath = path.join(this.backupDir, file);
            if (!fs.existsSync(filePath)) {
                console.log(`❌ ملف مفقود في النسخة الاحتياطية: ${file}`);
                allValid = false;
            }
        }

        if (allValid) {
            console.log('✅ النسخة الاحتياطية صحيحة');
        }

        return allValid;
    }

    printSummary() {
        console.log('\n📊 ملخص النسخة الاحتياطية:');
        console.log(`   📁 المجلد: ${this.backupDir}`);
        console.log(`   🕒 الوقت: ${new Date().toISOString()}`);
        console.log(`   📄 الملفات: تحقق من backup-info.json للتفاصيل`);
    }

    static async restore(backupPath) {
        console.log(`🔄 بدء استعادة النسخة الاحتياطية: ${backupPath}\n`);

        if (!fs.existsSync(backupPath)) {
            throw new Error(`لم يتم العثور على النسخة الاحتياطية: ${backupPath}`);
        }

        // Create restore directory
        const restoreDir = `restore-${Date.now()}`;
        fs.mkdirSync(restoreDir, { recursive: true });

        // Copy backup to restore directory
        const backupContents = fs.readdirSync(backupPath);
        for (const item of backupContents) {
            const srcPath = path.join(backupPath, item);
            const destPath = path.join(restoreDir, item);
            
            if (fs.statSync(srcPath).isDirectory()) {
                fs.cpSync(srcPath, destPath, { recursive: true });
            } else {
                fs.copyFileSync(srcPath, destPath);
            }
            console.log(`📄 تم استعادة: ${item}`);
        }

        console.log(`\n✅ تم استعادة النسخة الاحتياطية في: ${restoreDir}`);
        console.log(`📋 راجع ملف backup-info.json للتفاصيل`);
    }
}

// Handle command line arguments
if (require.main === module) {
    const args = process.argv.slice(2);
    const command = args[0];

    if (command === 'restore') {
        const backupPath = args[1];
        if (!backupPath) {
            console.log('❌ يجب تحديد مسار النسخة الاحتياطية');
            console.log('الاستخدام: node scripts/backup.js restore <مسار-النسخة-الاحتياطية>');
            process.exit(1);
        }
        WebsiteBackup.restore(backupPath);
    } else {
        // Create backup
        const backup = new WebsiteBackup();
        backup.createBackup();
    }
}

module.exports = WebsiteBackup;