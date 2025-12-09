const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const debugAdmin = async () => {
    // Hardcoded URI
    const uri = 'mongodb+srv://rjbiwash_db_user:lMqY4UkeTxVDVkO3@cluster1.eefljya.mongodb.net/?appName=Cluster1';

    try {
        await mongoose.connect(uri);
        console.log('Connected to DB');

        let user = await User.findOne({ username: 'admin' });

        // 1. Force Reset
        console.log('Resetting password to: password123');
        if (!user) {
            user = new User({ username: 'admin', role: 'admin' });
        }
        user.password = 'password123';
        await user.save();
        console.log('User saved.');

        // 2. Fetch again to be sure
        const updatedUser = await User.findOne({ username: 'admin' });
        console.log('Stored Hash:', updatedUser.password);

        // 3. Verify
        const isMatch = await bcrypt.compare('password123', updatedUser.password);
        console.log('Manual bcrypt comparison result:', isMatch ? 'MATCH (Success)' : 'FAIL');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

debugAdmin();
