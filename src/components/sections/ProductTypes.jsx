import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gem } from 'lucide-react';

const productTypes = [
  {
    id: 1,
    name: 'Gold Bars',
    description: 'An ideal choice for protecting your wealth and attaining exclusive gold investment objectives.',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Gold Coins',
    description: 'A perfect option for precious metal collectors and smaller budgeted investment opportunities.',
    image: 'https://images.unsplash.com/photo-1624365169106-1f1f4cd65c91?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Silver Bars',
    description: 'Silver Bars are another investment and gifting option for beginners in precious metal ownership.',
    image: 'https://images.unsplash.com/photo-1707783764111-502472d31ace?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Silver Coins',
    description: 'As buying and selling silver coins is comparatively easy, it is a versatile choice for collectors.',
    image: 'https://images.unsplash.com/photo-1623743558917-37d9ab9e3b34?w=400&h=300&fit=crop',
  },
];

const ProductTypes = () => {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-yellow-900/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Gem className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm">Our Collection</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">For All Your Gold & Silver Investment</span>
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto leading-relaxed">
            We will transform the dynamics of gold and silver bullion investment experience in Dubai. With Tora, you will receive a transparent and straightforward way to buy, sell, and invest in these precious metals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productTypes.map((product) => (
            <div
              key={product.id}
              className="premium-card rounded-2xl overflow-hidden gold-glow-hover transition-all duration-500 group"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-xl font-semibold text-white font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">
                    {product.name}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-gray-500 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products">
            <button className="gold-button px-8 py-4 rounded-full inline-flex items-center gap-2 group">
              Explore All Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductTypes;
