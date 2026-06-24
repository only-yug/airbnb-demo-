import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="mt-24 pb-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="glass-panel rounded-3xl p-12 transition-colors duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 border-b border-gray-200 dark:border-white/10 pb-12">
                        {/* Column 1 */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">Support</h3>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                                <li><a href="#" className="hover:underline">Help Centre</a></li>
                                <li><a href="#" className="hover:underline">AirCover</a></li>
                                <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
                                <li><a href="#" className="hover:underline">Disability support</a></li>
                                <li><a href="#" className="hover:underline">Cancellation options</a></li>
                            </ul>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">Hosting</h3>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                                <li><a href="#" className="hover:underline">Airbnb your home</a></li>
                                <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
                                <li><a href="#" className="hover:underline">Hosting resources</a></li>
                                <li><a href="#" className="hover:underline">Community forum</a></li>
                                <li><a href="#" className="hover:underline">Hosting responsibly</a></li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 dark:text-white">WanderLust</h3>
                            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                                <li><a href="#" className="hover:underline">Newsroom</a></li>
                                <li><a href="#" className="hover:underline">New features</a></li>
                                <li><a href="#" className="hover:underline">Careers</a></li>
                                <li><a href="#" className="hover:underline">Investors</a></li>
                                <li><a href="#" className="hover:underline">Gift cards</a></li>
                            </ul>
                        </div>

                        {/* Column 4: Brand/Social */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-rose-500 mb-4">
                                <i className="fa-regular fa-compass text-2xl"></i>
                                <span className="text-xl font-bold tracking-tight">WanderLust</span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                Discover the world's most amazing places. Book unique homes and experiences.
                            </p>
                            <div className="flex gap-4 pt-2">
                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-rose-500 hover:text-white transition cursor-pointer">
                                    <i className="fa-brands fa-facebook-f"></i>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-rose-500 hover:text-white transition cursor-pointer">
                                    <i className="fa-brands fa-twitter"></i>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white hover:bg-rose-500 hover:text-white transition cursor-pointer">
                                    <i className="fa-brands fa-instagram"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            <span>&copy; 2024 WanderLust, Inc.</span>
                            <span className="hidden md:inline">·</span>
                            <a href="#" className="hover:underline">Privacy</a>
                            <span className="hidden md:inline">·</span>
                            <a href="#" className="hover:underline">Terms</a>
                            <span className="hidden md:inline">·</span>
                            <a href="#" className="hover:underline">Sitemap</a>
                        </div>
                        <div className="flex items-center gap-4 font-semibold">
                            <span className="flex items-center gap-2 cursor-pointer hover:underline">
                                <i className="fa-solid fa-globe"></i> English (IN)
                            </span>
                            <span className="flex items-center gap-2 cursor-pointer hover:underline">
                                &#8377;  INR
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
