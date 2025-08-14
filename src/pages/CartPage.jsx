import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';

const CartPage = () => {
  const { cartItems } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Shopping Cart - TechHub Harare</title>
        <meta name="description" content="Review your selected items and proceed to checkout." />
      </Helmet>

      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-8">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Your Cart is Managed in the Sidebar
            </h1>
            <p className="text-gray-600">
              {cartItems.length > 0
                ? "You have items in your cart. Click the cart icon in the header to view them."
                : "Looks like you haven't added any items to your cart yet."}
            </p>
          </div>
          <Link to="/store">
            <Button size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;