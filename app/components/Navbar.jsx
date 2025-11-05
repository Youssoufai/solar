"use client";

import { useState, useEffect } from "react";
import { FaSolarPanel } from "react-icons/fa";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                ? "bg-indigo-900/90 backdrop-blur-md shadow-md"
                : "bg-transparent"
                }`}
        >
            <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
                <div className="flex items-center space-x-3">
                    <FaSolarPanel className="text-yellow-400 text-3xl" />
                    <h1 className="text-white text-xl font-semibold">SolarTech</h1>
                </div>

                <div className="hidden md:flex space-x-8 text-white font-medium">
                    <a href="#home" className="hover:text-yellow-400">
                        Home
                    </a>
                    <a href="#store" className="hover:text-yellow-400">
                        Store
                    </a>
                    <a href="#projects" className="hover:text-yellow-400">
                        Projects
                    </a>
                    <a href="#contact" className="hover:text-yellow-400">
                        Contact
                    </a>
                </div>

                <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600">
                    Get Quote
                </button>
            </div>
        </nav>
    );
}
