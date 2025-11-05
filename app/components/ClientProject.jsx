import Image from 'next/image'
import React from 'react'

const ClientProject = () => {
    return (
        <>
            <section className="py-16 bg-black text-white" id="projects">
                <h2 className="text-4xl font-semibold text-center text-orange-500 mb-6">
                    Client Projects
                </h2>
                <p className="text-center text-lg mb-12">
                    Showcasing our latest solar installations and success stories
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
                    {/* Project Card 1 */}
                    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                        <Image
                            src="/solar.jpeg"
                            alt="Project 1"
                            width={500}
                            height={300}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold">Eco Villa Project</h3>
                            <p className="text-yellow-500 text-sm mb-2">50kW residential installation saving $2,000 monthly</p>
                            <button className="text-orange-500 hover:text-orange-600 transition">Learn More →</button>
                        </div>
                    </div>

                    {/* Project Card 2 */}
                    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                        <Image
                            src="/solar.jpeg"
                            alt="Project 2"
                            width={500}
                            height={300}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold">Corporate Center</h3>
                            <p className="text-yellow-500 text-sm mb-2">200kW commercial installation for office complex</p>
                            <button className="text-orange-500 hover:text-orange-600 transition">Learn More →</button>
                        </div>
                    </div>

                    {/* Project Card 3 */}
                    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                        <Image
                            src="/solar.jpeg"
                            alt="Project 3"
                            width={500}
                            height={300}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold">Solar Farm Alpha</h3>
                            <p className="text-yellow-500 text-sm mb-2">1MW utility-scale solar farm powering 300 homes</p>
                            <button className="text-orange-500 hover:text-orange-600 transition">Learn More →</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ClientProject