const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { applyCinematicEffects, getVideoMetadata } = require('./services/videoProcessor');

const app = express();
const PORT = process.env.PORT || 5000;

// Configure CORS options
const corsOptions = {
    origin: 'http://localhost:3000', // Allow only your frontend origin
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization'], // Allowed custom headers
    optionsSuccessStatus: 200 // Some legacy browsers choke on 204
};

// Apply CORS middleware before your routes
app.use(cors(corsOptions));

app.set('trust proxy', 1);
// app.use(cors());
app.use(express.json());

// API health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Cinemix Backend is running!' });
});

// Setup storage directories
const uploadsDir = path.join(__dirname, 'uploads');
const outputsDir = path.join(__dirname, 'outputs');

if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(outputsDir)) fs.mkdirSync(outputsDir, { recursive: true });

// Configure Multer for video uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 500 * 1024 * 1024 }, // 500MB max limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.mp4', '.mov', '.avi', '.webm'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only MP4, MOV, AVI, and WebM are allowed.'));
        }
    }
});

// Serve output files statically
app.use('/outputs', express.static(outputsDir));

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'frontend/dist')));

// Upload and Process endpoint
app.post('/api/process', upload.single('video'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No video file provided' });
        }

        const inputPath = req.file.path;
        const outputFilename = 'cinematic_' + req.file.filename;
        const outputPath = path.join(outputsDir, outputFilename);

        console.log(`Starting processing for ${req.file.filename}`);

        // Processing will start now...

        // Get metadata of the original video
        const originalMetadataInfo = await getVideoMetadata(inputPath);
        let origFormat = originalMetadataInfo.format || {};
        let origVideoStream = (originalMetadataInfo.streams || []).find(s => s.codec_type === 'video');

        // Extract orientation from request body
        const orientation = req.body.orientation || 'horizontal';

        await applyCinematicEffects(inputPath, outputPath, orientation);

        // Get metadata of the processed video
        const metadata = await getVideoMetadata(outputPath);
        let format = metadata.format || {};
        let videoStream = (metadata.streams || []).find(s => s.codec_type === 'video');

        const baseUrl = process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`;
        const streamUrl = `${baseUrl}/outputs/${outputFilename}`;
        const downloadUrl = `${baseUrl}/api/download/${outputFilename}`;

        // Schedule cleanup to remove both the original and edited video from the server after 3 minutes
        // This ensures the user has time to download it on the result page, but the server storage stays clean.
        setTimeout(() => {
            fs.unlink(inputPath, (err) => {
                if (!err) console.log('Cleaned up original video after 3 minutes:', inputPath);
            });
            fs.unlink(outputPath, (err) => {
                if (!err) console.log('Cleaned up processed video after 3 minutes:', outputPath);
            });
        }, 3 * 60 * 1000); // 3 minutes

        res.json({
            message: 'Video processed successfully',
            downloadUrl: downloadUrl,
            streamUrl: streamUrl,
            filename: outputFilename,
            originalMetadata: {
                size: origFormat.size,
                duration: origFormat.duration,
                resolution: origVideoStream ? `${origVideoStream.width}x${origVideoStream.height}` : 'Unknown',
                codec: origVideoStream ? origVideoStream.codec_name : 'Unknown'
            },
            metadata: {
                size: format.size,
                duration: format.duration,
                resolution: videoStream ? `${videoStream.width}x${videoStream.height}` : 'Unknown',
                codec: videoStream ? videoStream.codec_name : 'Unknown'
            }
        });

    } catch (error) {
        console.error('Processing error:', error);
        res.status(500).json({ error: 'An error occurred during video processing' });
    }
});

app.get('/api/download/:filename', (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(outputsDir, filename);

    if (fs.existsSync(filePath)) {
        res.download(filePath, 'Cinematic-Video.mp4');
    } else {
        res.status(404).send('File not found or has expired.');
    }
});

// Catch-all to serve React app for client-side routing (compatible with Express 5)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/dist', 'index.html'));
});

// Global error handler to ensure CORS headers are present on errors
app.use((err, req, res, next) => {
    console.error('Global error:', err);
    // res.header('Access-Control-Allow-Origin', '*');
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
