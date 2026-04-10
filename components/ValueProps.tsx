'use client';

import { motion } from 'motion/react';
import { Heart, Sparkles, Zap, ShieldCheck } from 'lucide-react';

const props = [
  { icon: Heart, title: '100% Cruelty Free', desc: 'We love animals. None of our products are tested on them.' },
  { icon: Sparkles, title: 'High Pigment', desc: 'Maximum color payoff with minimum effort.' },
  { icon: Zap, title: 'Viral Sensations', desc: 'The products breaking the internet right now.' },
  { icon: ShieldCheck, title: 'Premium Quality', desc: 'Luxury formulas without the luxury price tag.' },
];

export default function ValueProps() {
  return (
    <section className="py-20 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {props.map((prop, index) => {
            const Icon = prop.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold mb-2">{prop.title}</h3>
                <p className="text-gray-500 text-sm">{prop.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
