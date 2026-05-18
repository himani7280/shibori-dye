import React, { useEffect, useState } from 'react';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section id='about' className="relative py-20 overflow-hidden bg-white" >
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#14264c]/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#a9804f]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#14264c]/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#a9804f]/10 backdrop-blur-sm rounded-full mb-6 border border-[#a9804f]/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a9804f] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a9804f]"></span>
                        </span>
                        <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">about us</span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                        <span className="text-[#14264c]">Preserving Tradition,</span>
                        <br />
                        <span className="text-[#a9804f]">Innovating Future</span>
                    </h2>

                    <div className="w-20 h-1 bg-[#a9804f] mx-auto rounded-full"></div>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Side - Image */}
                    <div className={`transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                        }`}>
                        <div className="relative group">
                            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                                <img
                                    src="https://images.pexels.com/photos/6851284/pexels-photo-6851284.jpeg"
                                    alt="Natural Dyes"
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#14264c]/60 via-transparent to-transparent"></div>

                                {/* Video Button Overlay */}
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30 transform group-hover:translate-y-0 transition-all duration-300">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#a9804f] rounded-full flex items-center justify-center">
                                                <svg className="w-5 h-5 text-[#14264c]" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-sm">Watch Our Story</p>
                                                <p className="text-white/70 text-xs">3 min video</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className={`transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                        }`}>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#a9804f]/10 backdrop-blur-sm rounded-full mb-6 border border-[#a9804f]/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a9804f] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a9804f]"></span>
                            </span>
                            <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">our mission</span>
                        </div>

                        {/* Main Heading */}
                        <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#14264c] mb-6 leading-tight">
                            We're on a Mission to <br />
                            <span className="text-[#a9804f]">Transform the Dye Industry</span>
                        </h3>

                        {/* Description */}
                        <p className="text-gray-700 text-base sm:text-lg mb-4 leading-relaxed">
                            For over a decade, we've been pioneering the development of high-performance natural dyes
                            that meet the demands of modern industry while respecting our planet.
                        </p>

                        <p className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed">
                            Our innovative extraction and formulation processes ensure consistent, vibrant colors
                            that are stable, durable, and environmentally responsible.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-[#a9804f]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                <div className="text-2xl sm:text-3xl font-bold text-[#a9804f] mb-1">
                                    15+
                                </div>
                                <div className="text-xs sm:text-sm text-[#14264c] font-medium">Years of Excellence</div>
                            </div>

                            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-[#a9804f]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                <div className="text-2xl sm:text-3xl font-bold text-[#a9804f] mb-1">
                                    150+
                                </div>
                                <div className="text-xs sm:text-sm text-[#14264c] font-medium">Natural Colors</div>
                            </div>

                            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-[#a9804f]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                <div className="text-2xl sm:text-3xl font-bold text-[#a9804f] mb-1">
                                    500+
                                </div>
                                <div className="text-xs sm:text-sm text-[#14264c] font-medium">Happy Clients</div>
                            </div>

                            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-[#a9804f]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                                <div className="text-2xl sm:text-3xl font-bold text-[#a9804f] mb-1">
                                    25+
                                </div>
                                <div className="text-xs sm:text-sm text-[#14264c] font-medium">Countries</div>
                            </div>
                        </div>

                        {/* CTA Button */}
                        <button className="group relative px-8 py-3 bg-[#14264c] text-[#a9804f] font-semibold rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                            <span className="relative z-10 flex items-center gap-2">
                                Discover More
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-[#a9804f] to-[#a9804f]/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;