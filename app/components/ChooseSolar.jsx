"use client";

import { FaCog, FaUsers, FaShieldAlt } from "react-icons/fa";

export default function WhyChooseSolarTech() {
    const stats = [
        { value: "500+", label: "Projects Completed" },
        { value: "15+", label: "Years Experience" },
        { value: "98%", label: "Customer Satisfaction" },
        { value: "24/7", label: "Support Available" },
    ];

    const features = [
        {
            icon: <FaCog className="text-3xl text-orange-500" />,
            title: "Industry Leading Technology",
            description:
                "Latest solar panel technology with maximum efficiency and durability.",
            color: "bg-orange-100",
        },
        {
            icon: <FaUsers className="text-3xl text-purple-500" />,
            title: "Expert Team",
            description:
                "Certified professionals with over 15 years of experience in solar energy.",
            color: "bg-purple-100",
        },
        {
            icon: <FaShieldAlt className="text-3xl text-green-500" />,
            title: "25-Year Warranty",
            description:
                "Comprehensive warranty coverage for peace of mind and long-term value.",
            color: "bg-green-100",
        },
    ];

    return (
        <section className="bg-linear-to-br from-indigo-900 to-purple-800 text-white py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-10">
                {/* Left Section */}
                <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">
                        Why Choose SolarTech?
                    </h2>
                    <div className="space-y-8">
                        {features.map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <div
                                    className={`p-3 rounded-xl ${item.color} flex items-center justify-center`}
                                >
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-xl text-white mb-1">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-300">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex-1">
                    <div className="bg-linear-to-br from-indigo-800 to-purple-700 rounded-3xl p-10 shadow-xl flex flex-wrap justify-between items-center gap-8">
                        {stats.map((s, i) => (
                            <div key={i} className="text-center flex-1 min-w-[120px]">
                                <p className="text-4xl font-bold text-orange-400">{s.value}</p>
                                <p className="text-gray-200 text-sm mt-1">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
