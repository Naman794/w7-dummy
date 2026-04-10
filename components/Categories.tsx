'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { id: 'lips', title: 'Lips', desc: 'Gloss, Matte & Liners', color: '#E63946', img: 'https://picsum.photos/seed/lips/400/500' },
  { id: 'face', title: 'Face', desc: 'Foundation & Concealer', color: '#F4A261', img: 'https://picsum.photos/seed/face_makeup/400/500' },
  { id: 'eyes', title: 'Eyes', desc: 'Palettes & Mascara', color: '#9D4EDD', img: 'https://picsum.photos/seed/eyes/400/500' },
  { id: 'cheeks', title: 'Cheeks', desc: 'Blush & Highlight', color: '#FFB5A7', img: 'https://picsum.photos/seed/cheeks/400/500' },
];

export default function Categories() {
  return (
    <section id="shop" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">SHOP BY CATEGORY</h2>
            <p className="text-gray-600 max-w-md">Find your perfect match across our entire range of high-performance cosmetics.</p>
          </div>
          <Link href="/all" className="hidden md:inline-flex items-center gap-2 font-bold hover:text-[#E63946] transition-colors">
            View All Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[24px] overflow-hidden bg-gray-100 aspect-[4/5] cursor-pointer"
            >
              <Image 
                src={cat.img} 
                alt={cat.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Swatch indicator */}
                <div 
                  className="w-12 h-12 rounded-full mb-4 glossy-swatch transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ backgroundColor: cat.color }}
                />
                
                <h3 className="text-3xl font-display font-bold text-white mb-1">{cat.title}</h3>
                <p className="text-white/80 text-sm font-medium mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  {cat.desc}
                </p>
                
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-150">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/all" className="inline-flex items-center gap-2 font-bold hover:text-[#E63946] transition-colors">
            View All Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
