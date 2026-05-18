import React from "react";
import {
  Palette,
  Droplets,
  Sparkles,
  Shirt,
  BrushCleaning,
  Waves,
} from "lucide-react";

const services = [
  {
    icon: <Palette size={28} />,
    title: "Shibori Dye",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    desc: "Luxury handcrafted Shibori patterns with premium textures and elegant artistic finishing.",
  },
  {
    icon: <Droplets size={28} />,
    title: "Tie Dye",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    desc: "Creative tie dye solutions designed for trendy fashion collections and modern apparel.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Plain Dye",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    desc: "Smooth and vibrant plain dyeing available in premium shades and luxury quality finish.",
  },
  {
    icon: <Shirt size={28} />,
    title: "Zip Dye",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
    desc: "Unique zip dye artwork specially crafted for premium streetwear and fashion brands.",
  },
  {
    icon: <BrushCleaning size={28} />,
    title: "Fabric Washing",
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop",
    desc: "Professional fabric washing process for softness, durability and premium comfort feel.",
  },
  {
    icon: <Waves size={28} />,
    title: "Custom Colours",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
    desc: "Unlimited trendy and customized colour options available for every fabric style.",
  },
];

const Service = () => {
  return (
    <section
      id="service"
      className="relative py-24 px-5 md:px-10 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1800&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#14264c]/90"></div>

      {/* Blur Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#a9804f]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#a9804f]/20 rounded-full blur-3xl"></div>

      {/* Heading */}
      <div className="relative z-[6] max-w-7xl mx-auto text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 backdrop-blur-sm rounded-full mb-6 border border-white/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a9804f] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a9804f]"></span>
          </span>
          <span className="text-sm font-semibold text-[#a9804f] tracking-wide uppercase">Our services</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
          Creative
          <span className="text-[#a9804f]"> Dyeing </span>
          Excellence
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-white/90 leading-8 text-base md:text-lg">
          Premium fabric dyeing crafted with artistic textures, modern fashion
          trends and luxurious finishing for brands and custom collections.
        </p>
      </div>

      {/* Cards Grid with varied sizes */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 auto-rows-fr">
          {services.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                index === 0 || index === 5 ? 'md:row-span-1 xl:row-span-1' : ''
              }`}
            >
              <div className="relative h-[380px] md:h-[400px] lg:h-[420px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#14264c] via-[#14264c]/40 to-transparent"></div>

                {/* Top Icon */}
                <div className="absolute top-5 left-5 z-20">
                  <div className="w-14 h-14 rounded-2xl bg-[#a9804f] flex items-center justify-center text-[#14264c] shadow-xl transform group-hover:scale-110 transition duration-300">
                    {item.icon}
                  </div>
                </div>

                {/* Normal Content (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#a9804f] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                </div>

                {/* Hover Content (Full Overlay) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-[#14264c]/95 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 z-30">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition duration-500">
                    <span className="text-[#a9804f] uppercase tracking-[4px] text-sm font-semibold mb-3 inline-block">
                      Premium Quality
                    </span>

                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                      {item.title}
                    </h2>

                    <p className="text-white/90 leading-relaxed text-sm md:text-base mb-6">
                      {item.desc}
                    </p>

                    <button className="px-6 py-2.5 rounded-full bg-[#a9804f] text-[#14264c] font-semibold hover:bg-[#a9804f]/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                      Explore Collection
                    </button>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-[#a9804f]/30 blur-3xl rounded-full group-hover:bg-[#a9804f]/50 transition duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;