const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log('Connecting to MongoDB...');
        // Fallback to hardcoded URI if env var is missing (Temporary Fix)
        const uri = process.env.MONGODB_URI || 'mongodb+srv://rjbiwash_db_user:lMqY4UkeTxVDVkO3@cluster1.eefljya.mongodb.net/?appName=Cluster1';
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        // process.exit(1); // Keep server running for demo purposes even if DB fails
    }
};

module.exports = connectDB;
