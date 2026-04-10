'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const banners = [
  { id: 1, title: 'SUMMER GLOW', subtitle: 'Up to 40% Off', img: 'https://picsum.photos/seed/banner1/800/400', color: 'from-[#E63946]/90' },
  { id: 2, title: 'NEW ARRIVALS', subtitle: 'Shop the latest', img: 'https://picsum.photos/seed/banner2/800/400', color: 'from-[#9D4EDD]/90' },
  { id: 3, title: 'VIRAL FAVORITES', subtitle: 'As seen on TikTok', img: 'https://picsum.photos/seed/banner3/800/400', color: 'from-[#F4A261]/90' },
  { id: 4, title: 'CRUELTY FREE', subtitle: 'Beauty without compromise', img: 'https://picsum.photos/seed/banner4/800/400', color: 'from-[#FFB5A7]/90' },
  { id: 5, title: 'PRO TOOLS', subtitle: 'Elevate your routine', img: 'https://picsum.photos/seed/banner5/800/400', color: 'from-black/90' },
];

export default function RollingBanners() {
  // Duplicate the array to create a seamless infinite loop
  const duplicatedBanners = [...banners, ...banners];

  return (
    <section className="py-12 bg-white overflow-hidden border-b border-gray-100">
      <div className="relative w-full flex items-center">
        {/* 
          We animate from 0% to -50% because the content is duplicated.
          Once it reaches -50%, it snaps back to 0% seamlessly.
        */}
        <motion.div 
          className="flex gap-6 px-3 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        >
          {duplicatedBanners.map((banner, idx) => (
            <div 
              key={`${banner.id}-${idx}`} 
              className="relative w-[320px] md:w-[450px] h-[200px] md:h-[240px] rounded-[24px] overflow-hidden shrink-0 group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Image 
                src={banner.img} 
                alt={banner.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
                referrerPolicy="no-referrer" 
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${banner.color} via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity`} />
              
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                <p className="text-white/90 text-xs md:text-sm font-bold tracking-wider uppercase mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {banner.subtitle}
                </p>
                <h3 className="text-white text-2xl md:text-3xl font-display font-black leading-tight transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {banner.title}
                </h3>
                
                <div className="absolute right-6 bottom-6 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
