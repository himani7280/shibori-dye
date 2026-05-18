import React, { useState } from 'react';
import { ChevronRight, Droplet, Eye, ShoppingBag, Sparkles } from 'lucide-react';

const ColorCollection = () => {
    const [selectedColor, setSelectedColor] = useState(null);
    const [hoveredCollection, setHoveredCollection] = useState(null);

    const dyeCollections = [
        {
            name: "Indigo Collection",
            image: "https://images.pexels.com/photos/34558680/pexels-photo-34558680.jpeg",
            description: "Deep, mystical blues that capture the essence of tradition and elegance",
            colors: [
                { name: "Deep Indigo", code: "#1a365d", hex: "#1a365d", inStock: true, shade: "Dark" },
                { name: "Royal Blue", code: "#2b6cb0", hex: "#2b6cb0", inStock: true, shade: "Medium" },
                { name: "Midnight Blue", code: "#1e3a8a", hex: "#1e3a8a", inStock: true, shade: "Deep" }
            ]
        },
        {
            name: "Crimson Collection",
            image: "https://images.pexels.com/photos/6850489/pexels-photo-6850489.jpeg",
            description: "Rich, passionate reds that make a bold and timeless statement",
            colors: [
                { name: "Deep Crimson", code: "#981438", hex: "#981438", inStock: true, shade: "Rich" },
                { name: "Burgundy Red", code: "#722f37", hex: "#722f37", inStock: true, shade: "Wine" },
                { name: "Ruby Rose", code: "#d53f8c", hex: "#d53f8c", inStock: false, shade: "Pink" }
            ]
        },
        {
            name: "Earth Collection",
            image: "https://images.pexels.com/photos/6850737/pexels-photo-6850737.jpeg",
            description: "Warm, organic tones inspired by nature's finest elements",
            colors: [
                { name: "Terracotta", code: "#c45a3b", hex: "#c45a3b", inStock: true, shade: "Warm" },
                { name: "Golden Ochre", code: "#d4a13e", hex: "#d4a13e", inStock: true, shade: "Golden" },
                { name: "Warm Sand", code: "#e8c97a", hex: "#e8c97a", inStock: true, shade: "Light" }
            ]
        },
        {
            name: "Forest Collection",
            image: "https://images.pexels.com/photos/6850697/pexels-photo-6850697.jpeg",
            description: "Fresh, vibrant greens that bring life and energy to any fabric",
            colors: [
                { name: "Forest Green", code: "#2d5a27", hex: "#2d5a27", inStock: true, shade: "Deep" },
                { name: "Sage Green", code: "#87a96b", hex: "#87a96b", inStock: true, shade: "Soft" },
                { name: "Mint Fresh", code: "#98fb98", hex: "#98fb98", inStock: false, shade: "Light" }
            ]
        }
    ];

    return (
        <section className="bg-gradient-to-br from-white via-[#faf8f0] to-[#f5f2e8] py-20 px-4 md:px-8 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#a9804f]/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#14264c]/5 rounded-full blur-3xl"></div>
            
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#a9804f]/10 to-[#14264c]/10 backdrop-blur-sm rounded-full mb-6 border border-[#a9804f]/20">
                        <Sparkles className="w-4 h-4 text-[#a9804f]" />
                        <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">Premium Collection</span>
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-[#14264c] to-[#1a2e5c] bg-clip-text text-transparent">
                            Explore the Timeless
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-[#a9804f] to-[#c9a05c] bg-clip-text text-transparent">
                            Shades of Shibori Art
                        </span>
                    </h2>

                    <div className="w-24 h-1 bg-gradient-to-r from-[#a9804f] to-[#14264c] mx-auto rounded-full mb-6"></div>

                    <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                        Explore our exquisite collection of dyed fabrics and products, where every piece showcases
                        the perfect blend of artistry and precision
                    </p>
                </div>

                {/* Collections Grid */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {dyeCollections.map((collection, idx) => (
                        <div
                            key={idx}
                            className="group relative"
                            onMouseEnter={() => setHoveredCollection(idx)}
                            onMouseLeave={() => setHoveredCollection(null)}
                        >
                            {/* Card Glow Effect */}
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#a9804f] to-[#14264c] rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                            
                            {/* Main Card */}
                            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                                <div className="flex flex-col md:flex-row">
                                    {/* Image Section */}
                                    <div className="md:w-2/5 relative overflow-hidden bg-gradient-to-br from-[#14264c] to-[#1a2e5c]">
                                        <img
                                            src={collection.image}
                                            alt={collection.name}
                                            className="w-full h-64 md:h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                        
                                        {/* Collection Badge */}
                                        <div className="absolute top-4 left-4">
                                            <div className="px-3 py-1.5 bg-[#a9804f]/90 backdrop-blur-sm rounded-lg">
                                                <span className="text-white text-xs font-bold tracking-wide">{idx + 1}</span>
                                            </div>
                                        </div>

                                        {/* Overlay Icon */}
                                        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <div className="w-10 h-10 rounded-full bg-[#a9804f] flex items-center justify-center">
                                                <Droplet className="w-5 h-5 text-[#14264c]" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="md:w-3/5 p-6">
                                        <h3 className="text-2xl lg:text-3xl font-bold text-[#14264c] mb-2 group-hover:text-[#a9804f] transition-colors duration-300">
                                            {collection.name}
                                        </h3>
                                        
                                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                            {collection.description}
                                        </p>

                                        {/* Color Palette */}
                                        <div className="mb-4">
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="w-8 h-px bg-gradient-to-r from-[#a9804f] to-transparent"></div>
                                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Color Palette</span>
                                            </div>
                                            <div className="flex gap-4">
                                                {collection.colors.map((color, colorIdx) => (
                                                    <div
                                                        key={colorIdx}
                                                        className="text-center group/color"
                                                        onMouseEnter={() => setSelectedColor(color)}
                                                        onMouseLeave={() => setSelectedColor(null)}
                                                    >
                                                        <div className="relative">
                                                            <div className={`w-14 h-14 rounded-full shadow-md cursor-pointer transform transition-all duration-300 group-hover/color:scale-110 group-hover/color:shadow-xl ${
                                                                color.inStock ? 'hover:rotate-6' : ''
                                                            }`}
                                                            style={{ backgroundColor: color.code }}>
                                                                {!color.inStock && (
                                                                    <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                                                                        <span className="text-white text-[8px] font-bold">OUT</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            {/* Tooltip */}
                                                            {selectedColor === color && (
                                                                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#14264c] text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20">
                                                                    {color.name}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <p className="text-[10px] font-medium text-gray-600 mt-2">{color.shade}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex gap-3">
                                            <button className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#14264c] to-[#1a2e5c] text-[#a9804f] rounded-xl font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2 group/btn">
                                                <Eye className="w-4 h-4" />
                                                Explore Colors
                                                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </button>
                                            <button className="px-4 py-2.5 border-2 border-[#a9804f] text-[#14264c] rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-[#a9804f] hover:text-white hover:shadow-lg flex items-center gap-2">
                                                <ShoppingBag className="w-4 h-4" />
                                                Sample
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#14264c] to-[#1a2e5c] rounded-full shadow-xl">
                        <div className="flex -space-x-2">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-[#a9804f] border-2 border-white flex items-center justify-center">
                                    <span className="text-[#14264c] text-xs font-bold">✓</span>
                                </div>
                            ))}
                        </div>
                        <span className="text-white font-semibold">Trusted by 500+ Fashion Brands</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ColorCollection;