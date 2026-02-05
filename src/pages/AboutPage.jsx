import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Shield, Award, Users, Globe, CheckCircle, Sparkles } from 'lucide-react';
import { fetchMetalPrices } from '../services/priceService';

const AboutPage = () => {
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

  const values = [
    { icon: Shield, title: 'Trust & Security', description: 'As certified and licensed gold bullion dealers in the UAE, we ensure secured transactions and authentic sourcing.' },
    { icon: Award, title: 'Quality Assurance', description: 'All our products meet international purity standards with proper certification and documentation.' },
    { icon: Users, title: 'Customer First', description: 'We prioritize customer satisfaction with personalized service and transparent procedures.' },
    { icon: Globe, title: 'Global Standards', description: 'Our products meet global refinery standards, ensuring international recognition and value.' },
  ];

  const milestones = [
    { year: '2008', title: 'Founded', description: 'Established in Dubai Gold Souk' },
    { year: '2012', title: 'Expansion', description: 'Extended product range to silver' },
    { year: '2018', title: '10 Years', description: 'Celebrated a decade of excellence' },
    { year: '2023', title: 'Digital', description: 'Launched online platform' },
  ];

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
            <span className="text-yellow-500 text-sm">Our Story</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">About Tora Bullion</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Redefining Precious Metal Investment in the UAE
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-['Playfair_Display']">
                <span className="gold-text">Dubai's Trusted Gold & Silver Bullion Dealer</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Tora Bullion is one of Dubai's most trusted gold and silver bullion dealers, providing high-quality products that meet global refinery standards to investors and jewelleries.
                </p>
                <p>
                  With real-time rating and transparent procedures, we are trying to bridge modern online investment with the traditional legacy of gold trading in Dubai's famous Gold Souk.
                </p>
              </div>
              
              <div className="mt-8 space-y-3">
                {['Licensed UAE bullion dealer', 'International purity standards', 'Transparent pricing', 'Expert guidance'].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-yellow-500" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="relative gold-glow rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&h=700&fit=crop"
                  alt="Gold Bullion"
                  className="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-8 -left-8 premium-card rounded-2xl p-6 gold-glow">
                <p className="text-4xl font-bold gold-text font-['Playfair_Display']">15+</p>
                <p className="text-gray-500">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Playfair_Display'] gold-text">What Makes Us Stand Out</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="premium-card rounded-2xl p-6 gold-glow-hover transition-all duration-300 text-center">
                <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 font-['Playfair_Display']">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Playfair_Display'] gold-text">Our Journey</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="premium-card rounded-2xl p-8 gold-glow-hover text-center w-64">
                <p className="text-4xl font-bold gold-text font-['Playfair_Display'] mb-2">{milestone.year}</p>
                <h3 className="text-xl font-semibold text-white mb-2">{milestone.title}</h3>
                <p className="text-gray-500 text-sm">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default AboutPage;
