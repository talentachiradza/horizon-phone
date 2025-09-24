import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProduct } from '@/api/EcommerceApi';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/use-toast';
import { ShoppingCart, Loader2, ArrowLeft, CheckCircle, Minus, Plus, XCircle } from 'lucide-react';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzc0MTUxIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzlDQTNBRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

function AdminProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const { toast } = useToast();

    const handleAddToCart = () => {
        if (product) {
            try {
                // The new data structure doesn't have variants, so we pass a simplified object
                addToCart(product, product, quantity, product.stockQuantity);
                toast({
                    title: "Added to Cart! 🛒",
                    description: `${quantity} x ${product.name} added.`,
                });
            } catch (error) {
                toast({
                    variant: "destructive",
                    title: "Oh no! Something went wrong.",
                    description: error.message,
                });
            }
        }
    };

    const handleQuantityChange = (amount) => {
        setQuantity(prevQuantity => {
            const newQuantity = prevQuantity + amount;
            if (newQuantity < 1) return 1;
            if (newQuantity > product.stockQuantity) return product.stockQuantity;
            return newQuantity;
        });
    };

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                setLoading(true);
                setError(null);
                // Call the API function to get the product by ID
                const fetchedProduct = await getProduct(id);
                setProduct(fetchedProduct);
            } catch (err) {
                setError(err.message || 'Failed to load product');
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <Loader2 className="h-16 w-16 text-white animate-spin" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="max-w-5xl mx-auto">
                <Link to="/store" className="inline-flex items-center gap-2 text-white hover:text-purple-300 transition-colors mb-6">
                    <ArrowLeft size={16} />
                    Go back
                </Link>
                <div className="text-center text-red-400 p-8 glass-card rounded-2xl">
                    <XCircle className="mx-auto h-16 w-16 mb-4" />
                    <p className="mb-6">Error loading product: {error}</p>
                </div>
            </div>
        );
    }

    const canAddToCart = product.stockQuantity > 0 && quantity <= product.stockQuantity;

    return (
        <>
            <Helmet>
                <title>{product.name} - Our Store</title>
                <meta name="description" content={product.description?.substring(0, 160) || product.name} />
            </Helmet>
            <div className="max-w-5xl mx-auto">
                <Link to="/store" className="inline-flex items-center gap-2 text-white hover:text-purple-300 transition-colors mb-6">
                    <ArrowLeft size={16} />
                    Back to Store
                </Link>
                <div className="grid md:grid-cols-2 gap-8 glass-card p-8 rounded-2xl">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
                        <div className="relative overflow-hidden rounded-lg shadow-2xl h-96 md:h-[500px]">
                            <img
                                src={product.pictures.length > 0 ? product.pictures[0].url : placeholderImage}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col">
                        <h1 className="text-4xl font-bold text-white mb-2">{product.name}</h1>
                        <p className="text-lg text-gray-300 mb-4">{product.brand.name} ({product.category.name})</p>

                        <div className="flex items-baseline gap-3 mb-6">
                            <span className="text-4xl font-bold text-purple-400">${product.price.toFixed(2)}</span>
                        </div>

                        <div className="prose prose-invert text-gray-300 mb-6">{product.description}</div>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center border border-white/20 rounded-full p-1">
                                <Button onClick={() => handleQuantityChange(-1)} variant="ghost" size="icon" className="rounded-full h-8 w-8 text-white hover:bg-white/10"><Minus size={16} /></Button>
                                <span className="w-10 text-center text-white font-bold">{quantity}</span>
                                <Button onClick={() => handleQuantityChange(1)} variant="ghost" size="icon" className="rounded-full h-8 w-8 text-white hover:bg-white/10"><Plus size={16} /></Button>
                            </div>
                        </div>

                        <div className="mt-auto">
                            <Button
                                onClick={handleAddToCart}
                                size="lg"
                                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!canAddToCart}
                            >
                                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                            </Button>

                            {product.stockQuantity > 0 && (
                                <p className="text-sm text-green-400 mt-3 flex items-center justify-center gap-2">
                                    <CheckCircle size={16} /> {product.stockQuantity} in stock!
                                </p>
                            )}
                            
                            {product.stockQuantity <= 0 && (
                                <p className="text-sm text-red-400 mt-3 flex items-center justify-center gap-2">
                                    <XCircle size={16} /> Out of Stock
                                </p>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
}

export default AdminProductDetail;