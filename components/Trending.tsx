'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const products = [
  {
    id: 1,
    name: 'Velvet Kiss Lip Gloss',
    price: '₹349',
    rating: 4.8,
    reviews: 124,
    image: 'https://picsum.photos/seed/prod1/400/400',
    shades: ['#E63946', '#F4A261', '#FFB5A7', '#9D4EDD'],
    badge: 'Viral'
  },
  {
    id: 2,
    name: 'Flawless Filter Foundation',
    price: '₹499',
    rating: 4.9,
    reviews: 342,
    image: 'https://picsum.photos/seed/prod2/400/400',
    shades: ['#FDE2E4', '#FAD2E1', '#E2ECE9', '#BEE1E6', '#DFE7FD'],
    badge: 'Bestseller'
  },
  {
    id: 3,
    name: 'Neon Nights Palette',
    price: '₹449',
    rating: 4.7,
    reviews: 89,
    image: 'https://picsum.photos/seed/prod3/400/400',
    shades: ['#9D4EDD', '#E63946', '#000000'],
    badge: 'New'
  },
  {
    id: 4,
    name: 'Glow Getter Highlighter',
    price: '₹299',
    rating: 4.6,
    reviews: 215,
    image: 'https://picsum.photos/seed/prod4/400/400',
    shades: ['#FFD700', '#FFB6C1', '#E6E6FA'],
    badge: ''
  }
];

export default function Trending() {
  return (
    <section id="trending" className="py-24 bg-[#fafafa]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">TRENDING NOW</h2>
          <p className="text-gray-600 max-w-md mx-auto">The products everyone is talking about. Grab them before they&apos;re gone.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: any, index: number }) {
  const [activeShade, setActiveShade] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
        {product.badge && (
          <div className="absolute top-3 left-3 z-10 bg-black text-white text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
            {product.badge}
          </div>
        )}
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors">
            Add to Bag
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
          <span className="font-display font-bold text-lg">{product.price}</span>
        </div>
        
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span>({product.reviews})</span>
        </div>

        {/* Shade Selector */}
        <div className="pt-3 flex items-center gap-2">
          {product.shades.slice(0, 4).map((shade: string, i: number) => (
            <button
              key={i}
              onClick={() => setActiveShade(i)}
              className={`w-6 h-6 rounded-full border-2 transition-all ${activeShade === i ? 'border-black scale-110' : 'border-transparent hover:scale-110'}`}
              style={{ backgroundColor: shade }}
              aria-label={`Select shade ${i + 1}`}
            />
          ))}
          {product.shades.length > 4 && (
            <span className="text-xs font-medium text-gray-500">+{product.shades.length - 4}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
