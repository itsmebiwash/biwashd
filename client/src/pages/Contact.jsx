import React from 'react';
import { Helmet } from 'react-helmet-async';
import { FaEnvelope, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Contact form submission not implemented (requires email service like EmailJS or backend integration).');
    };

    return (
        <>
            <Helmet>
                <title>Contact | BiwasHD</title>
                <meta name="description" content="Get in touch with BiwasHD for your next project." />
            </Helmet>

            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-12 text-center">Get In Touch</h1>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Let's talk about your project</h2>
                        <p className="text-slate-400 mb-8">
                            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-accent">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Mail me at</div>
                                    <div className="font-bold">rjbiwash@gmail.com</div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-accent">
                                    <FaInstagram size={20} />
                                </div>
                                <div>
                                    <div className="text-sm text-slate-400">Instagram</div>
                                    <div className="font-bold">@biwash.me</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="bg-secondary/20 p-8 rounded-2xl border border-white/5">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Name</label>
                                <input type="text" className="w-full bg-primary border border-white/10 rounded-lg p-3 focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Email</label>
                                <input type="email" className="w-full bg-primary border border-white/10 rounded-lg p-3 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Message</label>
                                <textarea className="w-full h-32 bg-primary border border-white/10 rounded-lg p-3 focus:outline-none focus:border-accent transition-colors" placeholder="Tell me about your project..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Contact;
