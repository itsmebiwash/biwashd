const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const dotenv = require('dotenv');

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dxtkiqe2z',
    api_key: process.env.CLOUDINARY_API_KEY || '885459457926569',
    api_secret: process.env.CLOUDINARY_API_SECRET || 'ZnOPp91R9oB8-kdjgRAgi4BdzLg'
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'biwashd-portfolio',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp', 'avif'],
        transformation: [{ width: 1000, crop: 'limit' }, { quality: 'auto' }, { fetch_format: 'auto' }]
    },
});

const upload = multer({ storage: storage });

module.exports = { cloudinary, upload };
