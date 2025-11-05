import Image from "next/image";
import React from "react";

const Testimonial = () => {
    return (
        <section className="py-16 bg-gray-800 text-white" id="testimonials">
            <h2 className="text-4xl font-semibold text-center text-orange-500 mb-6">
                What Our Clients Say
            </h2>
            <p className="text-center text-lg mb-12">
                Hear from our satisfied customers who made the switch to clean energy
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
                {/* Testimonial 1 */}
                <div className="bg-gray-700 rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all">
                    <div className="flex items-center space-x-4 mb-4">
                        <Image
                            src="/solar.jpeg"
                            alt="Client 1"
                            width={64}
                            height={64}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                            <h3 className="text-xl font-semibold">John Doe</h3>
                            <p className="text-sm text-gray-400">Homeowner</p>
                        </div>
                    </div>
                    <p className="text-lg italic">
                        Switching to solar has been a game changer! My electricity bills have decreased significantly.
                    </p>
                </div>

                {/* Testimonial 2 */}
                <div className="bg-gray-700 rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all">
                    <div className="flex items-center space-x-4 mb-4">
                        <Image
                            src="/solar.jpeg"
                            alt="Client 2"
                            width={64}
                            height={64}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                            <h3 className="text-xl font-semibold">Jane Smith</h3>
                            <p className="text-sm text-gray-400">Business Owner</p>
                        </div>
                    </div>
                    <p className="text-lg italic">
                        Our company&apos;s transition to solar reduced costs by 40%! Highly recommend SolarTech.
                    </p>
                </div>

                {/* Testimonial 3 */}
                <div className="bg-gray-700 rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all">
                    <div className="flex items-center space-x-4 mb-4">
                        <Image
                            src="/solar.jpeg"
                            alt="Client 3"
                            width={64}
                            height={64}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                            <h3 className="text-xl font-semibold">Sarah Lee</h3>
                            <p className="text-sm text-gray-400">Eco-activist</p>
                        </div>
                    </div>
                    <p className="text-lg italic">
                        I&apos;ve been using solar power for months and I&apos;m saving money while protecting the planet.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
