import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { fetchMetalPrices } from '../services/priceService';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [prices, setPrices] = useState({ gold: null, silver: null });

  const loadPrices = useCallback(async () => {
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    }
  }, []);

  useEffect(() => {
    loadPrices();
    const savedCart = localStorage.getItem('toraCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, [loadPrices]);

  useEffect(() => {
    localStorage.setItem('toraCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const updateQuantity = (id, delta) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.priceBHD * item.quantity, 0);
  const subtotalUSD = cartItems.reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);

  return (
    <div className="min-h-screen bg-black">
      <Header cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
      
      <section className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold font-['Playfair_Display'] gold-text">Shopping Cart</h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 premium-card rounded-3xl gold-glow">
              <ShoppingBag className="w-20 h-20 text-yellow-500/30 mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-white mb-4 font-['Playfair_Display']">Your cart is empty</h2>
              <p className="text-gray-500 mb-8">Browse our products and add items to your cart.</p>
              <Link to="/products">
                <Button className="gold-button px-8 py-6 rounded-full">
                  <ArrowLeft className="mr-2 w-5 h-5" />
                  Continue Shopping
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="premium-card rounded-2xl p-6 flex gap-6 gold-glow-hover transition-all">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm text-yellow-500/60">{item.weight}</p>
                          <h3 className="font-semibold text-white font-['Playfair_Display']">{item.name}</h3>
                          <p className="text-xs text-gray-500">Purity: {item.purity}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-500 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-3 bg-black rounded-full px-2 py-1 border border-yellow-500/20">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-yellow-500/10 text-yellow-500 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-semibold min-w-[24px] text-center text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-yellow-500/10 text-yellow-500 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-bold gold-text">B {formatPrice(item.priceBHD * item.quantity)}</p>
                          <p className="text-sm text-gray-500">$ {formatPrice(item.priceUSD * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <Link to="/products" className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors mt-4">
                  <ArrowLeft className="w-4 h-4" />
                  Continue Shopping
                </Link>
              </div>

              <div>
                <div className="premium-card rounded-2xl p-8 gold-glow sticky top-32">
                  <h2 className="text-xl font-semibold text-white mb-6 font-['Playfair_Display']">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-400">
                      <span>Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
                      <span className="text-white">B {formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Shipping</span>
                      <span className="text-green-500">Free</span>
                    </div>
                  </div>

                  <div className="border-t border-yellow-500/20 pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-white">Total</span>
                      <div className="text-right">
                        <p className="text-2xl font-bold gold-text">B {formatPrice(subtotal)}</p>
                        <p className="text-sm text-gray-500">$ {formatPrice(subtotalUSD)}</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full gold-button py-6 rounded-full text-lg">
                    Proceed to Checkout
                  </Button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    By proceeding, you agree to our Terms & Conditions
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default CartPage;
