/**
 * 皮肤管理器
 * 负责管理游戏皮肤的设置、存储和应用
 */
class SkinManager {
    constructor() {
        this.defaultSkin = {
            snake: {
                headColor: '#4CAF50',
                bodyColor: '#8BC34A',
                style: 'classic', // classic, gradient, striped
                enableHeadDiff: true,
                customImage: null // 自定义蛇身图片
            },
            food: {
                color: '#F44336',
                style: 'circle', // circle, square, star
                enableAnimation: false,
                customImage: null // 自定义食物图片
            },
            background: {
                type: 'solid', // solid, gradient, grid
                primaryColor: '#fafafa',
                secondaryColor: '#e0e0e0',
                showGrid: false,
                customImage: null // 自定义背景图片
            }
        };
        
        this.currentSkin = this.loadSettings();
        this.customImages = this.loadCustomImages();
        this.listeners = new Map();
    }

    /**
     * 加载皮肤设置
     */
    loadSettings() {
        try {
            const saved = localStorage.getItem('snake-skin-settings');
            return saved ? { ...this.defaultSkin, ...JSON.parse(saved) } : { ...this.defaultSkin };
        } catch (error) {
            console.error('加载皮肤设置失败:', error);
            return { ...this.defaultSkin };
        }
    }

    /**
     * 保存皮肤设置
     */
    saveSettings() {
        try {
            localStorage.setItem('snake-skin-settings', JSON.stringify(this.currentSkin));
            this.emit('settingsChanged', this.currentSkin);
            return true;
        } catch (error) {
            console.error('保存皮肤设置失败:', error);
            return false;
        }
    }

    /**
     * 获取当前皮肤设置
     */
    getSkin() {
        return this.currentSkin;
    }

    /**
     * 更新蛇身皮肤设置
     */
    updateSnakeSkin(settings) {
        this.currentSkin.snake = { ...this.currentSkin.snake, ...settings };
        this.saveSettings();
    }

    /**
     * 更新食物皮肤设置
     */
    updateFoodSkin(settings) {
        this.currentSkin.food = { ...this.currentSkin.food, ...settings };
        this.saveSettings();
    }

    /**
     * 更新背景皮肤设置
     */
    updateBackgroundSkin(settings) {
        this.currentSkin.background = { ...this.currentSkin.background, ...settings };
        this.saveSettings();
    }

    /**
     * 应用预设皮肤方案
     */
    applyPreset(presetName) {
        const presets = this.getPresets();
        if (presets[presetName]) {
            this.currentSkin = JSON.parse(JSON.stringify(presets[presetName]));
            this.saveSettings();
            this.emit('presetApplied', presetName);
            return true;
        }
        return false;
    }

    /**
     * 获取预设皮肤方案
     */
    getPresets() {
        return {
            classic: {
                snake: {
                    headColor: '#4CAF50',
                    bodyColor: '#8BC34A',
                    style: 'classic',
                    enableHeadDiff: true
                },
                food: {
                    color: '#F44336',
                    style: 'circle',
                    enableAnimation: false
                },
                background: {
                    type: 'solid',
                    primaryColor: '#fafafa',
                    secondaryColor: '#e0e0e0',
                    showGrid: false
                }
            },
            neon: {
                snake: {
                    headColor: '#00ff00',
                    bodyColor: '#00cc00',
                    style: 'gradient',
                    enableHeadDiff: true
                },
                food: {
                    color: '#ff00ff',
                    style: 'star',
                    enableAnimation: true
                },
                background: {
                    type: 'gradient',
                    primaryColor: '#0a0a0a',
                    secondaryColor: '#1a1a2e',
                    showGrid: true
                }
            },
            minimal: {
                snake: {
                    headColor: '#333333',
                    bodyColor: '#666666',
                    style: 'classic',
                    enableHeadDiff: false
                },
                food: {
                    color: '#ff6b6b',
                    style: 'square',
                    enableAnimation: false
                },
                background: {
                    type: 'solid',
                    primaryColor: '#ffffff',
                    secondaryColor: '#f0f0f0',
                    showGrid: false
                }
            }
        };
    }

    /**
     * 重置为默认设置
     */
    resetToDefault() {
        this.currentSkin = JSON.parse(JSON.stringify(this.defaultSkin));
        this.saveSettings();
        this.emit('settingsReset');
    }

    /**
     * 事件监听器管理
     */
    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    /**
     * 移除事件监听器
     */
    off(event, callback) {
        if (this.listeners.has(event)) {
            const callbacks = this.listeners.get(event);
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
        }
    }

