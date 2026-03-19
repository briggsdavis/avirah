import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { ProductCard } from './ProductCard';

interface CollectionProps {
  category?: string | null;
  searchQuery?: string;
  onProductClick: (id: string) => void;
}

export const Collection: React.FC<CollectionProps> = ({ category, searchQuery, onProductClick }) => {
  const filterCategories = [
    { title: 'GENDER', options: ['MEN', 'WOMEN', 'UNISEX'] },
    { title: 'FABRIC', options: ['LINEN', 'SILK', 'CASHMERE', 'WOOL', 'COTTON'] },
    { title: 'SIZE', options: ['XS', 'S', 'M', 'L', 'XL'] },
    { title: 'COLOR', options: ['IVORY', 'BEIGE', 'TAUPE', 'GRAY', 'BLACK'] },
  ];

  let filteredProducts = category 
    ? PRODUCTS.filter(p => p.category === category)
    : PRODUCTS;

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.category.toLowerCase().includes(query) ||
      p.material.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1800px] mx-auto">
      <div className="mb-16">
        <p className="text-[10px] tracking-[0.4em] text-taupe mb-4 uppercase">
          {category ? `COLLECTION / ${category}` : 'SHOP ALL'}
        </p>
        <h1 className="text-4xl md:text-5xl font-serif italic lowercase mb-12">
          {category ? category.toLowerCase() : 'the digital flagship'}
        </h1>
        
        {/* Top Filters */}
        <div className="flex flex-wrap gap-8 border-y border-deep-black/5 py-6">
          {filterCategories.map((cat) => (
            <div key={cat.title} className="relative group">
              <button 
                className="flex items-center space-x-2 text-[10px] tracking-[0.3em] text-deep-black/60 hover:text-deep-black transition-colors cursor-pointer"
              >
                <span>{cat.title}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              
              <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                <div className="bg-ivory border border-deep-black/5 shadow-xl p-6 min-w-[200px]">
                  <ul className="space-y-3">
                    {cat.options.map((opt) => (
                      <li key={opt}>
                        <button className="text-[10px] tracking-widest text-deep-black/60 hover:text-deep-black transition-colors uppercase cursor-pointer">
                          {opt}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
          <div className="ml-auto">
            <p className="text-[10px] tracking-[0.2em] text-taupe uppercase">{filteredProducts.length} ITEMS</p>
          </div>
        </div>
      </div>

      {/* Standard Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
            viewport={{ once: true }}
          >
            <ProductCard product={product} onClick={() => onProductClick(product.id)} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
