import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown, Scale, Coins, BarChart3, RefreshCcw, Sparkles } from 'lucide-react';
import { fetchMetalPrices } from '../services/priceService';

const ServicesPage = () => {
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
  }, [loadPrices]);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-900/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm">What We Offer</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">Our Services</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive gold and silver bullion services for investors, collectors, and businesses.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Buy Gold & Silver */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <TrendingUp className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Buy Gold & Silver</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Purchase premium quality gold and silver bullion, bars, and coins from our certified collection.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Gold bars (1gm - 1kg)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Gold coins (various weights)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Silver bars and coins</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />PAMP certified products</li>
              </ul>
            </div>

            {/* Sell Your Bullion */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <TrendingDown className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Sell Your Bullion</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Get the best market price for your physical gold and silver bullion with transparent pricing.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Competitive market rates</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Instant valuation</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Same-day payment</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />All purities accepted</li>
              </ul>
            </div>

            {/* Gold Testing */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <Scale className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Gold Testing</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Professional gold purity testing services using advanced equipment for accurate assessments.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Advanced testing equipment</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Accurate purity reports</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Quick turnaround</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Certified results</li>
              </ul>
            </div>

            {/* Gold Exchange */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <RefreshCcw className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Gold Exchange</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Exchange your old gold for new products or cash with fair exchange rates.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Fair exchange rates</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Old gold accepted</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Instant conversion</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />No hidden charges</li>
              </ul>
            </div>

            {/* Investment Advisory */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <BarChart3 className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Investment Advisory</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Get expert guidance on gold and silver investment strategies tailored to your goals.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Portfolio diversification</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Market insights</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Investment planning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Risk assessment</li>
              </ul>
            </div>

            {/* Corporate Services */}
            <div className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                <Coins className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">Corporate Services</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">Specialized services for jewelleries and businesses requiring bulk gold and silver supplies.</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Bulk orders</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Custom requirements</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />Regular supply</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full gold-shimmer" />B2B pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-black to-black" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-['Playfair_Display'] gold-text">
            Ready to Start Your Gold Investment Journey?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Contact us today to learn more about our services and how we can help you achieve your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button className="gold-button px-8 py-6 text-lg rounded-full group">
                Browse Products
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 px-8 py-6 text-lg rounded-full">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default ServicesPage;
