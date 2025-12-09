import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Home = () => {
    const [settings, setSettings] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                setSettings(data);
            } catch (error) {
                console.error('Failed to fetch settings', error);
            }
        };
        fetchSettings();
    }, []);

    // Default values if settings not loaded yet
    const heroTitle = settings?.heroTitle || 'Creative Graphics Designer';
    const heroSubtitle = settings?.heroSubtitle || 'Bringing ideas to life through visual storytelling.';

    return (
        <>
            <Helmet>
                <title>{settings?.siteTitle || 'BiwasHD Portfolio'}</title>
                <meta name="description" content={settings?.seoDescription || "Portfolio of BiwasHD"} />
            </Helmet>

            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary z-10"></div>

                {/* Abstract Background Shapes */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

                <div className="container mx-auto px-4 z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            {heroTitle}
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
                            {heroSubtitle}
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <Link to="/projects" className="px-8 py-3 bg-accent text-primary font-bold rounded-full hover:bg-accent/90 transition-transform hover:scale-105">
                                View Work
                            </Link>
                            <Link to="/contact" className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/5 transition-transform hover:scale-105">
                                Contact Me
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Projects Preview (Could be its own component) */}
            <section className="py-20 bg-secondary/20">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-8">Latest Work</h2>
                    <p className="mb-8 text-slate-400">Check out the full portfolio for more.</p>
                    <Link to="/projects" className="text-accent hover:underline">See all projects &rarr;</Link>
                </div>
            </section>
        </>
    );
};

export default Home;
