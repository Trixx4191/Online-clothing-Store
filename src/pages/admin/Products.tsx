import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  Upload,
  Package,
  Sparkles
} from 'lucide-react';
import useStore from '../../store';
import type { Product } from '../../types';

const categories = ['Streetwear', 'Women', 'Intimates', 'Fragrance', 'Thrift', 'Official'];
const subcategories: Record<string, string[]> = {
  Streetwear: ['T-Shirts', 'Hoodies', 'Jackets', 'Pants', 'Shorts'],
  Women: ['Dresses', 'Tops', 'Bottoms', 'Accessories'],
  Intimates: ['Panties', 'Boxers', 'Lingerie', 'Sleepwear'],
  Fragrance: ['Perfumes', 'Colognes', 'Body Sprays'],
  Thrift: ['Vintage', 'Pre-loved', 'Rare Finds'],
  Official: ['Suits', 'Shirts', 'Trousers', 'Blazers'],
};
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38'];

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    originalPrice: undefined,
    category: '',
    subcategory: '',
    images: [],
    sizes: [],
    colors: [],
    inStock: true,
    stockCount: 0,
    isLimited: false,
    limitedCount: undefined,
    tags: [],
    featured: false,
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        category: '',
        subcategory: '',
        images: [],
        sizes: [],
        colors: [],
        inStock: true,
        stockCount: 0,
        isLimited: false,
        tags: [],
        featured: false,
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...formData,
        updatedAt: new Date().toISOString(),
      });
    } else {
      const newProduct: Product = {
        ...formData as Product,
        id: Date.now().toString(),
        soldCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      addProduct(newProduct);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const toggleArrayValue = (field: 'sizes' | 'colors' | 'tags', value: string) => {
    const current = (formData[field] || []) as string[];
    if (current.includes(value)) {
      setFormData({ ...formData, [field]: current.filter(v => v !== value) });
    } else {
      setFormData({ ...formData, [field]: [...current, value] });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // Simulate image upload with placeholder URLs
      const newImages = Array.from(files).map((_, i) => 
        `https://images.unsplash.com/photo-${1550000000000 + i}?w=400&q=80`
      );
      setFormData({ ...formData, images: [...(formData.images || []), ...newImages] });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl text-lux-light">Products</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-6 py-3 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors"
        >
          <Plus className="w-4 h-4" />
          ADD PRODUCT
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lux-silver" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-lux-charcoal border border-lux-gray text-lux-light pl-12 pr-4 py-3 focus:border-lux-gold outline-none"
        />
      </div>

      {/* Products Table */}
      <div className="bg-lux-charcoal border border-lux-gray overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-lux-black">
              <tr>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Product</th>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Category</th>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Price</th>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Stock</th>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Status</th>
                <th className="text-left px-6 py-4 text-lux-silver text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-t border-lux-gray hover:bg-lux-black/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-lux-gray overflow-hidden">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-lux-light font-medium">{product.name}</p>
                        {product.isLimited && (
                          <span className="text-lux-accent text-xs flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Limited
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-lux-silver capitalize">{product.category}</td>
                  <td className="px-6 py-4">
                    <span className="text-lux-gold">GH₵ {product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-lux-silver/40 text-sm line-through ml-2">
                        GH₵ {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-lux-silver">
                    {product.stockCount} units
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-medium ${
                      product.inStock && product.stockCount > 0
                        ? 'bg-green-500/20 text-green-500'
                        : 'bg-lux-accent/20 text-lux-accent'
                    }`}>
                      {product.inStock && product.stockCount > 0 ? 'Active' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-2 hover:bg-lux-gray rounded transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-lux-gold" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 hover:bg-lux-gray rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-lux-accent" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-lux-silver">
                    <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-lux-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-4xl max-h-[90vh] bg-lux-charcoal border border-lux-gray overflow-y-auto"
            >
              <div className="sticky top-0 bg-lux-charcoal border-b border-lux-gray p-6 flex items-center justify-between">
                <h2 className="font-display text-2xl text-lux-light">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-lux-gray rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-lux-light" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-lux-light text-sm mb-2">Product Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-lux-light text-sm mb-2">Description *</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none resize-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-lux-light text-sm mb-2">Price (GH₵) *</label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                          className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          required
                          min={0}
                        />
                      </div>
                      <div>
                        <label className="block text-lux-light text-sm mb-2">Original Price</label>
                        <input
                          type="number"
                          value={formData.originalPrice || ''}
                          onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value ? Number(e.target.value) : undefined })}
                          className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          min={0}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Category & Stock */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-lux-light text-sm mb-2">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value, subcategory: '' })}
                          className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map(cat => (
                            <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-lux-light text-sm mb-2">Subcategory *</label>
                        <select
                          value={formData.subcategory}
                          onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                          className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          required
                          disabled={!formData.category}
                        >
                          <option value="">Select Subcategory</option>
                          {formData.category && subcategories[formData.category.charAt(0).toUpperCase() + formData.category.slice(1)]?.map(sub => (
                            <option key={sub} value={sub.toLowerCase()}>{sub}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-lux-light text-sm mb-2">Stock Count *</label>
                        <input
                          type="number"
                          value={formData.stockCount}
                          onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                          className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          required
                          min={0}
                        />
                      </div>
                      <div className="flex items-end gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.inStock}
                            onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                            className="w-5 h-5 accent-lux-gold"
                          />
                          <span className="text-lux-light text-sm">In Stock</span>
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="flex items-center gap-2 cursor-pointer mb-2">
                          <input
                            type="checkbox"
                            checked={formData.isLimited}
                            onChange={(e) => setFormData({ ...formData, isLimited: e.target.checked })}
                            className="w-5 h-5 accent-lux-gold"
                          />
                          <span className="text-lux-light text-sm">Limited Edition</span>
                        </label>
                        {formData.isLimited && (
                          <input
                            type="number"
                            value={formData.limitedCount || ''}
                            onChange={(e) => setFormData({ ...formData, limitedCount: e.target.value ? Number(e.target.value) : undefined })}
                            placeholder="Limited quantity"
                            className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                          />
                        )}
                      </div>
                      <div className="flex items-end">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.featured}
                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                            className="w-5 h-5 accent-lux-gold"
                          />
                          <span className="text-lux-light text-sm">Featured Product</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <label className="block text-lux-light text-sm mb-3">Available Sizes</label>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleArrayValue('sizes', size)}
                        className={`px-4 py-2 border text-sm font-medium transition-colors ${
                          formData.sizes?.includes(size)
                            ? 'bg-lux-gold border-lux-gold text-lux-black'
                            : 'border-lux-gray text-lux-silver hover:border-lux-gold'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <label className="block text-lux-light text-sm mb-3">Colors (comma separated)</label>
                  <input
                    type="text"
                    value={formData.colors?.join(', ')}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value.split(',').map(c => c.trim()).filter(Boolean) })}
                    placeholder="Black, White, Navy, Red"
                    className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-lux-light text-sm mb-3">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formData.tags?.join(', ')}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                    placeholder="streetwear, luxury, limited"
                    className="w-full bg-lux-black border border-lux-gray text-lux-light px-4 py-3 focus:border-lux-gold outline-none"
                  />
                </div>

                {/* Images */}
                <div>
                  <label className="block text-lux-light text-sm mb-3">Product Images</label>
                  <div className="flex flex-wrap gap-4">
                    {formData.images?.map((img, idx) => (
                      <div key={idx} className="relative w-24 h-24 bg-lux-gray">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, images: formData.images?.filter((_, i) => i !== idx) })}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-lux-accent text-white rounded-full flex items-center justify-center"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <label className="w-24 h-24 border-2 border-dashed border-lux-gray flex flex-col items-center justify-center cursor-pointer hover:border-lux-gold transition-colors">
                      <Upload className="w-6 h-6 text-lux-silver" />
                      <span className="text-lux-silver text-xs mt-1">Add</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4 border-t border-lux-gray">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 border border-lux-gray text-lux-light font-mono hover:bg-lux-gray transition-colors"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-lux-gold text-lux-black font-mono font-bold hover:bg-white transition-colors"
                  >
                    {editingProduct ? 'UPDATE PRODUCT' : 'CREATE PRODUCT'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
