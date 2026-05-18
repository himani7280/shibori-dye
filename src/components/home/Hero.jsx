import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showSlideText, setShowSlideText] = useState(false);
  const [slideTextIndex, setSlideTextIndex] = useState(0);

  const slides = [
    {
      image: "https://images.pexels.com/photos/6851281/pexels-photo-6851281.jpeg",
      title: "100% Natural",
      subtitle: "Chemical-Free Dyes",
      description: "Pure, sustainable, and eco-friendly coloring solutions"
    },
    {
      image: "https://images.pexels.com/photos/6851284/pexels-photo-6851284.jpeg",
      title: "Vibrant Colors",
      subtitle: "Rich & Long-Lasting",
      description: "Intense pigments that stand the test of time"
    },
    {
      image: "https://images.pexels.com/photos/6851164/pexels-photo-6851164.jpeg",
      title: "Industrial Grade",
      subtitle: "Mass Production Ready",
      description: "Scalable solutions for modern manufacturing"
    },
    {
      image: "https://images.pexels.com/photos/6851149/pexels-photo-6851149.jpeg",
      title: "Sustainable Process",
      subtitle: "Eco-Friendly Manufacturing",
      description: "Reducing carbon footprint with every batch"
    },
    {
      image: "https://images.pexels.com/photos/6850542/pexels-photo-6850542.jpeg",
      title: "Global Standards",
      subtitle: "Certified Quality",
      description: "Meeting international industry requirements"
    },
    {
      image: "https://images.pexels.com/photos/6851176/pexels-photo-6851176.jpeg",
      title: "Innovation Hub",
      subtitle: "R&D Excellence",
      description: "Pioneering the future of natural dyes"
    },
    {
      image: "https://images.pexels.com/photos/6850760/pexels-photo-6850760.jpeg",
      title: "Partner With Us",
      subtitle: "Join The Revolution",
      description: "Together, let's color the world sustainably"
    }
  ];

  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = slides.map((slide) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = slide.image;
          img.onload = resolve;
          img.onerror = resolve;
        });
      });
      
      await Promise.all(imagePromises);
      setImagesLoaded(true);
    };

    preloadImages();
  }, []);

  useEffect(() => {
    if (!imagesLoaded) return;

    const rotateSlides = setInterval(() => {
      setShowSlideText(false);
      setSlideTextIndex(0);
      
      setTimeout(() => {
        setCurrentImageIndex((prev) => {
          const nextIndex = (prev + 1) % slides.length;
          return nextIndex;
        });
        setShowSlideText(true);
      }, 200);
    }, 5000);

    return () => clearInterval(rotateSlides);
  }, [imagesLoaded, slides.length]);

  useEffect(() => {
    if (showSlideText) {
      const timers = [
        setTimeout(() => setSlideTextIndex(1), 200),
        setTimeout(() => setSlideTextIndex(2), 500),
        setTimeout(() => setSlideTextIndex(3), 800),
      ];
      
      return () => timers.forEach(timer => clearTimeout(timer));
    }
  }, [showSlideText]);

  useEffect(() => {
    if (imagesLoaded) {
      setTimeout(() => setShowSlideText(true), 100);
    }
  }, [imagesLoaded]);

  if (!imagesLoaded) {
    return (
      <div id='home'
        className="flex items-center justify-center min-h-screen"
        style={{ background: 'linear-gradient(135deg, #14264c 0%, #a9804f 100%)' }}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#a9804f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#a9804f] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative min-w-full min-h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              idx === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            
            {/* Gradient Overlays with new colors */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#14264c]/80 via-[#14264c]/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#14264c]/70 via-transparent to-[#14264c]/30"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center">
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`transition-all duration-700 ${
                    idx === currentImageIndex ? 'block' : 'hidden'
                  }`}
                >
                  {/* Brand Tag */}
                  <div
                    className={`inline-block mb-6 px-4 py-2 bg-[#a9804f]/20 backdrop-blur-sm rounded-full transition-all duration-700 transform ${
                      slideTextIndex >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                    }`}
                  >
                    <span className="text-[#a9804f] font-semibold text-sm tracking-wide">
                      BAKHIYA SHIBORI
                    </span>
                  </div>

                  {/* Title */}
                  <h1
                    className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#a9804f] mb-4 transition-all duration-700 transform ${
                      slideTextIndex >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}
                  >
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-6 transition-all duration-700 delay-200 transform ${
                      slideTextIndex >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}
                  >
                    {slide.subtitle}
                  </h2>

                  {/* Description */}
                  <p
                    className={`text-base sm:text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto transition-all duration-700 delay-400 transform ${
                      slideTextIndex >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}
                  >
                    {slide.description}
                  </p>

                  {/* Buttons */}
                  <div
                    className={`flex flex-col sm:flex-row justify-center items-center gap-4 transition-all duration-700 delay-600 transform ${
                      slideTextIndex >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}
                  >
                    <button className="group flex px-6 sm:px-8 py-3 sm:py-4 bg-[#a9804f] hover:bg-[#a9804f]/90 text-[#14264c] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 gap-2 text-sm sm:text-base">
                      Discover More
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                    <button className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-[#a9804f]/50 hover:border-[#a9804f] text-[#a9804f] font-semibold rounded-full transition-all duration-300 hover:scale-105 text-sm sm:text-base">
                      Watch Video
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setShowSlideText(false);
              setTimeout(() => {
                setCurrentImageIndex(idx);
                setShowSlideText(true);
              }, 200);
            }}
            className={`transition-all duration-300 ${
              idx === currentImageIndex
                ? 'w-8 sm:w-12 h-1.5 sm:h-2 bg-[#a9804f]'
                : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/80'
            } rounded-full`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;