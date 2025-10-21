import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Beauty Products', 'Hair Care', 'Skin Care', 'Home Appliances'];
  const priceRanges = ['All', 'Under KSh 2,000', 'KSh 2,000 - 5,000', 'Above KSh 5,000'];

  const products = [
    {
      id: 1,
      name: 'Luxury Face Cream Set',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1615165558255-519ba3990ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Skin Care',
      rating: 5,
      inStock: true,
    },
    {
      id: 2,
      name: 'Professional Hair Dryer',
      price: 4200,
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Home Appliances',
      rating: 4,
      inStock: true,
    },
    {
      id: 3,
      name: 'Premium Makeup Kit',
      price: 5800,
      image: 'https://images.unsplash.com/photo-1654973433534-1238e06f6b38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Beauty Products',
      rating: 5,
      inStock: true,
    },
    {
      id: 4,
      name: 'Organic Hair Treatment',
      price: 2900,
      image: 'https://images.unsplash.com/photo-1717160675489-7779f2c91999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Hair Care',
      rating: 4,
      inStock: true,
    },
    {
      id: 5,
      name: 'Anti-Aging Serum',
      price: 4500,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Skin Care',
      rating: 5,
      inStock: true,
    },
    {
      id: 6,
      name: 'Hair Straightener Pro',
      price: 3800,
      image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Home Appliances',
      rating: 4,
      inStock: true,
    },
    {
      id: 7,
      name: 'Natural Lipstick Collection',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Beauty Products',
      rating: 5,
      inStock: true,
    },
    {
      id: 8,
      name: 'Deep Conditioning Mask',
      price: 2200,
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Hair Care',
      rating: 4,
      inStock: true,
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesPrice = true;
    if (priceRange === 'Under KSh 2,000') {
      matchesPrice = product.price < 2000;
    } else if (priceRange === 'KSh 2,000 - 5,000') {
      matchesPrice = product.price >= 2000 && product.price <= 5000;
    } else if (priceRange === 'Above KSh 5,000') {
      matchesPrice = product.price > 5000;
    }

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#800020] to-[#600018] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Our Shop</h1>
          <p className="text-xl text-white/90">
            Discover our complete collection of beauty and home products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-6 border border-[#800020]/10 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="w-5 h-5 text-[#800020]" />
                <h2 className="text-xl text-gray-900">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020]"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm text-gray-700 mb-3">Category</label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === category
                          ? 'bg-[#800020] text-white'
                          : 'bg-white/50 text-gray-700 hover:bg-white'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm text-gray-700 mb-3">Price Range</label>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setPriceRange(range)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        priceRange === range
                          ? 'bg-[#800020] text-white'
                          : 'bg-white/50 text-gray-700 hover:bg-white'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Filter className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
