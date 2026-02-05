import React from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

const LivePrices = ({ goldPrice, silverPrice, priceChange, isLoading, onRefresh }) => {
  const formatPrice = (price) => price?.toFixed(2) || '---';

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">LIVE PRICES</span>
          </h2>
          <div className="flex items-center justify-center gap-3 text-gray-500 text-sm">
            <span>Real-time market rates</span>
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className={`p-2 rounded-full hover:bg-yellow-500/10 transition-colors ${isLoading ? 'animate-spin' : ''}`}
            >
              <RefreshCw className="w-4 h-4 text-yellow-500" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Gold Price Card */}
          <div className="premium-card rounded-3xl p-8 gold-glow-hover transition-all duration-500 group">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <span className="text-black font-bold text-xl">Au</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-2xl font-['Playfair_Display']">Gold</h3>
                  <p className="text-gray-500 text-sm">XAU/USD</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 ${(priceChange?.gold || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {(priceChange?.gold || 0) >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                <span className="font-semibold">{(priceChange?.gold || 0) >= 0 ? '+' : ''}{priceChange?.gold?.toFixed(2) || '0.00'}%</span>
              </div>
            </div>
            
            <div className="text-center py-6">
              <p className="text-5xl md:text-6xl font-bold gold-text font-['Playfair_Display'] tracking-tight">
                ${formatPrice(goldPrice)}
              </p>
              <p className="text-gray-500 mt-2">per troy ounce</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-black/50 rounded-xl p-4 border border-yellow-500/10">
                <p className="text-gray-500 text-xs mb-1">24K / gram</p>
                <p className="text-yellow-500 font-semibold">${goldPrice ? (goldPrice / 31.1035).toFixed(2) : '---'}</p>
              </div>
              <div className="bg-black/50 rounded-xl p-4 border border-yellow-500/10">
                <p className="text-gray-500 text-xs mb-1">22K / gram</p>
                <p className="text-yellow-500 font-semibold">${goldPrice ? ((goldPrice / 31.1035) * 0.916).toFixed(2) : '---'}</p>
              </div>
            </div>
          </div>

          {/* Silver Price Card */}
          <div className="premium-card rounded-3xl p-8 hover:border-gray-500/50 transition-all duration-500 group" style={{ borderColor: 'rgba(192, 192, 192, 0.2)' }}>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-200 via-gray-400 to-gray-300 flex items-center justify-center shadow-lg">
                  <span className="text-black font-bold text-xl">Ag</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-2xl font-['Playfair_Display']">Silver</h3>
                  <p className="text-gray-500 text-sm">XAG/USD</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 ${(priceChange?.silver || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {(priceChange?.silver || 0) >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                <span className="font-semibold">{(priceChange?.silver || 0) >= 0 ? '+' : ''}{priceChange?.silver?.toFixed(2) || '0.00'}%</span>
              </div>
            </div>
            
            <div className="text-center py-6">
              <p className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-300 font-['Playfair_Display'] tracking-tight">
                ${formatPrice(silverPrice)}
              </p>
              <p className="text-gray-500 mt-2">per troy ounce</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-black/50 rounded-xl p-4 border border-gray-500/10">
                <p className="text-gray-500 text-xs mb-1">999 / gram</p>
                <p className="text-gray-300 font-semibold">${silverPrice ? (silverPrice / 31.1035).toFixed(2) : '---'}</p>
              </div>
              <div className="bg-black/50 rounded-xl p-4 border border-gray-500/10">
                <p className="text-gray-500 text-xs mb-1">Gold/Silver Ratio</p>
                <p className="text-gray-300 font-semibold">{goldPrice && silverPrice ? (goldPrice / silverPrice).toFixed(1) : '---'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivePrices;
