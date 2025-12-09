const Settings = require('../models/Settings');

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
const getSettings = async (req, res) => {
    try {
        const settings = await Settings.findOne();
        if (settings) {
            res.json(settings);
        } else {
            // Return default settings if none exist
            const defaultSettings = new Settings({});
            res.json(defaultSettings);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();

        if (settings) {
            // Update existing settings
            settings.siteTitle = req.body.siteTitle || settings.siteTitle;
            settings.seoDescription = req.body.seoDescription || settings.seoDescription;
            settings.heroTitle = req.body.heroTitle || settings.heroTitle;
            settings.heroSubtitle = req.body.heroSubtitle || settings.heroSubtitle;
            settings.aboutText = req.body.aboutText || settings.aboutText;
            settings.contactEmail = req.body.contactEmail || settings.contactEmail;

            if (req.body.socialLinks) {
                settings.socialLinks = { ...settings.socialLinks, ...req.body.socialLinks };
            }

            if (req.body.themeColors) {
                settings.themeColors = { ...settings.themeColors, ...req.body.themeColors };
            }

            const updatedSettings = await settings.save();
            res.json(updatedSettings);
        } else {
            // Create new settings (first time)
            const newSettings = new Settings(req.body);
            const createdSettings = await newSettings.save();
            res.json(createdSettings);
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getSettings, updateSettings };
