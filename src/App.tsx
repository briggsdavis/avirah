/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Collection } from './components/Collection';
import { Hero } from './components/Hero';
import { ProductDetail } from './components/ProductDetail';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Page } from './types';
import { PRODUCTS } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedCategory, selectedProductId]);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-detail');
  };

  const renderPage = () => {
    if (searchQuery) {
      return (
        <motion.div
          key="search-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Collection category={null} searchQuery={searchQuery} onProductClick={handleProductClick} />
        </motion.div>
      );
    }

    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero setPage={setCurrentPage} onProductClick={handleProductClick} />
          </motion.div>
        );
      case 'collection':
        return (
          <motion.div
            key={`collection-${selectedCategory || 'all'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Collection category={selectedCategory} onProductClick={handleProductClick} />
          </motion.div>
        );
      case 'product-detail':
        const product = PRODUCTS.find(p => p.id === selectedProductId);
        return (
          <motion.div
            key={`product-${selectedProductId}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {product ? <ProductDetail product={product} /> : <Collection onProductClick={handleProductClick} />}
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <About />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Contact />
          </motion.div>
        );
      default:
        return <Hero setPage={setCurrentPage} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory selection:bg-warm-beige selection:text-deep-black overflow-x-hidden">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
              className="overflow-hidden"
            >
              <h1 className="text-4xl md:text-6xl font-serif tracking-[0.6em] text-deep-black whitespace-nowrap px-4">
                AVIRAH
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Header 
            setPage={setCurrentPage} 
            currentPage={currentPage} 
            setCategory={setSelectedCategory}
            setSearchQuery={setSearchQuery}
          />
          
          <main>
            <AnimatePresence mode="wait">
              {renderPage()}
            </AnimatePresence>
          </main>

          <Footer />
          <CartDrawer />
        </>
      )}
    </div>
  );
}

