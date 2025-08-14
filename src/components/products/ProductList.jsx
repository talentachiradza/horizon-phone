import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ProductList = ({ products, addToCart, addToWishlist }) => {
  return (
    <div className="grid grid-cols-1 gap-6">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
        >
          <Card className="product-card overflow-hidden group flex">
            <div className="relative w-48 flex-shrink-0">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="w-full h-full object-cover"/>
              </Link>
              {product.trending && (<Badge className="absolute top-2 left-2 bg-orange-500">🔥 Trending</Badge>)}
            </div>
            <CardContent className="p-4 flex-1 flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center space-x-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-gray-600">{product.rating}</span>
                  <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
                </div>
              </div>
              <div className="flex flex-col items-end ml-4 w-48">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-lg font-bold text-blue-600">${product.price}</span>
                  {product.originalPrice > product.price && (<span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>)}
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <Button onClick={() => addToCart(product)} className="w-full group">
                    <ShoppingCart className="w-4 h-4 mr-2 group-hover:animate-bounce" /> Add to Cart
                  </Button>
                  <Link to={`/product/${product.id}`} className="w-full">
                    <Button variant="outline" className="w-full">View Details</Button>
                  </Link>
                   <Button variant="ghost" onClick={() => addToWishlist(product)} className="w-full justify-center">
                    <Heart className="w-4 h-4 mr-2" /> Add to Wishlist
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default ProductList;