    /**
     * 触发事件
     */
    emit(event, data) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => callback(data));
        }
    }

    /**
     * 导出皮肤设置
     */
    exportSettings() {
        return JSON.stringify(this.currentSkin, null, 2);
    }

    /**
     * 导入皮肤设置
     */
    importSettings(settingsJson) {
        try {
            const imported = JSON.parse(settingsJson);
            if (this.validateSettings(imported)) {
                this.currentSkin = { ...this.defaultSkin, ...imported };
                this.saveSettings();
                this.emit('settingsImported');
                return true;
            }
        } catch (error) {
            console.error('导入皮肤设置失败:', error);
        }
        return false;
    }

    /**
     * 验证皮肤设置格式
     */
    validateSettings(settings) {
        return settings && 
               typeof settings === 'object' &&
               settings.snake &&
               settings.food &&
               settings.background;
    }

    /**
     * 加载自定义图片
     */
    loadCustomImages() {
        try {
            const saved = localStorage.getItem('snake-custom-images');
            return saved ? JSON.parse(saved) : {
                snake: null,
                food: null,
                background: null
            };
        } catch (error) {
            console.error('加载自定义图片失败:', error);
            return {
                snake: null,
                food: null,
                background: null
            };
        }
    }

    /**
     * 保存自定义图片
     */
    saveCustomImages() {
        try {
            localStorage.setItem('snake-custom-images', JSON.stringify(this.customImages));
            return true;
        } catch (error) {
            console.error('保存自定义图片失败:', error);
            return false;
        }
    }

    /**
     * 获取自定义图片
     */
    getCustomImages() {
        return this.customImages;
    }

    /**
     * 保存自定义图片
     */
    saveCustomImage(type, imageData) {
        if (!['snake', 'food', 'background'].includes(type)) {
            throw new Error('无效的图片类型');
        }

        this.customImages[type] = imageData;
        this.saveCustomImages();
        
        // 更新当前皮肤设置
        this.currentSkin[type].customImage = imageData;
        this.saveSettings();
        
        this.emit('customImageChanged', { type, imageData });
        return true;
    }

    /**
     * 移除自定义图片
     */
    removeCustomImage(type) {
        if (!['snake', 'food', 'background'].includes(type)) {
            throw new Error('无效的图片类型');
        }

        this.customImages[type] = null;
        this.currentSkin[type].customImage = null;
        this.saveCustomImages();
        this.saveSettings();
        
        this.emit('customImageRemoved', { type });
        return true;
    }

    /**
     * 检查是否有自定义图片
     */
    hasCustomImage(type) {
        return this.customImages && this.customImages[type] !== null;
    }

    /**
     * 清理所有自定义图片
     */
    clearCustomImages() {
        this.customImages = {
            snake: null,
            food: null,
            background: null
        };
        
        // 清理皮肤设置中的自定义图片
        this.currentSkin.snake.customImage = null;
        this.currentSkin.food.customImage = null;
        this.currentSkin.background.customImage = null;
        
        this.saveCustomImages();
        this.saveSettings();
        
        this.emit('customImagesCleared');
        return true;
    }

    /**
     * 获取图片存储使用情况
     */
    getImageStorageInfo() {
        let totalSize = 0;
        let imageCount = 0;

        Object.values(this.customImages).forEach(imageData => {
            if (imageData) {
                // 估算 DataURL 的大小（字符数 * 0.75 字节）
                totalSize += imageData.length * 0.75;
                imageCount++;
            }
        });

        return {
            totalSize: Math.round(totalSize),
            totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
            imageCount,
            maxStorageMB: 10, // 假设最大10MB
            usagePercentage: Math.round((totalSize / (10 * 1024 * 1024)) * 100)
        };
    }

    /**
     * 压缩和优化图片
     */
    async optimizeImage(imageData, maxSize = 800, quality = 0.8) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                // 计算缩放比例
                let { width, height } = img;
                if (width > maxSize || height > maxSize) {
                    const ratio = Math.min(maxSize / width, maxSize / height);
                    width *= ratio;
                    height *= ratio;
                }

                canvas.width = width;
                canvas.height = height;

                // 绘制缩放后的图片
                ctx.drawImage(img, 0, 0, width, height);

                // 转换为压缩后的 DataURL
                const optimizedDataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve(optimizedDataUrl);
            };
            img.onerror = () => reject(new Error('图片加载失败'));
            img.src = imageData;
        });
    }

    /**
     * 验证图片数据
     */
    validateImageData(imageData) {
        if (!imageData || typeof imageData !== 'string') {
            return false;
        }

        // 检查是否是有效的 DataURL
        const dataUrlPattern = /^data:image\/(jpeg|png|gif|webp);base64,/;
        return dataUrlPattern.test(imageData);
    }

    /**
     * 导出完整的皮肤配置（包括图片）
     */
    exportFullSettings() {
        const exportData = {
            skin: this.currentSkin,
            customImages: this.customImages,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };

        return JSON.stringify(exportData, null, 2);
    }

    /**
     * 导入完整的皮肤配置（包括图片）
     */
    importFullSettings(exportDataJson) {
        try {
            const importData = JSON.parse(exportDataJson);
            
            // 验证导入数据格式
            if (!importData.skin || !importData.customImages) {
                throw new Error('无效的皮肤配置文件格式');
            }

            // 导入皮肤设置
            this.currentSkin = { ...this.defaultSkin, ...importData.skin };
            
            // 导入自定义图片
            this.customImages = { ...importData.customImages };
            
            // 保存设置
            this.saveSettings();
            this.saveCustomImages();
            
            this.emit('settingsImported');
            this.emit('customImagesImported');
            
            return true;
        } catch (error) {
            console.error('导入皮肤配置失败:', error);
            return false;
        }
    }
}

// 导出为全局变量
window.SkinManager = SkinManager;
