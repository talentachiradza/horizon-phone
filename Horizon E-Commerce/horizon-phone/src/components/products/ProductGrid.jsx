import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';


const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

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
                <img 
                  src={product.pictures && product.pictures.length > 0 ? product.pictures[0].url : placeholderImage} 
                  alt={product.name} 
                  className="w-full h-48 object-cover"
                />
              </Link>
              {product.isTrending && (<Badge className="absolute top-2 left-2 bg-orange-500">🔥 Trending</Badge>)}
              
             
              <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="secondary" onClick={() => addToWishlist(product)} className="w-8 h-8 p-0"><Heart className="w-4 h-4" /></Button>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{product.brand?.name || 'No Brand'}</p>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description || 'No description available.'}</p>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg font-bold text-blue-600">${product.price.toFixed(2)}</span>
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