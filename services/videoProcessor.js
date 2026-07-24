const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');
const ffprobeInstaller = require('@ffprobe-installer/ffprobe');

ffmpeg.setFfmpegPath(ffmpegInstaller.path);
ffmpeg.setFfprobePath(ffprobeInstaller.path);

const path = require('path');
const fs = require('fs');

/**
 * Gets video metadata using ffprobe
 * @param {string} filePath 
 * @returns {Promise<Object>}
 */
const getVideoMetadata = (filePath) => {
    return new Promise((resolve, reject) => {
        ffmpeg.ffprobe(filePath, (err, metadata) => {
            if (err) return reject(err);
            resolve(metadata);
        });
    });
};

/**
 * Applies cinematic effects to the given video.
 * @param {string} inputPath - Path to the uploaded video file
 * @param {string} outputPath - Path to save the processed video
 * @param {string} orientation - 'horizontal' or 'vertical'
 * @returns {Promise<string>} - The output file path
 */
const applyCinematicEffects = (inputPath, outputPath, orientation = 'horizontal') => {
    return new Promise((resolve, reject) => {
        let videoFilters = [];

        if (orientation === 'vertical') {
            videoFilters = [
                'eq=contrast=1.1:brightness=0.02:saturation=1.2',
                // Scale height to 3840, keeping aspect ratio for width
                'scale=-2:3840',
                // Crop to center 2160x3840 for 9:16 vertical 4K
                'crop=2160:3840',
                'vignette=PI/4'
            ];
        } else {
            videoFilters = [
                'eq=contrast=1.1:brightness=0.02:saturation=1.2',
                // Scale width to 3840, keeping aspect ratio for height
                'scale=3840:-2',
                // Crop to 2.35:1 aspect ratio (3840x1634)
                'crop=3840:1634',
                // Pad back to 16:9 4K resolution (3840x2160) with black bars
                'pad=3840:2160:0:(2160-1634)/2:black',
                'vignette=PI/4'
            ];
        }

        ffmpeg(inputPath)
            .videoFilters(videoFilters)
            .outputOptions([
                '-c:v libx264',   // Use H.264 codec
                '-preset fast',   // Balancing speed and compression
                '-crf 18',        // High quality (lower is better, 18 is visually lossless)
                '-maxrate 20M',   // Increase bitrate for 4K video (larger file size)
                '-bufsize 40M',
                '-c:a aac',       // Audio codec
                '-b:a 320k',      // High quality audio
                '-movflags +faststart' // Optimize for web streaming
            ])
            .on('start', (commandLine) => {
                console.log('Spawned FFmpeg with command: ' + commandLine);
            })
            .on('progress', (progress) => {
                console.log('Processing: ' + progress.percent + '% done');
            })
            .on('end', () => {
                console.log('Processing finished successfully');
                resolve(outputPath);
            })
            .on('error', (err) => {
                console.error('Error processing video: ' + err.message);
                reject(err);
            })
            .save(outputPath);
    });
};

module.exports = {
    applyCinematicEffects,
    getVideoMetadata
};
