import React, { useState } from 'react';
import { Plus, Minus, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAdd = () => {
    setQuantity(prev => prev + 1);
    if (onAddToCart) {
      onAddToCart(product, 1);
    }
  };

  const handleRemove = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1);
    }
  };

  const formatPrice = (price) => {
    return price?.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) || '0.00';
  };

  return (
    <>
      <div
        className="premium-card rounded-2xl overflow-hidden gold-glow-hover transition-all duration-500 group animate-fade-in-scale"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-square bg-gradient-to-br from-gray-900 to-black overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100'}`}
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Purity Badge */}
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full gold-shimmer shadow-lg">
            <span className="text-black text-xs font-bold tracking-wider">{product.purity}</span>
          </div>

          {/* Quick View Button */}
          <button
            onClick={() => setShowQuickView(true)}
            className={`absolute top-3 left-3 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-yellow-500 hover:text-black transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
          >
            <Eye className="w-5 h-5" />
          </button>

          {/* Hover overlay glow */}
          <div className={`absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Weight */}
          <p className="text-yellow-500/60 text-sm tracking-wide">{product.weight}</p>
          
          {/* Name */}
          <h3 className="font-semibold text-white mt-1 line-clamp-2 font-['Playfair_Display'] text-lg group-hover:text-yellow-500 transition-colors">
            {product.name}
          </h3>
          
          {/* Prices */}
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold gold-text flex items-center gap-1 font-['Playfair_Display']">
                ${formatPrice(product.priceUSD)}
              </p>
              <p className="text-sm text-gray-500">B {formatPrice(product.priceBHD)}</p>
            </div>
            
            {/* Add to Cart Button */}
            {quantity === 0 ? (
              <Button
                onClick={handleAdd}
                className="w-12 h-12 rounded-full gold-button p-0 flex items-center justify-center group/btn"
              >
                <Plus className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
              </Button>
            ) : (
              <div className="flex items-center gap-2 gold-shimmer rounded-full px-2 py-1 shadow-lg">
                <Button
                  onClick={handleRemove}
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 rounded-full text-black hover:bg-black/20"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-black font-bold min-w-[24px] text-center">{quantity}</span>
                <Button
                  onClick={handleAdd}
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 rounded-full text-black hover:bg-black/20"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <Dialog open={showQuickView} onOpenChange={setShowQuickView}>
        <DialogContent className="bg-[#030303] border-yellow-500/20 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="gold-text text-2xl font-['Playfair_Display']">{product.name}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div className="aspect-square rounded-2xl overflow-hidden gold-glow">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full gold-shimmer text-black text-sm font-bold">{product.purity}</span>
                <span className="text-gray-400">{product.weight}</span>
              </div>
              <div>
                <p className="text-4xl font-bold gold-text font-['Playfair_Display']">${formatPrice(product.priceUSD)}</p>
                <p className="text-gray-500">B {formatPrice(product.priceBHD)}</p>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Premium quality {product.name.toLowerCase()} with {product.purity} purity certification. 
                Sourced from trusted international refineries and verified for authenticity.
              </p>
              <Button onClick={() => { handleAdd(); setShowQuickView(false); }} className="gold-button w-full py-6 rounded-full">
                Add to Cart
                <Plus className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProductCard;
