"use client";

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Contact", href: "/contact" },
    ];

    const policies = [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Support", href: "/support" },
    ];

    return (
        <footer className="bg-linear-to-b from-indigo-900 to-purple-900 text-gray-300 pt-16 pb-8 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">

                {/* Logo + Description */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">SolarTech</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Powering a sustainable future with high-efficiency solar energy solutions.
                    </p>
                    <div className="flex gap-4 mt-5">
                        {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="bg-gray-800 hover:bg-orange-500 text-white p-3 rounded-full transition-all duration-300"
                            >
                                <Icon className="text-lg" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {quickLinks.map((link, i) => (
                            <li key={i}>
                                <a
                                    href={link.href}
                                    className="hover:text-orange-400 transition-colors duration-200"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Policies */}
                <div>
                    <h3 className="text-white font-semibold text-lg mb-4">Resources</h3>
                    <ul className="space-y-2">
                        {policies.map((item, i) => (
                            <li key={i}>
                                <a
                                    href={item.href}
                                    className="hover:text-orange-400 transition-colors duration-200"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
                    <p className="text-gray-400">
                        123 Solar Avenue, Green City, Earth
                    </p>
                    <p className="mt-2">Email: support@solartech.com</p>
                    <p className="mt-1">Phone: +1 (800) 555-0199</p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-8 text-sm text-gray-500">
                <p>© {new Date().getFullYear()} SolarTech. All rights reserved.</p>
                <p className="mt-3 md:mt-0">
                    Designed with ☀️ by <span className="text-orange-400 font-medium">SolarTech Team</span>
                </p>
            </div>
        </footer>
    );
}
