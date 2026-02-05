import React from 'react';
import { Shield, Globe, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { whyInvest } from '../../data/mockData';

const icons = [Shield, Globe, TrendingUp, Clock];

const WhyInvest = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
        <div className="absolute top-40 right-40 w-3 h-3 bg-yellow-500/50 rounded-full animate-pulse delay-150" />
        <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-yellow-500/70 rounded-full animate-pulse delay-300" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm">Investment Benefits</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">Why Invest in Gold Bullion?</span>
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto">
            Are you looking for a solid and reliable investment opportunity in the UAE? Here is your sign to invest in gold and silver with Tora Bullion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyInvest.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={item.id}
                className="premium-card p-8 rounded-2xl gold-glow-hover transition-all duration-500 group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-yellow-500/20">
                  <Icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors duration-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyInvest;
