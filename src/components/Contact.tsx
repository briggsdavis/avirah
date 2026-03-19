import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-40 pb-24 px-6 md:px-12 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-serif italic lowercase mb-12">get in touch</h1>
          <p className="text-lg font-serif italic text-taupe leading-relaxed mb-16">
            For inquiries regarding private appointments, seasonal edits, or order assistance, our team is at your presence.
          </p>

          <div className="space-y-12">
            <div className="flex items-start space-x-6">
              <div className="p-3 bg-warm-beige/20 rounded-full">
                <Phone className="w-5 h-5 text-deep-black" />
              </div>
              <div>
                <h3 className="text-[10px] tracking-[0.3em] text-taupe mb-2 uppercase">PHONE</h3>
                <p className="text-sm tracking-widest">516.666.1419</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="p-3 bg-warm-beige/20 rounded-full">
                <Mail className="w-5 h-5 text-deep-black" />
              </div>
              <div>
                <h3 className="text-[10px] tracking-[0.3em] text-taupe mb-2 uppercase">EMAIL</h3>
                <p className="text-sm tracking-widest">HANNGATZ@GMAIL.COM</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="p-3 bg-warm-beige/20 rounded-full">
                <Instagram className="w-5 h-5 text-deep-black" />
              </div>
              <div>
                <h3 className="text-[10px] tracking-[0.3em] text-taupe mb-2 uppercase">SOCIAL</h3>
                <a href="https://instagram.com/Hanngatz_" target="_blank" rel="noreferrer" className="text-sm tracking-widest hover:text-taupe transition-colors">@HANNGATZ_</a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-warm-beige/10 p-12 md:p-16"
        >
          <h2 className="text-sm tracking-[0.4em] mb-12 uppercase">SEND A MESSAGE</h2>
          <form className="space-y-8">
            <div className="space-y-2">
              <label className="text-[9px] tracking-[0.3em] text-taupe uppercase">NAME</label>
              <input type="text" className="w-full bg-transparent border-b border-deep-black/20 py-2 focus:outline-none focus:border-deep-black transition-colors text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] tracking-[0.3em] text-taupe uppercase">EMAIL</label>
              <input type="email" className="w-full bg-transparent border-b border-deep-black/20 py-2 focus:outline-none focus:border-deep-black transition-colors text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] tracking-[0.3em] text-taupe uppercase">MESSAGE</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-deep-black/20 py-2 focus:outline-none focus:border-deep-black transition-colors text-sm resize-none" />
            </div>
            <button className="w-full bg-deep-black text-ivory py-4 text-[10px] tracking-[0.4em] uppercase hover:bg-taupe transition-colors mt-8">
              SEND INQUIRY
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
