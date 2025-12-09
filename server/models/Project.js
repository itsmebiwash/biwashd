const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    images: [{
        type: String, // Cloudinary URLs
        required: true,
    }],
    videoUrl: {
        type: String,
    },
    category: {
        type: String,
        required: true,
        enum: ['Graphics', 'Video Editing', 'Web Design', 'Other'],
        default: 'Graphics',
    },
    tags: [{
        type: String,
    }],
    liveLink: {
        type: String,
    },
    featured: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
