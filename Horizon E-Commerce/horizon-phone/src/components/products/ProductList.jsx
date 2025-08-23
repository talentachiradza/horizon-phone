import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getProducts } from '@/services/apiService';
import { useCart } from '@/hooks/useCart';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQwIiBoZWlnaHQ9IjE5MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjNFM0YzIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiIgZmlsbD0iI0EwQTBBMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    
    const { addToCart } = useCart();

    const addToWishlist = (product) => {
        console.log(`Adding ${product.name} to wishlist.`);

    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();

                const featuredProducts = data.filter(product => product.isFeatured === true);
                setProducts(featuredProducts);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError(err.message || 'Failed to load products.');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-16 w-16 text-blue-500 animate-spin" />
                <p className="ml-4 text-gray-700">Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-500 p-8">
                <p>Error: {error}</p>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center text-gray-500 py-8">
                <p>No products to display.</p>
            </div>
        );
    }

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
                                <img
                                    src={product.image || placeholderImage}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </Link>
                            {product.trending && (<Badge className="absolute top-2 left-2 bg-orange-500">🔥 Trending</Badge>)}
                        </div>
                        <CardContent className="p-4 flex-1 flex justify-between items-start">
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                                <p className="text-sm text-gray-600 mb-2">{product.brand?.name || 'No Brand'}</p>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description || 'No description available.'}</p>
                                <div className="flex items-center space-x-1 mb-3">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm text-gray-600">{product.rating || 0}</span>
                                    <span className="text-sm text-gray-400">({product.reviews || 0} reviews)</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end ml-4 w-48">
                                <div className="flex items-center space-x-2 mb-4">
                                    <span className="text-lg font-bold text-blue-600">${product.price?.toFixed(2) || 'N/A'}</span>
                                    {product.originalPrice > product.price && (
                                        <span className="text-sm text-gray-500 line-through">${product.originalPrice?.toFixed(2)}</span>
                                    )}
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