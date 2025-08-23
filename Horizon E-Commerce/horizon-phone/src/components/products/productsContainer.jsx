import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { getProducts } from '@/services/apiService'; 
import ProductList from './ProductList'; 

const ProductsContainer = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();

                setProducts(data); 
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError(err.message || 'Failed to load products.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        console.log("Adding to cart:", product.name);
    };

    const handleAddToWishlist = (product) => {
        console.log("Adding to wishlist:", product.name);
    };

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
    
    return (
        <ProductList 
            products={products} 
            addToCart={handleAddToCart} 
            addToWishlist={handleAddToWishlist} 
        />
    );
};

export default ProductsContainer;