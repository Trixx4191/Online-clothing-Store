import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Package, Star } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import useStore from '../store';

const categories = [
  { name: 'Streetwear', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=600&q=80', count: 120 },
  { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80', count: 85 },
  { name: 'Intimates', image: 'https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=600&q=80', count: 45 },
  { name: 'Fragrance', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80', count: 32 },
];

const features = [
  { icon: Package, title: 'Premium Quality', desc: 'Handpicked materials and expert craftsmanship' },
  { icon: Sparkles, title: 'Exclusive Designs', desc: 'Limited edition pieces you won\'t find elsewhere' },
  { icon: TrendingUp, title: 'Trending Styles', desc: 'Always ahead of the fashion curve' },
  { icon: Star, title: '5-Star Service', desc: 'Dedicated support for every customer' },
];

export default function Home() {
  const { products, setProducts, getFeaturedProducts } = useStore();
  const featuredProducts = getFeaturedProducts();

  useEffect(() => {
    // Load sample products if empty
    if (products.length === 0) {
      const sampleProducts = [
        {
          id: '1',
          name: 'Midnight Velvet Oversized Hoodie',
          description: 'Luxurious velvet hoodie with gold accents',
          price: 450,
          originalPrice: 550,
          category: 'streetwear',
          subcategory: 'hoodies',
          images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80'],
          sizes: ['S', 'M', 'L', 'XL'],
          colors: ['Black', 'Navy'],
          inStock: true,
          stockCount: 15,
          isLimited: true,
          limitedCount: 50,
          soldCount: 35,
          tags: ['hoodie', 'velvet', 'luxury'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Signature Rifa Gold Tee',
          description: 'Premium cotton with embroidered gold logo',
          price: 280,
          category: 'streetwear',
          subcategory: 't-shirts',
          images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
          sizes: ['S', 'M', 'L', 'XL', 'XXL'],
          colors: ['Black', 'White', 'Gold'],
          inStock: true,
          stockCount: 50,
          isLimited: false,
          soldCount: 120,
          tags: ['tshirt', 'signature', 'gold'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Elegance Silk Blouse',
          description: 'Elegant silk blouse for special occasions',
          price: 650,
          category: 'women',
          subcategory: 'tops',
          images: ['https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80'],
          sizes: ['XS', 'S', 'M', 'L'],
          colors: ['Champagne', 'Black'],
          inStock: true,
          stockCount: 8,
          isLimited: true,
          limitedCount: 20,
          soldCount: 12,
          tags: ['silk', 'elegant', 'women'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '4',
          name: 'Urban Combat Cargo Pants',
          description: 'Functional streetwear with multiple pockets',
          price: 520,
          category: 'streetwear',
          subcategory: 'trousers',
          images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80'],
          sizes: ['28', '30', '32', '34', '36'],
          colors: ['Black', 'Olive', 'Tan'],
          inStock: true,
          stockCount: 25,
          isLimited: false,
          soldCount: 80,
          tags: ['cargo', 'pants', 'urban'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '5',
          name: 'Royal Oud Fragrance',
          description: 'Luxury oud perfume with notes of amber and musk',
          price: 1200,
          category: 'fragrance',
          subcategory: 'perfumes',
          images: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80'],
          sizes: ['50ml', '100ml'],
          colors: ['Default'],
          inStock: true,
          stockCount: 12,
          isLimited: true,
          limitedCount: 100,
          soldCount: 88,
          tags: ['perfume', 'oud', 'luxury'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '6',
          name: 'Vintage Denim Jacket',
          description: 'Thrift collection vintage denim',
          price: 380,
          originalPrice: 480,
          category: 'thrift',
          subcategory: 'vintage',
          images: ['https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80'],
          sizes: ['M', 'L', 'XL'],
          colors: ['Blue'],
          inStock: true,
          stockCount: 3,
          isLimited: true,
          limitedCount: 5,
          soldCount: 2,
          tags: ['denim', 'vintage', 'thrift'],
          featured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      setProducts(sampleProducts);
    }
  }, [products.length, setProducts]);

  return (
    <div className="min-h-screen bg-lux-black">
      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-grid-pattern">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <span className="text-lux-gold font-mono text-sm">EXPLORE</span>
              <h2 className="font-display text-4xl sm:text-5xl text-lux-light mt-2">
                Shop by Category
              </h2>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center gap-2 text-lux-silver hover:text-lux-gold transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/shop?category=${category.name.toLowerCase()}`}
                  className="group relative aspect-[3/4] overflow-hidden block"
                >
                  <div className="absolute inset-0 bg-lux-black/40 group-hover:bg-lux-black/20 transition-colors z-10" />
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                    <h3 className="font-display text-xl text-lux-light group-hover:text-lux-gold transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-lux-silver/60 text-sm">{category.count} items</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-lux-gold font-mono text-sm">CURATED SELECTION</span>
            <h2 className="font-display text-4xl sm:text-5xl text-lux-light mt-2">
              Featured Pieces
            </h2>
            <p className="text-lux-silver/60 mt-4 max-w-xl mx-auto">
              Handpicked items from our latest collection, chosen for their exceptional quality and style.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 border border-lux-gold text-lux-gold font-mono text-sm hover:bg-lux-gold hover:text-lux-black transition-all"
            >
              VIEW ALL PRODUCTS
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-lux-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-lux-black border border-lux-gray flex items-center justify-center group hover:border-lux-gold transition-colors">
                  <feature.icon className="w-8 h-8 text-lux-gold" />
                </div>
                <h3 className="text-lux-light font-medium mb-2">{feature.title}</h3>
                <p className="text-lux-silver/60 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Edition Banner */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
            alt="Limited Edition"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-lux-black/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-lux-gold font-mono text-sm">EXCLUSIVE DROP</span>
            <h2 className="font-display text-5xl sm:text-7xl text-lux-light mt-4">
              Limited Edition
            </h2>
            <p className="text-lux-silver text-lg mt-6 max-w-2xl mx-auto">
              Only 50 pieces of each design. Once they're gone, they're gone forever. 
              Secure your exclusive piece today.
            </p>
            <Link
              to="/shop?limited=true"
              className="inline-flex items-center gap-2 px-10 py-5 bg-lux-gold text-lux-black font-mono font-bold mt-8 hover:bg-white transition-colors"
            >
              SHOP LIMITED EDITION
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 border-t border-lux-gray">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl text-lux-light">Join the Inner Circle</h2>
          <p className="text-lux-silver/60 mt-4">
            Subscribe for exclusive access to new drops, limited editions, and member-only discounts.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 mt-8">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-lux-black border border-lux-gray text-lux-light px-6 py-4 focus:border-lux-gold outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
