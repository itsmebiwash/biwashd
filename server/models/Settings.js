const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    siteTitle: {
        type: String,
        default: 'BiwasHD Portfolio',
    },
    seoDescription: {
        type: String,
        default: 'Portfolio of BiwasHD - Graphics Designer',
    },
    heroTitle: {
        type: String,
        default: 'Creative Graphics Designer',
    },
    heroSubtitle: {
        type: String,
        default: 'Bringing ideas to life through visual storytelling.',
    },
    aboutText: {
        type: String,
    },
    contactEmail: {
        type: String,
        required: true,
    },
    socialLinks: {
        instagram: { type: String, default: 'https://instagram.com/biwash.me' },
        linkedin: { type: String },
        twitter: { type: String },
        youtube: { type: String },
    },
    themeColors: {
        primary: { type: String, default: '#0f172a' },
        secondary: { type: String, default: '#334155' },
        accent: { type: String, default: '#38bdf8' },
    }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
