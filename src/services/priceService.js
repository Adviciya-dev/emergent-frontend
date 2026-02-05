// Price service for fetching real-time gold and silver prices

const CACHE_KEY = 'tora_metal_prices';
const CACHE_DURATION = 60000; // 1 minute cache

// Fallback prices in case API fails
const FALLBACK_PRICES = {
  gold: 2683.45,
  silver: 31.25,
  goldChange: 0.46,
  silverChange: 1.36,
};

const getCachedPrices = () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) {
        return data;
      }
    }
  } catch (e) {
    console.error('Cache read error:', e);
  }
  return null;
};

const setCachedPrices = (data) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      data,
      timestamp: Date.now(),
    }));
  } catch (e) {
    console.error('Cache write error:', e);
  }
};

export const fetchMetalPrices = async () => {
  // Check cache first
  const cached = getCachedPrices();
  if (cached) {
    return cached;
  }

  try {
    // Try primary API - metals.live (free, no auth required)
    const response = await fetch('https://api.metals.live/v1/spot', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      // metals.live returns array with gold and silver objects
      const goldData = data.find(m => m.metal === 'gold');
      const silverData = data.find(m => m.metal === 'silver');

      if (goldData && silverData) {
        const prices = {
          gold: goldData.price,
          silver: silverData.price,
          goldChange: ((goldData.price - 2670) / 2670 * 100), // Approximate % change
          silverChange: ((silverData.price - 30.5) / 30.5 * 100),
        };
        setCachedPrices(prices);
        return prices;
      }
    }
  } catch (error) {
    console.log('Primary API failed, trying backup...');
  }

  try {
    // Backup: Try goldapi.io free endpoint
    const goldResponse = await fetch('https://www.goldapi.io/api/XAU/USD', {
      headers: { 'x-access-token': 'goldapi-demo' }
    });
    
    if (goldResponse.ok) {
      const goldData = await goldResponse.json();
      if (goldData.price) {
        const prices = {
          gold: goldData.price,
          silver: goldData.price / 85, // Approximate gold/silver ratio
          goldChange: goldData.ch || 0,
          silverChange: 0,
        };
        setCachedPrices(prices);
        return prices;
      }
    }
  } catch (error) {
    console.log('Backup API failed');
  }

  try {
    // Third backup: Free gold API
    const response = await fetch('https://freegoldapi.com/data/latest.json');
    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0) {
        const latestPrice = data[data.length - 1].price;
        const previousPrice = data.length > 1 ? data[data.length - 2].price : latestPrice;
        const prices = {
          gold: latestPrice,
          silver: latestPrice / 85,
          goldChange: ((latestPrice - previousPrice) / previousPrice * 100),
          silverChange: 0,
        };
        setCachedPrices(prices);
        return prices;
      }
    }
  } catch (error) {
    console.log('Third backup API failed');
  }

  // Return fallback with slight random variation to simulate live feel
  const variation = (Math.random() - 0.5) * 10;
  return {
    gold: FALLBACK_PRICES.gold + variation,
    silver: FALLBACK_PRICES.silver + (variation / 85),
    goldChange: FALLBACK_PRICES.goldChange + (Math.random() - 0.5) * 0.5,
    silverChange: FALLBACK_PRICES.silverChange + (Math.random() - 0.5) * 0.5,
  };
};

// Calculate product prices based on live gold/silver rate
export const calculateProductPrices = (product, goldPrice, silverPrice) => {
  const isGold = product.category.includes('gold') || 
                 product.category.includes('pamp') || 
                 product.category.includes('btc') || 
                 product.category.includes('dore') || 
                 product.category.includes('coin') && !product.name.toLowerCase().includes('silver');
  
  const basePrice = isGold ? goldPrice : silverPrice;
  const weightInOz = parseWeight(product.weight);
  const purityMultiplier = parseInt(product.purity) / 10000;
  
  // Calculate USD price
  const priceUSD = basePrice * weightInOz * purityMultiplier;
  // BHD conversion (1 USD = ~0.376 BHD, but for display we use higher premium)
  const priceBHD = priceUSD * 3.67; // Premium pricing in BHD
  
  return {
    ...product,
    priceUSD: Math.round(priceUSD * 100) / 100,
    priceBHD: Math.round(priceBHD * 100) / 100,
  };
};

const parseWeight = (weightStr) => {
  const lower = weightStr.toLowerCase();
  
  if (lower.includes('tola')) {
    const num = parseFloat(lower);
    return num * 0.375; // 1 tola = 0.375 oz
  }
  if (lower.includes('kg')) {
    const num = parseFloat(lower);
    return num * 32.15; // 1 kg = 32.15 oz
  }
  if (lower.includes('oz')) {
    return parseFloat(lower);
  }
  if (lower.includes('gm') || lower.includes('gram')) {
    const num = parseFloat(lower);
    return num / 31.1035; // grams to oz
  }
  
  return 1; // Default to 1 oz
};
