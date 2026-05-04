import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid3X3, List, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import useStore from '../store';

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
];

const filters = {
  category: ['Streetwear', 'Women', 'Intimates', 'Fragrance', 'Thrift', 'Official'],
  price: [
    { label: 'Under GH₵ 200', min: 0, max: 200 },
    { label: 'GH₵ 200 - GH₵ 500', min: 200, max: 500 },
    { label: 'GH₵ 500 - GH₵ 1000', min: 500, max: 1000 },
    { label: 'Over GH₵ 1000', min: 1000, max: Infinity },
  ],
  size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
};

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, searchQuery } = useStore();
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [activeFilters, setActiveFilters] = useState<{
    category: string[];
    price: { min: number; max: number } | null;
    size: string[];
  }>({
    category: [],
    price: null,
    size: [],
  });

  // Get category from URL
  const urlCategory = searchParams.get('category');
  // const urlSubcategory = searchParams.get('subcategory');
  const showLimited = searchParams.get('limited') === 'true';

  // Apply URL filters on mount
  useEffect(() => {
    if (urlCategory) {
      setActiveFilters(prev => ({
        ...prev,
        category: [urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1)],
      }));
    }
  }, [urlCategory]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (activeFilters.category.length > 0) {
      result = result.filter(p =>
        activeFilters.category.some(c =>
          p.category.toLowerCase() === c.toLowerCase() ||
          p.subcategory.toLowerCase() === c.toLowerCase()
        )
      );
    }

    // Price filter
    if (activeFilters.price) {
      result = result.filter(p =>
        p.price >= activeFilters.price!.min && p.price < activeFilters.price!.max
      );
    }

    // Size filter
    if (activeFilters.size.length > 0) {
      result = result.filter(p =>
        p.sizes.some(s => activeFilters.size.includes(s))
      );
    }

    // Limited edition filter
    if (showLimited) {
      result = result.filter(p => p.isLimited);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [products, searchQuery, activeFilters, sortBy, showLimited]);

  const toggleFilter = (type: 'category' | 'size', value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value],
    }));
  };

  const setPriceFilter = (range: { min: number; max: number } | null) => {
    setActiveFilters(prev => ({ ...prev, price: range }));
  };

  const clearFilters = () => {
    setActiveFilters({ category: [], price: null, size: [] });
    setSearchParams({});
  };

  const activeFilterCount = activeFilters.category.length + (activeFilters.price ? 1 : 0) + activeFilters.size.length;

  return (
    <div className="min-h-screen bg-lux-black pt-32 pb-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl text-lux-light">
                {showLimited ? 'Limited Edition' : urlCategory ? urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1) : 'All Products'}
              </h1>
              <p className="text-lux-silver/60 mt-2">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'} found
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* View Toggle */}
              <div className="hidden sm:flex bg-lux-charcoal border border-lux-gray">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-lux-gold text-lux-black' : 'text-lux-silver hover:text-lux-light'}`}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-lux-gold text-lux-black' : 'text-lux-silver hover:text-lux-light'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-lux-charcoal border border-lux-gray text-lux-light px-4 py-2 pr-10 focus:border-lux-gold outline-none cursor-pointer"
                >
                  {sortOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-lux-silver pointer-events-none" />
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-lux-charcoal border border-lux-gray text-lux-light"
              >
                <Filter className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 bg-lux-gold text-lux-black text-xs rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              {activeFilters.category.map(cat => (
                <span key={cat} className="inline-flex items-center gap-1 px-3 py-1 bg-lux-charcoal border border-lux-gray text-sm text-lux-light">
                  {cat}
                  <button onClick={() => toggleFilter('category', cat)}>
                    <X className="w-3 h-3 hover:text-lux-accent" />
                  </button>
                </span>
              ))}
              {activeFilters.price && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-lux-charcoal border border-lux-gray text-sm text-lux-light">
                  {filters.price.find(p => p.min === activeFilters.price?.min)?.label}
                  <button onClick={() => setPriceFilter(null)}>
                    <X className="w-3 h-3 hover:text-lux-accent" />
                  </button>
                </span>
              )}
              {activeFilters.size.map(size => (
                <span key={size} className="inline-flex items-center gap-1 px-3 py-1 bg-lux-charcoal border border-lux-gray text-sm text-lux-light">
                  Size: {size}
                  <button onClick={() => toggleFilter('size', size)}>
                    <X className="w-3 h-3 hover:text-lux-accent" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearFilters}
                className="text-lux-accent text-sm hover:underline"
              >
                Clear all
              </button>
            </div>
          )}
        </motion.div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {(isFilterOpen || window.innerWidth >= 1024) && (
              <motion.aside
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={`${isFilterOpen ? 'fixed inset-0 z-50 bg-lux-black p-4' : 'hidden lg:block w-64 flex-shrink-0'}`}
              >
                {isFilterOpen && (
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl text-lux-light">Filters</h2>
                    <button onClick={() => setIsFilterOpen(false)}>
                      <X className="w-6 h-6 text-lux-light" />
                    </button>
                  </div>
                )}

                <div className="space-y-8">
                  {/* Category Filter */}
                  <div>
                    <h3 className="text-lux-light font-medium mb-4 flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-lux-gold" />
                      Category
                    </h3>
                    <div className="space-y-2">
                      {filters.category.map(cat => (
                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                          <div className={`w-5 h-5 border ${activeFilters.category.includes(cat) ? 'bg-lux-gold border-lux-gold' : 'border-lux-gray group-hover:border-lux-gold'} transition-colors flex items-center justify-center`}>
                            {activeFilters.category.includes(cat) && <span className="text-lux-black text-xs">✓</span>}
                          </div>
                          <input
                            type="checkbox"
                            checked={activeFilters.category.includes(cat)}
                            onChange={() => toggleFilter('category', cat)}
                            className="hidden"
                          />
                          <span className="text-lux-silver group-hover:text-lux-light transition-colors">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h3 className="text-lux-light font-medium mb-4 flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-lux-gold" />
                      Price Range
                    </h3>
                    <div className="space-y-2">
                      {filters.price.map(range => (
                        <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
                          <div className={`w-5 h-5 rounded-full border ${activeFilters.price?.min === range.min ? 'bg-lux-gold border-lux-gold' : 'border-lux-gray group-hover:border-lux-gold'} transition-colors`} />
                          <input
                            type="radio"
                            name="price"
                            checked={activeFilters.price?.min === range.min}
                            onChange={() => setPriceFilter(range)}
                            className="hidden"
                          />
                          <span className="text-lux-silver group-hover:text-lux-light transition-colors">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Size Filter */}
                  <div>
                    <h3 className="text-lux-light font-medium mb-4 flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-lux-gold" />
                      Size
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {filters.size.map(size => (
                        <button
                          key={size}
                          onClick={() => toggleFilter('size', size)}
                          className={`w-10 h-10 border text-sm font-medium transition-colors ${
                            activeFilters.size.includes(size)
                              ? 'bg-lux-gold border-lux-gold text-lux-black'
                              : 'border-lux-gray text-lux-silver hover:border-lux-gold hover:text-lux-light'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {isFilterOpen && (
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full mt-8 py-4 bg-lux-gold text-lux-black font-mono font-bold"
                  >
                    APPLY FILTERS
                  </button>
                )}
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <SlidersHorizontal className="w-16 h-16 text-lux-gray mx-auto mb-4" />
                <h3 className="text-lux-light text-xl mb-2">No products found</h3>
                <p className="text-lux-silver/60 mb-6">Try adjusting your filters or search query</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-lux-gold text-lux-black font-mono text-sm hover:bg-white transition-colors"
                >
                  CLEAR FILTERS
                </button>
              </div>
            ) : (
              <div className={`grid gap-4 sm:gap-6 ${viewMode === 'grid' ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
