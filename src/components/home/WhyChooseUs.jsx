import React from 'react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: "🎨",
            title: "Premium Quality",
            description: "Natural, vibrant & long-lasting colors",
            stat: "5000+",
            statLabel: "Happy Artists"
        },
        {
            icon: "🌿",
            title: "Eco-Friendly",
            description: "Safe for artisans & environment",
            stat: "100%",
            statLabel: "Natural Dyes"
        },
        {
            icon: "💰",
            title: "Best Price",
            description: "Premium quality at affordable rates",
            stat: "40%",
            statLabel: "Cost Savings"
        },
        {
            icon: "⭐",
            title: "Trusted Brand",
            description: "Loved by customers worldwide",
            stat: "4.9",
            statLabel: "Rating"
        },
        {
            icon: "🚚",
            title: "Fast Delivery",
            description: "Quick shipping across India",
            stat: "24hrs",
            statLabel: "Dispatch"
        },
        {
            icon: "💬",
            title: "Expert Support",
            description: "Always here to help you",
            stat: "24/7",
            statLabel: "Support"
        }
    ];

    return (
        <section className="relative py-20 px-4 md:px-8 overflow-hidden">
            {/* Background Image with Multiple Overlays */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.pexels.com/photos/4283384/fabric-textile-pattern-shibori.jpg?w=1920&h=1080&fit=crop"
                    alt="Fabric dye texture background"
                    className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#981438]/85 via-[#981438]/70 to-black/60"></div>
                {/* Pattern Overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-10 h-px bg-white/40"></div>
                        <span className="text-white/80 text-sm font-semibold tracking-[0.3em] uppercase">
                            Why Choose Us
                        </span>
                        <div className="w-10 h-px bg-white/40"></div>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        The <span className="relative inline-block">
                            Perfect Choice
                            <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4" fill="none">
                                <path d="M0 2L200 2" stroke="white" strokeWidth="2" strokeDasharray="4 4" opacity="0.5"/>
                            </svg>
                        </span>
                    </h2>
                    
                    <p className="text-white/70 text-base max-w-2xl mx-auto">
                        Discover why thousands of artists trust our premium fabric dyes for their creative journey
                    </p>
                </div>

                {/* Features Grid - Glassmorphism Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-14">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="group text-center p-5 rounded-2xl backdrop-blur-md bg-white/10 hover:bg-white/20 transition-all duration-500 border border-white/20 hover:border-white/40 hover:-translate-y-2"
                        >
                            {/* Icon with Glow Effect */}
                            <div className="relative inline-block mb-3">
                                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-3xl">{feature.icon}</span>
                                </div>
                            </div>
                            
                            {/* Title */}
                            <h3 className="text-white text-sm font-bold mb-1">
                                {feature.title}
                            </h3>
                            
                            {/* Description */}
                            <p className="text-white/60 text-xs leading-relaxed">
                                {feature.description}
                            </p>
                            
                            {/* Stat */}
                            <div className="mt-3 pt-2 border-t border-white/20">
                                <span className="text-white font-bold text-lg">{feature.stat}</span>
                                <span className="text-white/50 text-xs ml-1">{feature.statLabel}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Stats Bar */}
                <div className="backdrop-blur-md bg-black/30 rounded-2xl p-6 border border-white/20">
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-sm">🎨</div>
                                <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-sm">🌿</div>
                                <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-sm">⭐</div>
                            </div>
                            <div>
                                <p className="text-white text-sm font-semibold">Trusted by</p>
                                <p className="text-white/60 text-xs">5000+ artists worldwide</p>
                            </div>
                        </div>
                        
                        <div className="w-px h-8 bg-white/20 hidden md:block"></div>
                        
                        <div className="flex items-center gap-4">
                            <div className="text-center">
                                <p className="text-white font-bold text-xl">15+</p>
                                <p className="text-white/60 text-xs">Years Experience</p>
                            </div>
                            <div className="text-center">
                                <p className="text-white font-bold text-xl">50+</p>
                                <p className="text-white/60 text-xs">Dye Colors</p>
                            </div>
                            <div className="text-center">
                                <p className="text-white font-bold text-xl">100%</p>
                                <p className="text-white/60 text-xs">Natural</p>
                            </div>
                        </div>
                        
                        <button className="px-6 py-2 bg-white text-[#981438] rounded-full font-semibold text-sm hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-2">
                            Start Creating
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Floating Rating Badge */}
                <div className="absolute -left-4 top-1/4 hidden lg:block">
                    <div className="bg-white/10 backdrop-blur-md rounded-r-2xl p-3 border-l-4 border-white">
                        <div className="flex items-center gap-2">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-white text-sm font-semibold">4.9/5</span>
                        </div>
                        <p className="text-white/60 text-xs mt-1">From 500+ reviews</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;