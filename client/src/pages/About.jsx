import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import api from '../utils/api';

const About = () => {
    const [settings, setSettings] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                setSettings(data);
            } catch (error) {
                console.error('Error fetching settings for about', error);
            }
        };
        fetchSettings();
    }, []);

    return (
        <>
            <Helmet>
                <title>About Me | BiwasHD</title>
                <meta name="description" content="Learn more about BiwasHD, a creative graphics designer." />
            </Helmet>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8">About Me</h1>
                    <div className="bg-secondary/20 p-8 rounded-2xl prose prose-invert max-w-none">
                        {/* If settings.aboutText exists, use it, else default text */}
                        {settings?.aboutText ? (
                            <div dangerouslySetInnerHTML={{ __html: settings.aboutText.replace(/\n/g, '<br />') }} />
                        ) : (
                            <p>
                                Hello! I am Biwas, a passionate Graphics Designer with a keen eye for detail and a love for creative solutions.
                                I specialize in branding, social media designs, and UI/UX.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default About;
