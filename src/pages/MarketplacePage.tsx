import React, { useState } from 'react';
import { Search, Filter, ShoppingCart, Star, Heart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  ngoName: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  cause: string;
}

export function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState<string[]>([]);

  const products: Product[] = [
    {
      id: '1',
      name: 'Ilkal Handloom Saree',
      price: 2500,
      originalPrice: 3200,
      description: 'Traditional Ilkal handloom saree woven by women artisans from Karnataka. Each purchase supports rural women empowerment.',
      image: 'https://images.pexels.com/photos/1007018/pexels-photo-1007018.jpeg',
      ngoName: 'Karnataka Handloom Weavers Collective',
      category: 'Textiles',
      rating: 4.8,
      reviews: 124,
      inStock: true,
      cause: 'Women Empowerment'
    },
    {
      id: '2',
      name: 'Coorg Organic Coffee (500g)',
      price: 450,
      description: 'Premium organic coffee beans from Coorg hills. Directly sourced from tribal farmers supporting sustainable agriculture.',
      image: 'https://images.pexels.com/photos/33629/honey-yellow-sweet-organic.jpg',
      ngoName: 'Coorg Tribal Farmers Association',
      category: 'Food',
      rating: 4.9,
      reviews: 89,
      inStock: true,
      cause: 'Tribal Welfare'
    },
    {
      id: '3',
      name: 'Khadi Paper Notebook Set',
      price: 350,
      originalPrice: 450,
      description: 'Set of 3 handmade khadi paper notebooks. Made by rural artisans, supporting traditional papermaking and environmental conservation.',
      image: 'https://images.pexels.com/photos/1246955/pexels-photo-1246955.jpeg',
      ngoName: 'Khadi Gramodyog Samiti',
      category: 'Stationery',
      rating: 4.6,
      reviews: 156,
      inStock: true,
      cause: 'Rural Employment'
    },
    {
      id: '4',
      name: 'Channapatna Wooden Toys Set',
      price: 800,
      description: 'Traditional Channapatna wooden toys handcrafted by local artisans. Safe, eco-friendly toys supporting traditional crafts.',
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg',
      ngoName: 'Channapatna Toy Makers Cooperative',
      category: 'Toys & Crafts',
      rating: 4.7,
      reviews: 78,
      inStock: true,
      cause: 'Traditional Crafts'
    },
    {
      id: '5',
      name: 'Mysore Sandalwood Soap',
      price: 180,
      originalPrice: 220,
      description: 'Pure Mysore sandalwood soap made by women self-help groups. Natural ingredients supporting rural women entrepreneurs.',
      image: 'https://images.pexels.com/photos/1261829/pexels-photo-1261829.jpeg',
      ngoName: 'Mysore Women Self Help Group',
      category: 'Personal Care',
      rating: 4.9,
      reviews: 203,
      inStock: true,
      cause: 'Women Empowerment'
    },
    {
      id: '6',
      name: 'Bidriware Decorative Plate',
      price: 1200,
      description: 'Authentic Bidriware decorative plate from Bidar. Handcrafted by traditional artisans preserving this ancient art form.',
      image: 'https://images.pexels.com/photos/4226877/pexels-photo-4226877.jpeg',
      ngoName: 'Bidar Handicrafts Society',
      category: 'Handicrafts',
      rating: 4.5,
      reviews: 67,
      inStock: true,
      cause: 'Heritage Preservation'
    }
  ];

  const categories = [
    'all',
    'Textiles',
    'Food',
    'Handicrafts',
    'Stationery',
    'Personal Care',
    'Toys & Crafts'
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.ngoName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (productId: string) => {
    setCartItems([...cartItems, productId]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">NGO Marketplace</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Shop products made by NGOs and their beneficiaries. Every purchase supports meaningful causes and creates positive impact.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[180px]"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Cart */}
          <div className="relative">
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <span>Cart ({cartItems.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              {product.originalPrice && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}
              {!product.inStock && (
                <div className="absolute top-4 right-4 bg-gray-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  Out of Stock
                </div>
              )}
              <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-2">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

              <div className="flex items-center mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                  <span className="text-sm text-gray-500 ml-1">({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Cause:</span> {product.cause}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">NGO:</span> {product.ngoName}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                  )}
                </div>

                <button
                  onClick={() => addToCart(product.id)}
                  disabled={!product.inStock}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    product.inStock
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600">Try adjusting your search terms or filters.</p>
        </div>
      )}

      {/* Impact Banner */}
      <div className="mt-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Your Purchases Support Karnataka</h2>
        <p className="text-lg mb-6">
          Every product you buy supports Karnataka's NGOs and artisan communities, preserving traditional crafts while creating sustainable livelihoods.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-2xl font-bold mb-1">25,000+</div>
            <div>Artisans Supported</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">₹2.5Cr+</div>
            <div>Funds Raised Through Sales</div>
          </div>
          <div>
            <div className="text-2xl font-bold mb-1">150+</div>
            <div>Traditional Crafts Preserved</div>
          </div>
        </div>
      </div>
    </div>
  );
}