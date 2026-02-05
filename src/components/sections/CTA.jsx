import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/30 via-black to-black" />
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
      </div>

      {/* Animated border */}
      <div className="absolute inset-4 border border-yellow-500/20 rounded-3xl" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-6">
          <Sparkles className="w-4 h-4 text-yellow-500" />
          <span className="text-yellow-500 text-sm">Start Your Investment Journey</span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight font-['Playfair_Display']">
          <span className="gold-text">Ready to Buy Quality Gold Bullion in Dubai?</span>
        </h2>
        
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          If you are thinking about making an investment in gold and silver bullion or coins in Dubai, join hands with Tora Bullion at Gold Souk, Deira, for the premium products and experience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button className="gold-button px-8 py-6 text-lg rounded-full group">
              View Products
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="border-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 px-8 py-6 text-lg rounded-full transition-all duration-300">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
