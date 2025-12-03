import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

async function optimizeImage(inputPath: string) {
  const ext = path.extname(inputPath).toLowerCase();
  const targetPath = IMAGE_EXTENSIONS.has(ext) ? inputPath.replace(ext, '.webp') : `${inputPath}.webp`;

  await sharp(inputPath)
    .rotate()
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(targetPath);

  if (targetPath !== inputPath) {
    await fs.unlink(inputPath);
  }

  const stats = await fs.stat(targetPath);
  return { path: targetPath, mimeType: 'image/webp', size: stats.size, mediaType: 'image' as const };
}

async function optimizeVideo(inputPath: string) {
  const targetPath = inputPath.replace(path.extname(inputPath), '.mp4');
  const thumbnailPath = targetPath.replace('.mp4', '_thumb.webp');

  await new Promise((resolve, reject) => {
    ffmpeg(inputPath)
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

  await new Promise((resolve, reject) => {
    ffmpeg(targetPath)
      .screenshots({
        timestamps: ['1'],
        filename: path.basename(thumbnailPath),
        folder: path.dirname(thumbnailPath),
        size: '320x240',
      })
      .on('end', resolve)
      .on('error', reject);
  });

  if (targetPath !== inputPath) {
    await fs.unlink(inputPath);
  }

  const stats = await fs.stat(targetPath);
  return {
    path: targetPath,
    thumbnailPath,
    mimeType: 'video/mp4',
    size: stats.size,
    mediaType: 'video' as const,
  };
}

export async function optimizeMedia(filePath: string, mimeType: string) {
  if (mimeType.startsWith('image/')) {
    return optimizeImage(filePath);
  }
  if (mimeType.startsWith('video/')) {
    return optimizeVideo(filePath);
  }

  const stats = await fs.stat(filePath);
  return { path: filePath, mimeType, size: stats.size, mediaType: 'image' as const };
}

