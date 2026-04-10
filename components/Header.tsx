'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';

const swatches = [
  { id: 'red', color: '#D91A2A', label: 'Red', type: 'glossy', href: '#category-lips' },
  { id: 'posh', color: '#C86B7B', label: 'Posh', type: 'powder', href: '#category-face' },
  { id: 'wicked', color: '#4A0E2E', label: 'Wicked', type: 'shimmer', href: '#category-eyes' },
  { id: 'tan', color: '#C68E58', label: 'Tan', type: 'powder', href: '#trending' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-3xl font-display font-black tracking-tighter">
          W<span className="text-[#E63946]">7</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link href="#shop" className="hover:text-[#E63946] transition-colors">Shop</Link>
          <Link href="#new" className="hover:text-[#E63946] transition-colors">New</Link>
          <Link href="#bestsellers" className="hover:text-[#E63946] transition-colors">Bestsellers</Link>
          <Link href="#offers" className="hover:text-[#E63946] transition-colors text-[#E63946]">Offers</Link>
        </nav>

        {/* Swatch Navigation */}
        <div className="flex items-center gap-4 md:gap-6">
          {swatches.map((swatch) => (
            <Link key={swatch.id} href={swatch.href}>
              <motion.div 
                className="group relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10"
                whileHover="hover"
                initial="initial"
              >
                {/* Main Swatch Body (Top Blob) */}
                <motion.div
                  variants={{
                    initial: { borderRadius: '50%', scaleY: 1 },
                    hover: { borderRadius: '20px 20px 4px 4px', scaleY: 1.05 }
                  }}
                  className={`absolute inset-0 z-10 ${
                    swatch.type === 'glossy' ? 'glossy-swatch' : 
                    swatch.type === 'shimmer' ? 'shimmer-swatch' : 'powder-swatch'
                  }`}
                  style={{ backgroundColor: swatch.color, transformOrigin: 'top' }}
                />
                
                {/* Smear Tail (Drops down on hover with jagged edge) */}
                <motion.div
                  variants={{
                    initial: { height: 0, opacity: 0 },
                    hover: { height: '90px', opacity: 1 }
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`absolute top-1/2 left-0 w-full z-0 ${
                    swatch.type === 'glossy' ? 'glossy-swatch' : 
                    swatch.type === 'shimmer' ? 'shimmer-swatch' : 'powder-swatch'
                  }`}
                  style={{ 
                    backgroundColor: swatch.color,
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 95% 85%, 88% 70%, 80% 95%, 70% 80%, 60% 100%, 50% 85%, 40% 95%, 30% 75%, 20% 90%, 10% 75%, 5% 85%, 0% 70%)',
                    transformOrigin: 'top'
                  }}
                />

                {/* Label */}
                <motion.span 
                  variants={{
                    initial: { opacity: 0, y: 0 },
                    hover: { opacity: 1, y: 110 }
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-0 text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-black text-white px-2.5 py-1 rounded-full shadow-lg pointer-events-none z-20"
                >
                  {swatch.label}
                </motion.span>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
