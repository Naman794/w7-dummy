import Link from 'next/link';
import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="text-4xl font-display font-black tracking-tighter mb-6 inline-block">
              W<span className="text-[#E63946]">7</span>
            </Link>
            <p className="text-gray-500 mb-6 max-w-sm">
              Makeup that hits different. We believe high-quality cosmetics shouldn&apos;t break the bank. 100% cruelty-free always.
            </p>
            <div className="flex gap-4">
              <SocialLink href="#" icon={Instagram} />
              <SocialLink href="#" icon={Twitter} />
              <SocialLink href="#" icon={Youtube} />
              <SocialLink href="#" icon={Facebook} />
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link href="#" className="hover:text-black transition-colors">Lips</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Face</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Eyes</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Cheeks</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Accessories</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">About</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link href="#" className="hover:text-black transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Cruelty Free</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Ingredients</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Press</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Help</h4>
            <ul className="space-y-4 text-gray-500">
              <li><Link href="#" className="hover:text-black transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Track Order</Link></li>
              <li><Link href="#" className="hover:text-black transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} W7 Cosmetics. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-black transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon: Icon }: { href: string, icon: any }) {
  return (
    <Link href={href} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
      <Icon className="w-5 h-5" />
    </Link>
  );
}
