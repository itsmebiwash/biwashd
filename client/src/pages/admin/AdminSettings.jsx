import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { FaSave } from 'react-icons/fa';

const AdminSettings = () => {
    const [settings, setSettings] = useState({
        siteTitle: '',
        seoDescription: '',
        heroTitle: '',
        heroSubtitle: '',
        aboutText: '',
        contactEmail: '',
        socialLinks: { instagram: '', linkedin: '', twitter: '', youtube: '' },
        themeColors: { primary: '#0f172a', secondary: '#334155', accent: '#38bdf8' }
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                setSettings(data);
            } catch (error) {
                console.error('Failed to fetch settings', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleSocialChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            socialLinks: { ...prev.socialLinks, [name]: value }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/settings', settings);
            setMessage('Settings updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Failed to update settings', error);
            setMessage('Error updating settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Site Settings</h1>
            {message && <div className={`p-4 rounded-lg mb-4 ${message.includes('Error') ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>{message}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* SEO */}
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold mb-4">SEO & General</h2>
                    <div className="grid gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Site Title</label>
                            <input type="text" name="siteTitle" value={settings.siteTitle} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">SEO Description</label>
                            <textarea name="seoDescription" value={settings.seoDescription} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2 h-20" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Contact Email</label>
                            <input type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold mb-4">Hero Section</h2>
                    <div className="grid gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Hero Title</label>
                            <input type="text" name="heroTitle" value={settings.heroTitle} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Hero Subtitle</label>
                            <input type="text" name="heroSubtitle" value={settings.heroSubtitle} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                    </div>
                </div>

                {/* About Section */}
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold mb-4">About Me</h2>
                    <div>
                        <label className="block text-sm font-medium mb-1">About Text (HTML supported)</label>
                        <textarea name="aboutText" value={settings.aboutText} onChange={handleChange} className="w-full bg-primary border border-white/10 rounded p-2 h-40" />
                    </div>
                </div>

                {/* Social Links */}
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold mb-4">Social Links</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Instagram</label>
                            <input type="text" name="instagram" value={settings.socialLinks?.instagram || ''} onChange={handleSocialChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">LinkedIn</label>
                            <input type="text" name="linkedin" value={settings.socialLinks?.linkedin || ''} onChange={handleSocialChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Twitter</label>
                            <input type="text" name="twitter" value={settings.socialLinks?.twitter || ''} onChange={handleSocialChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">YouTube</label>
                            <input type="text" name="youtube" value={settings.socialLinks?.youtube || ''} onChange={handleSocialChange} className="w-full bg-primary border border-white/10 rounded p-2" />
                        </div>
                    </div>
                </div>

                <button type="submit" disabled={saving} className="flex items-center justify-center space-x-2 bg-accent text-primary font-bold px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors w-full md:w-auto">
                    {saving ? 'Saving...' : <><FaSave /> <span>Save Changes</span></>}
                </button>
            </form>
        </div>
    );
};

export default AdminSettings;
