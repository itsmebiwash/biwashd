import React from 'react';
import { FaInstagram, FaLinkedin, FaTwitter, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary/30 mt-auto py-12 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-white">Biwas<span className="text-accent">HD</span></h3>
                        <p className="text-slate-400 text-sm max-w-xs">
                            Professional Graphics Designer delivering high-quality visual solutions for brands and individuals.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/projects" className="hover:text-accent transition-colors">Portfolio</a></li>
                            <li><a href="/services" className="hover:text-accent transition-colors">Services</a></li>
                            <li><a href="/about" className="hover:text-accent transition-colors">About Me</a></li>
                            <li><a href="/contact" className="hover:text-accent transition-colors">Get in Touch</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-white">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="https://instagram.com/biwash.me" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-colors"><FaInstagram size={20} /></a>
                            <a href="mailto:rjbiwash@gmail.com" className="text-slate-400 hover:text-accent transition-colors"><FaEnvelope size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><FaLinkedin size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><FaTwitter size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/5 pt-8 text-center text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} BiwasHD. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
