'use client';

import { motion } from 'motion/react';

export default function EmailCapture() {
  return (
    <section className="py-24 bg-[#fafafa]">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white rounded-[32px] p-8 md:p-16 text-center relative overflow-hidden"
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#9D4EDD] rounded-full mix-blend-screen filter blur-[80px] opacity-40 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#E63946] rounded-full mix-blend-screen filter blur-[80px] opacity-40 translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">JOIN THE W7 SQUAD</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Sign up for our newsletter and get 15% off your first order. Plus, early access to new drops and exclusive offers.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors"
                required
              />
              <button 
                type="submit"
                className="bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">
              By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
