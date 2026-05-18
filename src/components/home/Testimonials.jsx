// import React from 'react'

// const Testimonials = () => {
//   const testimonialsData = [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       role: "CEO, TechStart",
//       image: "https://randomuser.me/api/portraits/women/1.jpg",
//       review: "The intricate beauty of Shibori dyeing has completely transformed our fabric collection. Every piece reflects true craftsmanship and timeless elegance."
//     },
//     {
//       id: 2,
//       name: "Michael Chen",
//       role: "Product Manager",
//       image: "https://randomuser.me/api/portraits/men/2.jpg",
//       review: "These handcrafted Shibori fabrics exceeded our expectations. The rich colors, unique patterns, and artisan quality make every design feel special."
//     },
//     {
//       id: 3,
//       name: "Emily Rodriguez",
//       role: "Marketing Director",
//       image: "https://randomuser.me/api/portraits/women/3.jpg",
//       review: "From the texture to the traditional dye patterns, every fabric tells a story of artistry and heritage. We couldn’t be happier with the collection."
//     }
//   ]

//   return (
//     <section className='min-w-7xl bg-[#fafaef] py-10 px-8 md:px-12'>
//       <div className='max-w-7xl mx-auto'>
//         {/* Section Header */}
//         <div className='text-center mb-16'>
//           <h2 className='text-4xl md:text-5xl font-bold text-[#a9804f] mb-4'>
//             What Our <span className='text-[#14264c]'>Clients Say</span>
//           </h2>
//           <p className='text-gray-700 text-lg max-w-2xl mx-auto'>
//             Don't just take our word for it - hear from some of our satisfied customers
//           </p>
//         </div>

       
//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:mb-[30px] gap-16  md:gap-12'>
//           {testimonialsData.map((testimonial) => (
//             <div key={testimonial.id} className='relative'>
              
//               <div className='bg-[#a9804f] rounded-tl-[100px] rounded-br-[100px] shadow-lg pt-16  pb-8 px-6 text-center'>
                
//                 <div className='absolute -top-10 left-1/2 transform -translate-x-1/2'>
//                   <div className='w-24 h-24 rounded-full border-4 border-[#14264c] shadow-md overflow-hidden bg-white'>
//                     <img 
//                       src={testimonial.image} 
//                       alt={testimonial.name}
//                       className='w-full h-full object-cover'
//                     />
//                   </div>
//                 </div>
                
             
//                 <div className='mt-4 mb-6'>
//                   <p className='text-[#14264c] leading-relaxed italic'>
//                     "{testimonial.review}"
//                   </p>
//                 </div>
                
               
//                 <div className='flex justify-center gap-1 mb-4'>
//                   {[...Array(5)].map((_, i) => (
//                     <svg key={i} className='w-5 h-5 text-yellow-500 fill-current' viewBox="0 0 20 20">
//                       <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
//                     </svg>
//                   ))}
//                 </div>
                
                
//                 <div>
//                   <h4 className='font-semibold text-[#fafaef] text-lg'>
//                     {testimonial.name}
//                   </h4>
//                   <p className='text-[#14264c] text-sm'>
//                     {testimonial.role}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
// export default Testimonials








import React from 'react'

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      review: "The intricate beauty of Shibori dyeing has completely transformed our fabric collection. Every piece reflects true craftsmanship and timeless elegance."
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      review: "These handcrafted Shibori fabrics exceeded our expectations. The rich colors, unique patterns, and artisan quality make every design feel special."
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Director",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      review: "From the texture to the traditional dye patterns, every fabric tells a story of artistry and heritage. We couldn't be happier with the collection."
    }
  ]

  return (
    <section className='w-full bg-white py-16 px-4 md:px-8 overflow-hidden'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-12 md:mb-16'>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#a9804f]/10 backdrop-blur-sm rounded-full mb-5 border border-[#a9804f]/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a9804f] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a9804f]"></span>
            </span>
            <span className="text-sm font-semibold text-[#14264c] tracking-wide uppercase">Testimonials</span>
          </div>
          
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-4'>
            <span className='text-[#14264c]'>What Our</span>
            <span className='text-[#a9804f]'> Clients Say</span>
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-[#a9804f] to-[#14264c] mx-auto rounded-full mb-5"></div>
          
          <p className='text-gray-600 text-base md:text-lg max-w-2xl mx-auto'>
            Don't just take our word for it - hear from some of our satisfied customers
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10'>
          {testimonialsData.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className='group relative animate-fadeInUp'
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Card Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#a9804f] to-[#14264c] rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
              
              {/* Main Card */}
              <div className='relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 overflow-visible'>
                {/* Decorative Top Bar */}
                <div className='absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#a9804f] to-[#14264c] rounded-t-2xl'></div>
                
                {/* Card Content */}
                <div className='pt-16 pb-6 px-6'>
                  {/* Quote Icon */}
                  <div className='absolute top-4 right-4 opacity-10'>
                    <svg className='w-12 h-12 text-[#a9804f]' fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  
                  {/* Review Text */}
                  <div className='text-center mb-4'>
                    <p className='text-gray-600 leading-relaxed text-sm italic'>
                      "{testimonial.review}"
                    </p>
                  </div>
                  
                  {/* Star Ratings */}
                  <div className='flex justify-center gap-1 mb-5'>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className='w-4 h-4 text-[#a9804f] fill-current' viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  
                  {/* User Info */}
                  <div className='text-center'>
                    <h4 className='font-bold text-[#14264c] text-lg mb-1'>
                      {testimonial.name}
                    </h4>
                    <p className='text-[#a9804f] text-sm font-medium'>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                
                {/* Decorative Bottom Pattern */}
                <div className='absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#a9804f] to-[#14264c] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl'></div>
              </div>
              
              {/* Avatar - Half Inside, Half Outside (Top Center) */}
              <div className='absolute -top-12 left-1/2 transform -translate-x-1/2 z-10'>
                <div className='relative'>
                  {/* Outer ring with shadow */}
                  <div className='w-24 h-24 rounded-full border-4 border-[#a9804f] shadow-lg bg-white p-1'>
                    {/* Image container */}
                    <div className='w-full h-full rounded-full overflow-hidden bg-[#14264c]/5'>
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className='w-full h-full object-cover object-center'
                      />
                    </div>
                  </div>
                  {/* Verified badge */}
                  <div className='absolute -bottom-1 -right-1 w-7 h-7 bg-[#14264c] rounded-full flex items-center justify-center border-2 border-white shadow-md'>
                    <svg className='w-3.5 h-3.5 text-[#a9804f]' fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust Badge */}
        <div className='text-center mt-16'>
          <div className='inline-flex items-center gap-4 px-6 py-3 bg-[#14264c]/5 rounded-full'>
            <div className='flex -space-x-2'>
              {[...Array(4)].map((_, i) => (
                <div key={i} className='w-8 h-8 rounded-full bg-[#a9804f] border-2 border-white flex items-center justify-center'>
                  <span className='text-[#14264c] text-xs font-bold'>✓</span>
                </div>
              ))}
            </div>
            <span className='text-[#14264c] font-semibold text-sm'>Trusted by 500+ happy clients</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}

export default Testimonials