import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/products/ProductCard';
import CategoryTabs from '../components/products/CategoryTabs';
import Chatbot from '../components/chat/Chatbot';
import OrderDrawer from '../components/order/OrderDrawer';
import ToraLogo from '../components/brand/ToraLogo';
import { goldCategories, silverCategories, goldProducts, silverProducts } from '../data/mockData';
import { fetchMetalPrices, calculateProductPrices } from '../services/priceService';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Gem, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Toaster } from '../components/ui/toaster';

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState('gold');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [prices, setPrices] = useState({ gold: null, silver: null });
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const loadPrices = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPrices();
    const interval = setInterval(loadPrices, 60000);
    return () => clearInterval(interval);
  }, [loadPrices]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('toraCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('toraCart', JSON.stringify(cart));
  }, [cart]);

  const categories = activeTab === 'gold' ? goldCategories : silverCategories;
  const baseProducts = activeTab === 'gold' ? goldProducts : silverProducts;

  const products = useMemo(() => {
    if (!prices.gold || !prices.silver) return baseProducts;
    return baseProducts.map(product => 
      calculateProductPrices(product, prices.gold, prices.silver)
    );
  }, [baseProducts, prices]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(product => product.category === activeCategory);
  }, [activeCategory, products]);

  const handleAddToCart = (product, quantity) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          if (newQuantity <= 0) return null;
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean);
    });
  };

  const handleRemoveItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
    setActiveCategory('all');
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#030303]">
      <Header cartCount={totalCartItems} />
      <Toaster />
      
      {/* Hero Section with Tabs */}
      <section className="pt-32 pb-8 relative overflow-hidden noise-overlay">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-900/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <ToraLogo size="lg" showText={true} />
          </div>

          {/* Metal Tabs */}
          <div className="flex justify-center">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-auto">
              <TabsList className="bg-transparent border-b-2 border-yellow-500/20 rounded-none h-auto p-0 gap-8">
                <TabsTrigger
                  value="gold"
                  className="bg-transparent text-gray-500 data-[state=active]:text-yellow-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-yellow-500 rounded-none px-8 py-4 text-xl font-medium tracking-wider transition-all font-['Playfair_Display']"
                >
                  Gold
                </TabsTrigger>
                <TabsTrigger
                  value="silver"
                  className="bg-transparent text-gray-500 data-[state=active]:text-gray-300 data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-gray-400 rounded-none px-8 py-4 text-xl font-medium tracking-wider transition-all font-['Playfair_Display']"
                >
                  Silver
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Live price indicator */}
          {prices.gold && (
            <div className="flex justify-center mt-6">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-500/10 border border-yellow-500/30 animate-border-flow">
                <Gem className="w-4 h-4 text-yellow-500 animate-pulse" />
                <span className="gold-text text-sm font-medium">Live Gold: ${prices.gold?.toFixed(2)}/oz</span>
                <span className="text-gray-600">|</span>
                <span className="text-gray-400 text-sm">Silver: ${prices.silver?.toFixed(2)}/oz</span>
                <Sparkles className="w-4 h-4 text-yellow-400 animate-sparkle" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category Pills */}
      <section className="bg-[#030303] py-6">
        <div className="max-w-7xl mx-auto">
          <CategoryTabs
            categories={[{ id: 'all', name: 'ALL' }, ...categories]}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-[#030303] py-8 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="premium-card rounded-2xl p-4 animate-pulse">
                  <div className="aspect-square bg-gray-800/50 rounded-xl mb-4" />
                  <div className="h-4 bg-gray-800/50 rounded w-1/4 mb-2" />
                  <div className="h-6 bg-gray-800/50 rounded w-3/4 mb-4" />
                  <div className="h-8 bg-gray-800/50 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                </div>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Floating Cart Button */}
      {totalCartItems > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-slide-in">
          <Button
            onClick={() => setIsCartOpen(true)}
            className="gold-button px-8 py-6 rounded-full shadow-2xl shadow-yellow-500/30 flex items-center gap-3"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>View Cart ({totalCartItems})</span>
          </Button>
        </div>
      )}

      {/* Order Drawer */}
      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        goldPrice={prices.gold}
      />

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default ProductsPage;
