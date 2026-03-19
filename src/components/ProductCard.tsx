import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="aspect-[3/4] overflow-hidden bg-muted-gray/20 relative">
        {/* Main Image */}
        <motion.img
          src={product.mainImage}
          alt={product.name}
          animate={{ 
            scale: isHovered ? 1.05 : 1,
            opacity: isHovered ? 0 : 1 
          }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Texture Image (Swap) */}
        <motion.img
          src={product.textureImage}
          alt={`${product.name} texture`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 1.1
          }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />

        {/* Hover Info Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-deep-black/5 flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="bg-ivory/90 backdrop-blur-md p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <button className="text-[9px] tracking-[0.3em] uppercase border border-deep-black px-4 py-2 hover:bg-deep-black hover:text-ivory transition-colors cursor-pointer">
              VIEW DETAILS
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Static Info */}
      <div className="mt-4 space-y-2">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-[11px] tracking-[0.1em] uppercase font-medium truncate flex-1">{product.name}</h3>
          <p className="text-[11px] font-serif italic text-taupe">${product.price}</p>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-deep-black/5">
          <p className="text-[9px] tracking-widest text-deep-black/40 uppercase">{product.category}</p>
          <p className="text-[9px] tracking-widest text-deep-black/40 uppercase">{product.material}</p>
        </div>
      </div>
    </div>
  );
};
