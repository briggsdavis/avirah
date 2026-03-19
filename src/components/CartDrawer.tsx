import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-stone-100 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="text-sm tracking-[0.4em] uppercase font-medium">Your Bag ({totalItems})</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-stone-50 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center space-y-6 text-center">
                  <p className="text-sm font-light text-stone-400 tracking-widest">Your bag is currently empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-[10px] tracking-[0.4em] uppercase border-b border-deep-black pb-1 hover:text-taupe hover:border-taupe transition-all cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div 
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex space-x-6"
                  >
                    <div className="w-24 aspect-[3/4] bg-stone-100 flex-shrink-0 overflow-hidden">
                      <img 
                        src={item.product.mainImage} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-[11px] tracking-widest uppercase font-medium">{item.product.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                            className="text-stone-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[10px] text-stone-400 tracking-widest mt-1">
                          {item.selectedSize && `Size: ${item.selectedSize}`}
                          {item.selectedSize && item.selectedColor && ' | '}
                          {item.selectedColor && `Color: ${item.selectedColor}`}
                        </p>
                        <p className="text-[11px] mt-2 font-light">${item.product.price.toLocaleString()}</p>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border border-stone-200">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                            className="p-2 hover:bg-stone-50 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[10px] w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                            className="p-2 hover:bg-stone-50 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 border-t border-stone-100 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400">Subtotal</span>
                  <span className="text-lg font-light tracking-widest">${totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-[9px] text-stone-400 tracking-widest leading-relaxed">
                  Shipping and taxes calculated at checkout. Complimentary standard shipping on all orders.
                </p>
                <button className="w-full bg-deep-black text-white py-5 text-[10px] tracking-[0.4em] uppercase hover:bg-taupe transition-colors duration-500 cursor-pointer">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
