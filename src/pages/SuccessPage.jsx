import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Payment Successful - Smartgadgets Zw</title>
        <meta name="description" content="Your payment was successful. Thank you for your order!" />
      </Helmet>
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full"
        >
          <Card className="shadow-2xl">
            <CardHeader className="text-center bg-green-50 rounded-t-lg">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 10 }}>
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
              </motion.div>
              <CardTitle className="text-2xl font-bold text-gray-800 mt-4">Payment Successful!</CardTitle>
            </CardHeader>
            <CardContent className="text-center p-8">
              <p className="text-gray-600 mb-6">
                Thank you for your purchase! Your order has been confirmed and we're getting it ready for you. You'll receive an email confirmation shortly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/store">
                  <Button size="lg" className="w-full">
                    <ShoppingBag className="mr-2 h-4 w-4" /> Continue Shopping
                  </Button>
                </Link>
                <Link to="/">
                  <Button size="lg" variant="outline" className="w-full">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;