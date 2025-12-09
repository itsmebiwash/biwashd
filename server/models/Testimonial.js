const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    clientName: {
        type: String,
        required: true,
    },
    feedback: {
        type: String,
        required: true,
    },
    clientImage: {
        type: String, // Cloudinary URL
    },
    projectLink: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
