import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import ProductTypes from '../components/sections/ProductTypes';
import LivePrices from '../components/sections/LivePrices';
import Testimonials from '../components/sections/Testimonials';
import WhyInvest from '../components/sections/WhyInvest';
import CTA from '../components/sections/CTA';
import Chatbot from '../components/chat/Chatbot';
import { fetchMetalPrices } from '../services/priceService';

const HomePage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [prices, setPrices] = useState({ gold: null, silver: null });
  const [priceChange, setPriceChange] = useState({ gold: 0, silver: 0 });
  const [isLoading, setIsLoading] = useState(true);

  const loadPrices = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
      setPriceChange({ gold: data.goldChange, silver: data.silverChange });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPrices();
    // Refresh prices every 60 seconds
    const interval = setInterval(loadPrices, 60000);
    return () => clearInterval(interval);
  }, [loadPrices]);

  return (
    <div className="min-h-screen bg-black">
      <Header cartCount={cartItems.length} />
      <main>
        <Hero goldPrice={prices.gold} silverPrice={prices.silver} />
        <ProductTypes />
        <LivePrices 
          goldPrice={prices.gold} 
          silverPrice={prices.silver}
          priceChange={priceChange}
          isLoading={isLoading}
          onRefresh={loadPrices}
        />
        <Testimonials />
        <WhyInvest />
        <CTA />
      </main>
      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default HomePage;
