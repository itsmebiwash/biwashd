import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import api from '../utils/api';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data } = await api.get('/services');
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    return (
        <>
            <Helmet>
                <title>Services | BiwasHD</title>
                <meta name="description" content="Professional design services offered by BiwasHD." />
            </Helmet>

            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-12 text-center">My Services</h1>

                {loading ? (
                    <p className="text-center">Loading services...</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-secondary/20 p-8 rounded-2xl border border-white/5 hover:border-accent/50 transition-colors"
                            >
                                <div className="mb-6">
                                    {/* Icon placeholder or image */}
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-accent rounded-xl flex items-center justify-center text-3xl">
                                        {/* If service.icon is a URL, render img, else render initials/icon */}
                                        Example
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-slate-400 mb-6">{service.description}</p>
                                <div className="text-xl font-bold text-accent">{service.price}</div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default Services;
