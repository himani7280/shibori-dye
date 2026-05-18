import React, { useState, useEffect } from 'react';
import { X, Eye, ArrowRight, Sparkles } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const galleryItems = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/6851281/pexels-photo-6851281.jpeg',
      title: 'Premium Dyed Fabrics',
      description: 'Exquisite colors on premium quality textiles',
      size: 'large'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/6851284/pexels-photo-6851284.jpeg',
      title: 'Silk Collection',
      description: 'Luxurious silk with perfect color depth',
      size: 'small'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/6851164/pexels-photo-6851164.jpeg',
      title: 'Dyeing Process',
      description: 'Professional dyeing techniques in action',
      size: 'small'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/6851149/pexels-photo-6851149.jpeg',
      title: 'Finished Products',
      description: 'Beautifully dyed products ready for delivery',
      size: 'large'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/6850542/pexels-photo-6850542.jpeg',
      title: 'Cotton Masterpieces',
      description: 'Soft cotton with long-lasting vibrant colors',
      size: 'small'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/6851176/pexels-photo-6851176.jpeg',
      title: 'Modern Studio',
      description: 'State-of-the-art dyeing facility',
      size: 'medium'
    },
    {
      id: 7,
      image: 'https://images.pexels.com/photos/6850760/pexels-photo-6850760.jpeg',
      title: 'Quality Assurance',
      description: 'Ensuring perfect color consistency',
      size: 'medium'
    },
  ];

  return (
    <section id='gallery' className="relative py-10 sm:py-20 overflow-hidden bg-white">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#a9804f]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#a9804f]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#14264c]/5 rounded-full blur-3xl"></div>
        
        {/* Floating dots */}
        <div className="absolute top-10 left-[10%] w-2 h-2 bg-[#a9804f] rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-[15%] w-3 h-3 bg-[#a9804f] rounded-full animate-float delay-700"></div>
        <div className="absolute top-1/3 right-[25%] w-2 h-2 bg-[#a9804f] rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-1/3 left-[20%] w-2 h-2 bg-[#a9804f] rounded-full animate-float delay-500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className={`text-center mb-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#a9804f]/10 to-[#14264c]/10 backdrop-blur-sm rounded-full mb-6 border border-[#a9804f]/20">
            <Sparkles className="w-4 h-4 text-[#a9804f]" />
            <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">Our Gallery</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#14264c] to-[#1a2e5c] bg-clip-text text-transparent">Colors That</span>
            <br />
            <span className="bg-gradient-to-r from-[#a9804f] to-[#c9a05c] bg-clip-text text-transparent">Tell a Story</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-[#a9804f] to-[#14264c] mx-auto rounded-full mb-6"></div>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our exquisite collection of dyed fabrics and products, where every piece showcases 
            the perfect blend of artistry and precision
          </p>
        </div>

        {/* Gallery Grid - Reduced Height */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[260px] gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`group cursor-pointer transition-all duration-1000 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              } ${
                item.size === 'large' ? 'lg:row-span-2 lg:col-span-1' : 
                item.size === 'medium' ? 'lg:row-span-1' : 'lg:row-span-1'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(item)}
            >
              <div className="relative h-full overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#14264c]/90 via-[#14264c]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                {/* Content on Hover */}
                <div className="absolute inset-x-0 bottom-0 p-5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-[#a9804f]/30">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-[#a9804f] rounded-full flex items-center justify-center">
                        <span className="text-[#14264c] text-sm">🎨</span>
                      </div>
                      <span className="text-xs font-semibold text-[#a9804f] uppercase tracking-wider bg-[#14264c]/30 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-white/80 text-xs">{item.description}</p>
                  </div>
                </div>

                {/* Eye Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-[#a9804f] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                  <Eye className="w-5 h-5 text-[#14264c]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className={`text-center mt-16 transition-all duration-300 delay-100 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <button className="group relative px-10 py-4 bg-[#14264c] text-[#a9804f] font-bold rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <span className="relative z-10 flex items-center gap-3 text-lg">
              View Full Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#a9804f] to-[#14264c] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></div>
          </button>
        </div>
      </div>

      {/* Lightbox Modal - Fixed for Mobile */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#14264c]/95 backdrop-blur-lg animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl">
            {/* Close Button - Made more visible and accessible on mobile */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:rotate-90 backdrop-blur-md border border-white/20"
              style={{ zIndex: 50 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            
            {/* Close button alternative for very small screens (tap outside) */}
            <div 
              className="absolute inset-0 z-0"
              onClick={() => setSelectedImage(null)}
            ></div>
            
            <div className="grid md:grid-cols-2 gap-0 relative z-10">
              {/* Image Section */}
              <div className="relative h-64 sm:h-80 md:h-[450px] overflow-hidden bg-[#14264c]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14264c]/50 via-transparent to-transparent md:hidden"></div>
                
                {/* Mobile swipe hint */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 md:hidden bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                  <p className="text-white text-xs">Tap outside to close</p>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-center">
                <div className="mb-4 sm:mb-6">
                  <div className="inline-flex items-center gap-2 px-2 py-1 sm:px-3 sm:py-1.5 bg-[#a9804f]/10 rounded-full mb-3 sm:mb-4">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#a9804f] rounded-full animate-pulse"></span>
                    <span className="text-[10px] sm:text-xs font-semibold text-[#14264c] uppercase tracking-wider">
                      Premium Quality
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#14264c] mb-2 sm:mb-3">{selectedImage.title}</h3>
                  <div className="w-12 sm:w-16 h-0.5 sm:h-1 bg-[#a9804f] rounded-full mb-3 sm:mb-4"></div>
                  <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#a9804f]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-base sm:text-lg">🎨</span>
                    </div>
                    <div>
                      <p className="text-[#14264c] font-semibold text-sm sm:text-base">Premium Quality Dyes</p>
                      <p className="text-gray-500 text-xs sm:text-sm">Long-lasting vibrant colors</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#a9804f]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-base sm:text-lg">✨</span>
                    </div>
                    <div>
                      <p className="text-[#14264c] font-semibold text-sm sm:text-base">Expert Craftsmanship</p>
                      <p className="text-gray-500 text-xs sm:text-sm">Professional dyeing process</p>
                    </div>
                  </div>
                </div>

                <button className="px-4 py-2 sm:px-6 sm:py-3 bg-[#14264c] text-[#a9804f] rounded-full font-semibold text-sm sm:text-base hover:bg-[#14264c]/90 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
                  Get a Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Gallery;