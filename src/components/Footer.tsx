import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-aman-bg py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-serif tracking-[0.4em] mb-10 uppercase">AVIRAH</h2>
          <p className="text-[12px] text-deep-black/60 leading-relaxed max-w-xs font-light tracking-wide">
            Mediterranean linen, sun-drenched fibers, and the art of slow living. Designed for the refined individual who values tactile heritage and timeless silhouettes.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.4em] text-deep-black/40 mb-10 uppercase font-light">COLLECTIONS</h3>
          <ul className="space-y-5 text-[12px] tracking-widest font-light">
            <li><button className="hover:text-taupe transition-colors cursor-pointer">THE LINEN EDIT</button></li>
            <li><button className="hover:text-taupe transition-colors cursor-pointer">SUMMER SILKS</button></li>
            <li><button className="hover:text-taupe transition-colors cursor-pointer">ARCHITECTURAL KNITS</button></li>
            <li><button className="hover:text-taupe transition-colors cursor-pointer">ACCESSORIES</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.4em] text-deep-black/40 mb-10 uppercase font-light">CONTACT</h3>
          <ul className="space-y-5 text-[12px] tracking-widest font-light">
            <li className="flex items-center space-x-3">
              <Phone className="w-3 h-3 text-deep-black/40" />
              <span>+30 210 321 4321</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-3 h-3 text-deep-black/40" />
              <span className="uppercase">CONCIERGE@AVIRAH.COM</span>
            </li>
            <li className="flex items-center space-x-3">
              <Instagram className="w-3 h-3 text-deep-black/40" />
              <a href="https://instagram.com/avirah_mediterranean" target="_blank" rel="noreferrer" className="hover:text-taupe transition-colors uppercase">@AVIRAH_MEDITERRANEAN</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.4em] text-deep-black/40 mb-10 uppercase font-light">NEWSLETTER</h3>
          <p className="text-[12px] text-deep-black/60 mb-8 font-light leading-relaxed">Join our list for intentional updates and seasonal linen edits.</p>
          <div className="flex border-b border-deep-black/20 pb-3">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="bg-transparent text-[11px] tracking-widest focus:outline-none w-full font-light"
            />
            <button className="text-[11px] tracking-[0.3em] font-light uppercase hover:text-taupe transition-colors cursor-pointer">JOIN</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1800px] mx-auto mt-32 pt-10 border-t border-deep-black/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex flex-col space-y-2">
          <p className="text-[10px] tracking-[0.3em] text-deep-black/40 uppercase font-light">© 2026 AVIRAH. ALL RIGHTS RESERVED.</p>
          <p className="text-[9px] tracking-[0.4em] text-deep-black/30 uppercase font-light">MADE BY BRIGGS DAVIS</p>
        </div>
        <div className="flex space-x-10 text-[10px] tracking-[0.3em] text-deep-black/40 uppercase font-light">
          <button className="hover:text-deep-black transition-colors cursor-pointer">PRIVACY POLICY</button>
          <button className="hover:text-deep-black transition-colors cursor-pointer">TERMS OF SERVICE</button>
        </div>
      </div>
    </footer>
  );
};
