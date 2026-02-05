import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight, Shield, Award, Gem, Sparkles } from 'lucide-react';
import ToraLogo from '../brand/ToraLogo';

const ParticleField = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 10,
    size: 2 + Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: `radial-gradient(circle, rgba(255, 215, 0, ${0.3 + Math.random() * 0.4}), transparent)`,
            animation: `particle-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

const Hero = ({ goldPrice, silverPrice }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#030303] pt-24 md:pt-32 overflow-hidden noise-overlay">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Radial Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-yellow-900/10 via-transparent to-transparent rounded-full animate-rotate-glow" />
        
        {/* Particle Field */}
        <ParticleField />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">
          {/* Text Content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-yellow-500/10 to-yellow-600/5 border border-yellow-500/30 mb-8 animate-border-flow">
              <Gem className="w-4 h-4 text-yellow-500 animate-pulse" />
              <span className="text-yellow-500 text-sm font-medium tracking-wider">PREMIUM BULLION DEALER</span>
              <Sparkles className="w-4 h-4 text-yellow-400 animate-sparkle" />
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-8 font-['Playfair_Display']">
              <span className="text-white block animate-slide-in" style={{ animationDelay: '0.2s' }}>Trusted</span>
              <span className="gold-text-glow block animate-slide-in" style={{ animationDelay: '0.4s' }}>Gold & Silver</span>
              <span className="text-white block animate-slide-in" style={{ animationDelay: '0.6s' }}>Bullion in the <span className="gold-text">UAE</span></span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-slide-in" style={{ animationDelay: '0.8s' }}>
              Buy, sell, and invest in certified gold with confidence, transparency, and security at <span className="text-yellow-500">Tora Bullion</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-in" style={{ animationDelay: '1s' }}>
              <Link to="/products">
                <Button className="gold-button px-10 py-7 text-lg rounded-full group">
                  Explore Collection
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button className="gold-button-outline px-10 py-7 text-lg rounded-full">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 grid grid-cols-3 gap-8 animate-slide-in" style={{ animationDelay: '1.2s' }}>
              <div className="text-center lg:text-left group cursor-default">
                <p className="text-4xl md:text-5xl font-bold gold-text font-['Playfair_Display'] group-hover:scale-110 transition-transform">15+</p>
                <p className="text-gray-500 text-sm mt-2 tracking-wide">Years Excellence</p>
              </div>
              <div className="text-center lg:text-left group cursor-default">
                <p className="text-4xl md:text-5xl font-bold gold-text font-['Playfair_Display'] group-hover:scale-110 transition-transform">5000+</p>
                <p className="text-gray-500 text-sm mt-2 tracking-wide">Happy Clients</p>
              </div>
              <div className="text-center lg:text-left group cursor-default">
                <p className="text-4xl md:text-5xl font-bold gold-text font-['Playfair_Display'] group-hover:scale-110 transition-transform">100%</p>
                <p className="text-gray-500 text-sm mt-2 tracking-wide">Pure Gold</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className={`relative hidden lg:flex items-center justify-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Animated Rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[500px] h-[500px] rounded-full border border-yellow-500/20 animate-pulse-glow" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[420px] h-[420px] rounded-full border border-yellow-500/10 animate-rotate-glow" style={{ animationDuration: '30s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[340px] h-[340px] rounded-full border border-yellow-500/5" />
              </div>
              
              {/* Center Image */}
              <div className="relative w-[300px] h-[300px] rounded-3xl overflow-hidden gold-glow-intense animate-float">
                <img
                  src="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&h=600&fit=crop"
                  alt="Premium Gold Bullion"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              
              {/* Floating Price Cards */}
              <div className="absolute -bottom-8 -left-16 premium-card rounded-2xl p-5 gold-glow animate-float z-20" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl gold-shimmer flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold text-lg">Au</span>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">Live Gold</p>
                    <p className="font-bold text-yellow-500 text-2xl font-['Playfair_Display']">
                      ${goldPrice?.toFixed(2) || '---'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-8 -right-16 premium-card rounded-2xl p-5 gold-glow animate-float z-20" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-200 via-gray-400 to-gray-300 flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold text-lg">Ag</span>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">Live Silver</p>
                    <p className="font-bold text-gray-300 text-2xl font-['Playfair_Display']">
                      ${silverPrice?.toFixed(2) || '---'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <defs>
            <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#030303" />
              <stop offset="50%" stopColor="#0a0a0a" />
              <stop offset="100%" stopColor="#030303" />
            </linearGradient>
          </defs>
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="url(#waveGrad)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
