import React from 'react'
import { FaBuilding, FaHome, FaTools } from 'react-icons/fa'

const Services = () => {
    return (
        <>
            <section className="py-16 bg-gray-900 text-white" id="services">
                <h2 className="text-4xl font-semibold text-center text-orange-500 mb-6">
                    Our Services
                </h2>
                <p className="text-center text-lg mb-12">
                    Comprehensive solar solutions tailored to your energy needs
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
                    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
                        <div className="flex items-center justify-center mb-4 text-orange-500">
                            <FaHome className="text-5xl" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Residential Solar</h3>
                        <p className="text-sm">Custom solar installations for homes, reducing energy costs and carbon footprint.</p>
                        <button className="text-orange-500 hover:text-orange-600 transition mt-4">Learn More →</button>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
                        <div className="flex items-center justify-center mb-4 text-indigo-400">
                            <FaBuilding className="text-5xl" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Commercial Solar</h3>
                        <p className="text-sm">Large-scale solar solutions for businesses and industrial facilities.</p>
                        <button className="text-indigo-400 hover:text-indigo-500 transition mt-4">Learn More →</button>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
                        <div className="flex items-center justify-center mb-4 text-green-400">
                            <FaTools className="text-5xl" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Maintenance</h3>
                        <p className="text-sm">Professional maintenance and monitoring services to maximize efficiency.</p>
                        <button className="text-green-400 hover:text-green-500 transition mt-4">Learn More →</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Services