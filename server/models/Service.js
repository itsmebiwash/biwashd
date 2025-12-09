const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    icon: {
        type: String, // Can be a URL or an icon class string
        required: true,
    },
    price: {
        type: String, // e.g. "Starting at $50"
    }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
