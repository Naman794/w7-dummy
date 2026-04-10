'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const posts = [
  { id: 1, handle: '@makeupbyjess', likes: '12.4k', img: 'https://picsum.photos/seed/ugc1/400/600' },
  { id: 2, handle: '@glamwithsarah', likes: '8.2k', img: 'https://picsum.photos/seed/ugc2/400/600' },
  { id: 3, handle: '@glowupdaily', likes: '15.1k', img: 'https://picsum.photos/seed/ugc3/400/600' },
  { id: 4, handle: '@beautyhacks', likes: '9.5k', img: 'https://picsum.photos/seed/ugc4/400/600' },
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">W7 ON YOU</h2>
            <p className="text-gray-400 max-w-md">Tag @w7makeup and use #W7HitsDifferent to be featured on our page.</p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 font-bold hover:text-[#E63946] transition-colors">
            Follow Us on Instagram
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image 
                src={post.img} 
                alt={`Instagram post by ${post.handle}`} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Instagram-style overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-lg">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  {post.likes}
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 text-sm font-medium">
                {post.handle}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
