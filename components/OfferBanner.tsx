'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function OfferBanner() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="offers" className="py-12 bg-[#E63946] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight mb-2 uppercase">
                Buy 2 Get 1 Free
              </h2>
              <p className="text-white/90 text-lg">On all lip products. Use code: <span className="font-bold bg-white text-[#E63946] px-2 py-1 rounded">LIPLOVE</span></p>
            </motion.div>
          </div>

          <div className="flex gap-4">
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <span className="text-3xl font-bold self-start mt-2">:</span>
            <TimeUnit value={timeLeft.minutes} label="Mins" />
            <span className="text-3xl font-bold self-start mt-2">:</span>
            <TimeUnit value={timeLeft.seconds} label="Secs" />
          </div>

          <div className="flex-1 flex justify-center md:justify-end">
            <button className="px-8 py-4 bg-white text-[#E63946] font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Shop Offer Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 bg-black/20 rounded-xl flex items-center justify-center backdrop-blur-sm mb-1">
        <span className="text-3xl font-display font-bold tabular-nums">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs font-bold uppercase tracking-wider opacity-80">{label}</span>
    </div>
  );
}
