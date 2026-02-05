import React, { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [categories]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="relative">
      {/* Left Arrow */}
      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black border border-yellow-500/30 rounded-full flex items-center justify-center hover:bg-yellow-500/10 hover:border-yellow-500 transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-yellow-500" />
        </button>
      )}

      {/* Categories */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-4 py-2 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
              activeCategory === category.id
                ? 'gold-shimmer text-black font-bold shadow-lg shadow-yellow-500/30'
                : 'bg-black text-gray-400 border border-yellow-500/20 hover:border-yellow-500 hover:text-yellow-500'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Right Arrow */}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black border border-yellow-500/30 rounded-full flex items-center justify-center hover:bg-yellow-500/10 hover:border-yellow-500 transition-all"
        >
          <ChevronRight className="w-5 h-5 text-yellow-500" />
        </button>
      )}
    </div>
  );
};

export default CategoryTabs;
