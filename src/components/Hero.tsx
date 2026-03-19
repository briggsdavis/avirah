import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Page } from '../types';

interface HeroProps {
  setPage: (page: Page) => void;
  onProductClick: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ setPage, onProductClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const { scrollXProgress } = useScroll({
    container: scrollRef,
  });

  // Parallax for hero image
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const featuredProducts = PRODUCTS.filter(p => p.category === 'Accessories').slice(0, 10);

  return (
    <div className="relative">
      {/* Full-screen Hero Banner */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1, opacity }}
          className="absolute inset-0 z-0"
        >
          <motion.img
            initial={{ filter: "blur(20px)", scale: 1.1, opacity: 0 }}
            animate={{ filter: "blur(0px)", scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
            alt="Hero Banner"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-[10px] tracking-[0.5em] text-white/80 uppercase mb-6"
          >
            Spring / Summer 2026
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.7 }}
            className="text-5xl md:text-8xl font-serif italic text-white mb-12 lowercase"
          >
            the architectural edit
          </motion.h2>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
            onClick={() => setPage('collection')}
            className="px-10 py-4 border border-white text-white text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-deep-black transition-all duration-500"
          >
            Explore Collection
          </motion.button>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4"
        >
          <p className="text-[8px] tracking-[0.3em] text-white/60 uppercase">Scroll to explore</p>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* The World of Avirah (Remade based on Screenshot) */}
      <section className="py-32 bg-aman-bg overflow-hidden">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-12 md:gap-32">
            
            {/* Left Side: Static Content */}
            <div className="md:w-[30%] flex-shrink-0 pt-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-7xl font-serif text-deep-black mb-12 leading-[1.1]">The World of Avirah</h2>
                <p className="text-[16px] text-deep-black/70 leading-[1.8] max-w-sm font-light">
                  Indulge in the tactile heritage of natural fibers. From the sun-drenched coasts of the Mediterranean to the serene landscapes of the Aegean, Avirah pieces inspire true calm and deep connection.
                </p>
              </motion.div>
            </div>

            {/* Right Side: Scrollable Content */}
            <div className="md:w-[70%] relative">
              <div 
                ref={scrollRef}
                className="flex gap-10 overflow-x-auto no-scrollbar pb-20 snap-x snap-mandatory"
              >
                {[
                  {
                    label: 'PHUKET, THAILAND',
                    title: 'The Riviera Shirt',
                    desc: 'Ranging from one-to-nine bedrooms, Amanpuri\'s ocean-front and garden Villas each feature expansive private swimming pools, with resident Thai chefs on hand to tend to every need.',
                    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000'
                  },
                  {
                    label: 'NINH THUAN, VIETNAM',
                    title: 'The Amalfi Trouser',
                    desc: 'From their curving roofs that peep above the treeline to their discreet natural materials, Amanoi\'s one-to-five-bedroom Villas and Residences are at one with their magnificent surroundings.',
                    img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000'
                  },
                  {
                    label: 'PALAWAN, THE PHILIPPINES',
                    title: 'The Linen Tote',
                    desc: 'Designed by the great Francisco Mañosa, Amanpulo\'s Villas offer frontage and private swimming pools, by one-to-four bedrooms.',
                    img: 'https://images.unsplash.com/photo-1520116468816-95b69f847357?q=80&w=1000'
                  },
                  {
                    label: 'MARRAKECH, MOROCCO',
                    title: 'The Coastal Blazer',
                    desc: 'Set within a landscape of olive groves and palms, the Villas at Amanjena offer a private retreat with traditional Moroccan architecture and modern luxury.',
                    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000'
                  },
                  {
                    label: 'PORTO HELI, GREECE',
                    title: 'The Sun-Drenched Scarf',
                    desc: 'Overlooking the turquoise waters of the Aegean, the Villas at Amanzoe are designed to blend seamlessly with the surrounding olive groves and vineyards.',
                    img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1000'
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="min-w-[320px] md:min-w-[500px] snap-start group cursor-pointer"
                    onClick={() => setPage('collection')}
                  >
                    <div className="aspect-[1.1/1] overflow-hidden mb-10">
                      <img 
                        src={item.img} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-[11px] tracking-[0.2em] text-deep-black/50 uppercase mb-6 font-medium">{item.label}</p>
                    <h3 className="text-3xl font-serif mb-6 text-deep-black">{item.title}</h3>
                    <p className="text-[15px] text-deep-black/60 leading-[1.7] max-w-sm font-light">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Scroll Indicator - Centered like in screenshot */}
              <div className="mt-8 flex justify-center">
                <div className="w-80 h-[1px] bg-deep-black/10 relative">
                  <motion.div 
                    className="absolute top-0 left-0 h-full bg-deep-black origin-left"
                    style={{ scaleX: scrollXProgress, width: '100%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mediterranean Beach Parallax Section */}
      <section className="h-[90vh] relative overflow-hidden">
        <motion.div 
          style={{ y: useTransform(scrollY, [1500, 3000], [-150, 150]) }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000" 
            alt="Mediterranean Beach"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center text-white"
          >
            <h3 className="text-5xl md:text-7xl font-serif italic mb-6">art of desire</h3>
            <p className="text-[11px] tracking-[0.4em] uppercase">The Mediterranean Soul</p>
          </motion.div>
        </div>
      </section>

      {/* Asymmetrical European Summer Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-[11px] tracking-[0.5em] text-taupe uppercase mb-8">European Summer Design</h2>
                <p className="text-3xl md:text-5xl font-serif leading-tight text-deep-black mb-12">
                  Rooted in the sun-drenched landscapes of the Mediterranean.
                </p>
                <p className="text-[14px] text-deep-black/60 leading-relaxed max-w-md mb-12">
                  Avirah is a testament to the art of slow living. Our designs are inspired by the effortless elegance of European summers, where every piece is a dialogue between heritage and modernity.
                </p>
                <button 
                  onClick={() => setPage('about')}
                  className="text-[12px] tracking-[0.3em] uppercase border-b border-deep-black pb-1 hover:text-taupe hover:border-taupe transition-all cursor-pointer"
                >
                  Discover the Origin
                </button>
              </motion.div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="aspect-[3/4] overflow-hidden mt-24"
              >
                <img 
                  src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000" 
                  alt="Summer Visual 1"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                viewport={{ once: true }}
                className="aspect-[3/4] overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000" 
                  alt="Summer Visual 2"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
