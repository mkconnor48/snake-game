/**
 * 图片处理器
 * 负责图片的上传、裁剪、缩放和处理
 */
class ImageProcessor {
    constructor() {
        this.maxFileSize = 5 * 1024 * 1024; // 5MB
        this.supportedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    }

    /**
     * 验证图片文件
     */
    validateImageFile(file) {
        // 检查文件类型
        if (!this.supportedFormats.includes(file.type)) {
            throw new Error('不支持的图片格式，请使用 JPG、PNG、GIF 或 WebP 格式');
        }

        // 检查文件大小
        if (file.size > this.maxFileSize) {
            throw new Error('图片文件大小不能超过 5MB');
        }

        return true;
    }

    /**
     * 将文件转换为 DataURL
     */
    fileToDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(new Error('图片读取失败'));
            reader.readAsDataURL(file);
        });
    }

    /**
     * 将 DataURL 转换为 Image 对象
     */
    dataURLToImage(dataURL) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('图片加载失败'));
            img.src = dataURL;
        });
    }

    /**
     * 缩放图片
     */
    resizeImage(img, maxWidth, maxHeight) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        let { width, height } = img;

        // 计算缩放比例
        if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width *= ratio;
            height *= ratio;
        }

        canvas.width = width;
        canvas.height = height;

        // 使用高质量缩放
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        return canvas;
    }

    /**
     * 裁剪图片为正方形
     */
    cropToSquare(img, size = 200) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = size;
        canvas.height = size;

        // 计算裁剪区域
        const sourceSize = Math.min(img.width, img.height);
        const sourceX = (img.width - sourceSize) / 2;
        const sourceY = (img.height - sourceSize) / 2;

        ctx.drawImage(img, sourceX, sourceY, sourceSize, sourceSize, 0, 0, size, size);

        return canvas;
    }

    /**
     * 创建圆形裁剪
     */
    cropToCircle(img, size = 200) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = size;
        canvas.height = size;

        // 创建圆形裁剪路径
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // 计算源图片裁剪区域
        const sourceSize = Math.min(img.width, img.height);
        const sourceX = (img.width - sourceSize) / 2;
        const sourceY = (img.height - sourceSize) / 2;

        ctx.drawImage(img, sourceX, sourceY, sourceSize, sourceSize, 0, 0, size, size);

        return canvas;
    }

    /**
     * 应用滤镜效果
     */
    applyFilter(canvas, filterType) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        switch (filterType) {
            case 'grayscale':
                for (let i = 0; i < data.length; i += 4) {
                    const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
                    data[i] = gray;
                    data[i + 1] = gray;
                    data[i + 2] = gray;
                }
                break;

            case 'sepia':
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];

                    data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189));
                    data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168));
                    data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131));
                }
                break;

            case 'invert':
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = 255 - data[i];
                    data[i + 1] = 255 - data[i + 1];
                    data[i + 2] = 255 - data[i + 2];
                }
                break;

            case 'brightness':
                const brightness = 30;
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = Math.min(255, data[i] + brightness);
                    data[i + 1] = Math.min(255, data[i + 1] + brightness);
                    data[i + 2] = Math.min(255, data[i + 2] + brightness);
                }
                break;

            case 'contrast':
                const contrast = 1.5;
                for (let i = 0; i < data.length; i += 4) {
                    data[i] = Math.min(255, Math.max(0, (data[i] - 128) * contrast + 128));
                    data[i + 1] = Math.min(255, Math.max(0, (data[i + 1] - 128) * contrast + 128));
                    data[i + 2] = Math.min(255, Math.max(0, (data[i + 2] - 128) * contrast + 128));
                }
                break;
        }

        ctx.putImageData(imageData, 0, 0);
        return canvas;
    }

    /**
     * 压缩图片
     */
    compressImage(canvas, quality = 0.8, format = 'image/jpeg') {
        return new Promise((resolve) => {
            canvas.toBlob((blob) => {
                resolve(blob);
            }, format, quality);
        });
    }

    /**
     * 创建缩略图
     */
    createThumbnail(img, size = 100) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = size;
        canvas.height = size;

        // 计算缩放和裁剪
        const scale = Math.max(size / img.width, size / img.height);
        const scaledWidth = img.width * scale;
        const scaledHeight = img.height * scale;
        const x = (size - scaledWidth) / 2;
        const y = (size - scaledHeight) / 2;

        ctx.drawImage(img, x, y, scaledWidth, scaledHeight);

        return canvas;
    }

    /**
     * 处理图片文件（完整流程）
     */
    async processImageFile(file, options = {}) {
        const {
            maxSize = 800,
            cropToSquare = false,
            cropToCircle = false,
            applyFilter = null,
            quality = 0.8
        } = options;

        try {
            // 验证文件
            this.validateImageFile(file);

            // 转换为 Image 对象
            const dataURL = await this.fileToDataURL(file);
            const img = await this.dataURLToImage(dataURL);

            // 缩放图片
            const resizedCanvas = this.resizeImage(img, maxSize, maxSize);

            // 应用滤镜
            let processedCanvas = resizedCanvas;
            if (applyFilter) {
                processedCanvas = this.applyFilter(resizedCanvas, applyFilter);
            }

            // 裁剪
            if (cropToCircle) {
                processedCanvas = this.cropToCircle(processedCanvas, 200);
            } else if (cropToSquare) {
                processedCanvas = this.cropToSquare(processedCanvas, 200);
            }

            // 转换为 DataURL
            const resultDataURL = processedCanvas.toDataURL('image/png', quality);

            return {
                success: true,
                dataURL: resultDataURL,
                thumbnail: this.createThumbnail(processedCanvas).toDataURL('image/png', quality),
                width: processedCanvas.width,
                height: processedCanvas.height
            };

        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * 批量处理图片
     */
    async processBatchImages(files, options = {}) {
        const results = [];

        for (const file of files) {
            try {
                const result = await this.processImageFile(file, options);
                results.push({
                    file: file.name,
                    ...result
                });
            } catch (error) {
                results.push({
                    file: file.name,
                    success: false,
                    error: error.message
                });
            }
        }

        return results;
    }

    /**
     * 获取图片信息
     */
    getImageInfo(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    resolve({
                        name: file.name,
                        size: file.size,
                        type: file.type,
                        width: img.width,
                        height: img.height,
                        aspectRatio: img.width / img.height
                    });
                };
                img.onerror = () => reject(new Error('无法获取图片信息'));
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error('文件读取失败'));
            reader.readAsDataURL(file);
        });
    }

    /**
     * 创建图片预览
     */
    createPreview(dataURL, width = 150, height = 150) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = width;
        canvas.height = height;

        const img = new Image();
        img.onload = () => {
            // 计算缩放比例以适应预览尺寸
            const scale = Math.min(width / img.width, height / img.height);
            const scaledWidth = img.width * scale;
            const scaledHeight = img.height * scale;
            const x = (width - scaledWidth) / 2;
            const y = (height - scaledHeight) / 2;

            ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
        };
        img.src = dataURL;

        return canvas;
    }
}

// 导出为全局变量
window.ImageProcessor = ImageProcessor;
