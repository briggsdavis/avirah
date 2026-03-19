import React from 'react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1000" 
              alt="Mediterranean Architecture 1"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="aspect-[4/5] overflow-hidden mt-12 md:mt-24"
          >
            <img 
              src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1000" 
              alt="Mediterranean Architecture 2"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="aspect-[4/5] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000" 
              alt="Mediterranean Architecture 3"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-8xl font-serif mb-12 leading-tight">The Tactile Heritage of Linen</h1>
          <p className="text-[13px] tracking-[0.5em] uppercase text-taupe mb-24">A Dialogue Between Earth and Skin</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="md:col-span-5"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1590736962004-98925f690855?q=80&w=1000" 
                alt="Linen Texture"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="md:col-span-7 md:pt-32"
          >
            <h2 className="text-[11px] tracking-[0.5em] mb-12 uppercase text-deep-black/40">The Philosophy</h2>
            <p className="text-2xl md:text-4xl font-serif leading-relaxed text-deep-black mb-12">
              Linen is more than a fabric; it is a sensory experience. It carries the coolness of the morning breeze and the warmth of the afternoon sun.
            </p>
            <p className="text-[14px] text-deep-black/60 leading-relaxed max-w-md">
              At Avirah, we celebrate the raw, sun-drenched fibers that define the Mediterranean soul. Our linen is harvested with respect for the earth and woven to breathe with the rhythm of your life, offering a serenity that only natural fibers can provide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline / Values Section */}
      <section className="py-40 bg-aman-bg">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="space-y-64">
            {[
              {
                year: 'Quality',
                title: 'Sun-Drenched Fibers',
                desc: 'We source only the finest Mediterranean linen, known for its exceptional strength and breathability. Each thread is a testament to the tactile heritage of the region.',
                img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000',
                align: 'left'
              },
              {
                year: 'Feeling',
                title: 'A Philosophy of Presence',
                desc: 'The feeling of linen against the skin is a reminder to slow down. It is a fabric that invites you to inhabit the moment, connecting you to the serenity of coastal living.',
                img: 'https://images.unsplash.com/photo-1520116468816-95b69f847357?q=80&w=1000',
                align: 'right'
              },
              {
                year: 'Serenity',
                title: 'Mediterranean Soul',
                desc: 'Our designs are rooted in the effortless elegance of the Mediterranean. Every piece is a dialogue between heritage and modernity, crafted for those who seek beauty in simplicity.',
                img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000',
                align: 'left'
              }
            ].map((item, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-center gap-24 ${item.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2 }}
                  viewport={{ once: true }}
                  className="flex-1 aspect-square overflow-hidden"
                >
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex-1 max-w-md"
                >
                  <span className="text-[10px] tracking-[0.5em] text-taupe mb-8 block">{item.year}</span>
                  <h3 className="text-3xl md:text-5xl font-serif mb-8">{item.title}</h3>
                  <p className="text-[15px] text-deep-black/60 leading-relaxed">{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Quote */}
      <section className="py-64 text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-px h-32 bg-deep-black/10 mx-auto mb-16" />
          <h3 className="text-3xl md:text-5xl font-serif italic mb-12">"Linen is a dialogue between the earth and the skin."</h3>
          <p className="text-[11px] tracking-[0.4em] uppercase text-taupe">The Philosophy of Presence</p>
        </motion.div>
      </section>
    </div>
  );
};
