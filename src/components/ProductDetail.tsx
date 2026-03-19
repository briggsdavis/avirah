import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, ShoppingBag, Share2 } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (product.colors && !selectedColor) {
      alert('Please select a color');
      return;
    }
    addToCart(product, selectedSize || undefined, selectedColor || undefined);
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1800px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        {/* Images Section */}
        <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="aspect-[3/4] overflow-hidden bg-stone-100"
          >
            <img 
              src={product.mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="aspect-[3/4] overflow-hidden bg-stone-100"
          >
            <img 
              src={product.textureImage} 
              alt={`${product.name} texture`} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-2 aspect-video overflow-hidden bg-stone-100"
          >
            <img 
              src={product.mainImage} 
              alt={`${product.name} lifestyle`} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Info Section */}
        <div className="lg:col-span-6 lg:sticky lg:top-32 h-fit space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] tracking-[0.4em] text-taupe uppercase mb-4">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-serif italic lowercase mb-6">{product.name}</h1>
            <p className="text-2xl font-light tracking-widest text-deep-black/80">${product.price.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <p className="text-sm font-light leading-relaxed text-deep-black/60 max-w-md">
              {product.description}
            </p>

            {/* Color Selection */}
            {product.colors && (
              <div className="space-y-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-deep-black/40">COLOR: {selectedColor || 'SELECT'}</p>
                <div className="flex gap-4">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border transition-all duration-300 cursor-pointer ${
                        selectedColor === color ? 'border-deep-black scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color.toLowerCase() === 'ivory' ? '#F5F5F0' : color.toLowerCase() === 'sand' ? '#C2B280' : color.toLowerCase() === 'black' ? '#000' : '#888' }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && (
              <div className="space-y-4">
                <div className="flex justify-between items-center max-w-md">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-deep-black/40">SIZE: {selectedSize || 'SELECT'}</p>
                  <button className="text-[8px] tracking-[0.2em] uppercase border-b border-deep-black/20 pb-1 hover:border-deep-black transition-colors cursor-pointer">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border text-[10px] tracking-widest transition-all duration-300 cursor-pointer ${
                        selectedSize === size ? 'bg-deep-black text-white border-deep-black' : 'border-deep-black/10 hover:border-deep-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4 pt-8">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-deep-black text-white py-5 text-[10px] tracking-[0.4em] uppercase hover:bg-taupe transition-colors duration-500 flex items-center justify-center space-x-4 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
            </div>
          </motion.div>

          {/* Details Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-12 border-t border-deep-black/5"
          >
            <div className="flex space-x-12 mb-8">
              <button 
                onClick={() => setActiveTab('details')}
                className={`text-[10px] tracking-[0.3em] uppercase pb-2 transition-all cursor-pointer ${activeTab === 'details' ? 'border-b border-deep-black text-deep-black' : 'text-deep-black/40'}`}
              >
                Details
              </button>
              <button 
                onClick={() => setActiveTab('shipping')}
                className={`text-[10px] tracking-[0.3em] uppercase pb-2 transition-all cursor-pointer ${activeTab === 'shipping' ? 'border-b border-deep-black text-deep-black' : 'text-deep-black/40'}`}
              >
                Shipping & Returns
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-light text-deep-black/60 leading-relaxed"
              >
                {activeTab === 'details' ? (
                  <ul className="space-y-4">
                    <li><span className="font-medium text-deep-black/80 uppercase tracking-widest text-[10px] mr-4">Material:</span> {product.material}</li>
                    {product.details?.map((detail, i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-taupe/40 mt-1.5 mr-4 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Complimentary standard shipping on all orders. Returns accepted within 14 days of delivery. All items must be in original condition with tags attached.</p>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Share */}
          <div className="flex items-center space-x-6 pt-12">
            <p className="text-[9px] tracking-[0.2em] uppercase text-deep-black/40">Share this piece</p>
            <div className="flex space-x-4">
              <Share2 className="w-4 h-4 text-deep-black/40 hover:text-deep-black transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
