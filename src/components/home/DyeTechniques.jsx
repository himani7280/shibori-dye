import React, { useState } from 'react';

const DyeTechniques = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const techniques = [
        {
            step: "01",
            img: "https://images.pexels.com/photos/6851149/pexels-photo-6851149.jpeg",
            title: "Indigo Pole Wrapping",
            subtitle: "Arashi Shibori",
            description: "Arashi Shibori is created by wrapping fabric around a pole and binding it tightly before dyeing. This technique produces beautiful diagonal patterns that resemble flowing rain and movement, giving the fabric a bold and dynamic appearance.",
            duration: "2-3 hours",
            difficulty: "Intermediate",
            technique: "Pole wrapping method creates storm-like patterns"
        },
        {
            step: "02",
            img: "https://images.pexels.com/photos/6850870/pexels-photo-6850870.jpeg",
            title: "Tie & Bind Technique",
            subtitle: "Kumo Shibori",
            description: "Kumo Shibori involves carefully tying sections of fabric to create delicate circular and spiderweb-like patterns. The result is a soft, organic design that highlights the beauty of handcrafted dyeing techniques.",
            duration: "1-2 hours",
            difficulty: "Beginner",
            technique: "Binding creates spiderweb patterns"
        },
        {
            step: "03",
            img: "https://images.pexels.com/photos/6850817/pexels-photo-6850817.jpeg",
            title: "Folded Geometric",
            subtitle: "Itajime Shibori",
            description: "Itajime Shibori uses folding and clamping methods to form striking geometric patterns on fabric. This technique creates clean, symmetrical designs that blend traditional artistry with a modern aesthetic.",
            duration: "3-4 hours",
            difficulty: "Advanced",
            technique: "Folding creates geometric shapes"
        },
        {
            step: "04",
            img: "https://images.pexels.com/photos/6850658/pexels-photo-6850658.jpeg",
            title: "Artisan Dyeing",
            subtitle: "Handcrafted Process",
            description: "The hand dyeing process combines skilled craftsmanship with natural dye techniques to create rich textures and vibrant colors. Every piece is carefully dyed by artisans, making each fabric unique and full of character.",
            duration: "4-5 hours",
            difficulty: "Expert",
            technique: "Natural dyes create rich textures"
        },
        {
            step: "05",
            img: "https://images.pexels.com/photos/6851172/pexels-photo-6851172.jpeg",
            title: "Luxury Fabrics",
            subtitle: "Premium Collection",
            description: "Premium Shibori fabrics are crafted using high-quality materials and long-lasting dyes to ensure elegance, softness, and durability. These artistic textiles bring timeless style and handcrafted beauty to fashion and décor.",
            duration: "5-6 hours",
            difficulty: "Master",
            technique: "Premium quality with lasting colors"
        }
    ];

    const getDifficultyColor = (difficulty) => {
        const colors = {
            'Beginner': 'bg-green-100 text-green-700',
            'Intermediate': 'bg-blue-100 text-blue-700',
            'Advanced': 'bg-orange-100 text-orange-700',
            'Expert': 'bg-red-100 text-red-700',
            'Master': 'bg-purple-100 text-purple-700'
        };
        return colors[difficulty] || 'bg-gray-100 text-gray-700';
    };

    return (
        <section className="bg-white py-12 md:py-16 px-4 sm:px-6 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-10 md:mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#a9804f]/10 backdrop-blur-sm rounded-full mb-5 border border-[#a9804f]/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a9804f] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a9804f]"></span>
                        </span>
                        <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">Techniques</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                        <span className="text-[#14264c]">Master the Art of</span>
                        <span className="block text-[#a9804f] mt-2">Shibori Dyeing</span>
                    </h1>

                    <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
                        Discover five authentic Japanese resist-dyeing techniques that transform ordinary fabric into extraordinary art
                    </p>
                </div>

                {/* All Techniques - Reduced Gaps */}
                <div className="space-y-6 md:space-y-8">
                    {techniques.map((item, idx) => (
                        <div
                            key={idx}
                            className={`group flex flex-col ${
                                idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                            } gap-4 md:gap-6 lg:gap-8 items-center bg-white rounded-xl p-4 sm:p-5 md:p-6 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100`}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Image Section with Step */}
                            <div className="flex-1 w-full relative">
                                <div className="relative rounded-lg overflow-hidden shadow-md bg-gray-100">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    {/* Technique Badge Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="text-white text-xs sm:text-sm">{item.technique}</p>
                                    </div>
                                </div>

                                {/* Step Number Badge */}
                                <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#a9804f] rounded-lg md:rounded-xl flex items-center justify-center shadow-lg transform -rotate-6 group-hover:rotate-0 transition-all duration-300">
                                    <span className="text-[#14264c] text-lg sm:text-xl md:text-2xl font-bold">{item.step}</span>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="flex-1 w-full space-y-2 md:space-y-3 p-1 sm:p-2">
                                {/* Subtitle */}
                                <div>
                                    <span className="text-[#a9804f] text-xs sm:text-sm font-semibold uppercase tracking-wider">
                                        {item.subtitle}
                                    </span>

                                    {/* Title */}
                                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#14264c] mt-1 leading-tight">
                                        {item.title}
                                    </h3>

                                    {/* Divider */}
                                    <div className="w-12 h-0.5 bg-[#a9804f] mt-2 rounded-full"></div>
                                </div>

                                {/* Description */}
                                <p className="text-gray-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                                    {item.description}
                                </p>

                                {/* Meta Info - Duration & Difficulty */}
                                <div className="flex flex-wrap items-center gap-2 md:gap-3 pt-1">
                                    <div className="flex items-center gap-1.5">
                                        <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#14264c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-gray-600 text-xs sm:text-sm">{item.duration}</span>
                                    </div>

                                    <div className="w-px h-3 bg-gray-300"></div>

                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getDifficultyColor(item.difficulty)}`}>
                                        {item.difficulty}
                                    </span>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap gap-2 md:gap-3 pt-2">
                                    <button className="px-3 md:px-4 py-1.5 md:py-2 bg-[#14264c] text-[#a9804f] rounded-lg font-semibold text-xs md:text-sm hover:bg-[#14264c]/90 transition-colors shadow-md">
                                        Learn Technique
                                    </button>
                                    <button className="px-3 md:px-4 py-1.5 md:py-2 border-2 border-[#a9804f] text-[#a9804f] rounded-lg font-semibold text-xs md:text-sm hover:bg-[#a9804f] hover:text-[#14264c] transition-all">
                                        Watch Video
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DyeTechniques;