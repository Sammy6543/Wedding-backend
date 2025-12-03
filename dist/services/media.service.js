"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.optimizeMedia = optimizeMedia;
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const sharp_1 = __importDefault(require("sharp"));
const fluent_ffmpeg_1 = __importDefault(require("fluent-ffmpeg"));
const ffmpeg_1 = __importDefault(require("@ffmpeg-installer/ffmpeg"));
fluent_ffmpeg_1.default.setFfmpegPath(ffmpeg_1.default.path);
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
async function optimizeImage(inputPath) {
    const ext = path_1.default.extname(inputPath).toLowerCase();
    const targetPath = IMAGE_EXTENSIONS.has(ext) ? inputPath.replace(ext, '.webp') : `${inputPath}.webp`;
    await (0, sharp_1.default)(inputPath)
        .rotate()
        .resize({ width: 1920, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(targetPath);
    if (targetPath !== inputPath) {
        await promises_1.default.unlink(inputPath);
    }
    const stats = await promises_1.default.stat(targetPath);
    return { path: targetPath, mimeType: 'image/webp', size: stats.size, mediaType: 'image' };
}
async function optimizeVideo(inputPath) {
    const targetPath = inputPath.replace(path_1.default.extname(inputPath), '.mp4');
    await new Promise((resolve, reject) => {
        (0, fluent_ffmpeg_1.default)(inputPath)
            .outputOptions([
            '-c:v libx264',
            '-preset veryfast',
            '-crf 28',
            '-pix_fmt yuv420p',
            '-c:a aac',
            '-b:a 128k',
            '-movflags +faststart',
        ])
            .output(targetPath)
            .on('end', resolve)
            .on('error', reject)
            .run();
    });
    if (targetPath !== inputPath) {
        await promises_1.default.unlink(inputPath);
    }
    const stats = await promises_1.default.stat(targetPath);
    return { path: targetPath, mimeType: 'video/mp4', size: stats.size, mediaType: 'video' };
}
async function optimizeMedia(filePath, mimeType) {
    if (mimeType.startsWith('image/')) {
        return optimizeImage(filePath);
    }
    if (mimeType.startsWith('video/')) {
        return optimizeVideo(filePath);
    }
    const stats = await promises_1.default.stat(filePath);
    return { path: filePath, mimeType, size: stats.size, mediaType: 'image' };
}
//# sourceMappingURL=media.service.js.map