'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#fafafa]">
      {/* Background decorative elements */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-[#FFB5A7] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-40 -right-20 w-72 h-72 bg-[#9D4EDD] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-32 left-1/2 w-80 h-80 bg-[#F4A261] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider mb-6">
                New Collection
              </span>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] tracking-tighter mb-6">
                MAKEUP THAT <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63946] via-[#9D4EDD] to-[#F4A261]">
                  HITS DIFFERENT
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-md font-medium">
                Luxury looks without the luxury price. Express yourself with high-pigment, cruelty-free formulas.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link href="#shop" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-black rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95">
                  <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
                  <span className="relative z-10 flex items-center gap-2">
                    Shop Now
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </Link>
                <Link href="#explore" className="inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-white border-2 border-black rounded-full hover:bg-gray-50 transition-colors">
                  Explore Shades
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative">
                      <Image 
                        src={`https://picsum.photos/seed/face${i}/100/100`} 
                        alt="User" 
                        fill 
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium">
                  <span className="font-bold">10k+</span> 5-star reviews
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image Content */}
          <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center">
            {/* Badge */}
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 12 }}
              transition={{ type: "spring", delay: 0.5 }}
              className="absolute top-10 right-10 z-30 bg-[#E63946] text-white w-24 h-24 rounded-full flex items-center justify-center font-bold text-center leading-tight shadow-xl border-4 border-white"
            >
              UNDER <br/> ₹499
            </motion.div>

            {/* Main Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-20 w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image 
                src="https://picsum.photos/seed/makeup1/800/800" 
                alt="W7 Makeup Collection" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
            </motion.div>

            {/* Floating Swatches */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-8 top-1/4 w-24 h-24 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-[#E63946] glossy-swatch z-30 shadow-lg"
            />
            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute right-0 bottom-1/4 w-32 h-32 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-[#9D4EDD] shimmer-swatch z-10 shadow-lg"
            />
            <motion.div 
              animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute left-1/4 -bottom-10 w-20 h-20 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-[#F4A261] glossy-swatch z-30 shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
