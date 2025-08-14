import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ProductGrid = ({ products, addToCart, addToWishlist }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
        >
          <Card className="product-card overflow-hidden group">
            <div className="relative">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
              </Link>
              {product.trending && (<Badge className="absolute top-2 left-2 bg-orange-500">🔥 Trending</Badge>)}
              {product.originalPrice > product.price && (<Badge className="absolute top-2 right-2 bg-red-500">Save ${product.originalPrice - product.price}</Badge>)}
              <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="secondary" onClick={() => addToWishlist(product)} className="w-8 h-8 p-0"><Heart className="w-4 h-4" /></Button>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
              <div className="flex items-center space-x-1 mb-3">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-gray-600">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg font-bold text-blue-600">${product.price}</span>
                {product.originalPrice > product.price && (<span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>)}
              </div>
              <div className="flex gap-2 w-full">
                <Link to={`/product/${product.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">View</Button>
                </Link>
                <Button onClick={() => addToCart(product)} className="flex-1 group">
                  <ShoppingCart className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default ProductGrid;