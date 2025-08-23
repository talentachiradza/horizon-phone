import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Calendar, DollarSign, CheckCircle, Clock, ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';

const LaybyPage = () => {
  const [laybyItems, setLaybyItems] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    const layby = JSON.parse(localStorage.getItem('layby') || '[]');
    setLaybyItems(layby);
  }, []);

  const makePayment = (id, amount) => {
    const updatedLayby = laybyItems.map(item => {
      if (item.id === id) {
        const newPaidAmount = item.paidAmount + amount;
        const newRemainingAmount = item.totalAmount - newPaidAmount;
        const newStatus = newRemainingAmount <= 0 ? 'completed' : 'active';
        
        return {
          ...item,
          paidAmount: newPaidAmount,
          remainingAmount: Math.max(0, newRemainingAmount),
          status: newStatus,
          lastPaymentDate: new Date().toISOString()
        };
      }
      return item;
    });
    
    setLaybyItems(updatedLayby);
    localStorage.setItem('layby', JSON.stringify(updatedLayby));
    
    toast({
      title: "Payment successful! 💳",
      description: `$${amount} payment has been processed.`
    });
  };

  const cancelLayby = (id) => {
    const updatedLayby = laybyItems.map(item =>
      item.id === id ? { ...item, status: 'cancelled' } : item
    );
    setLaybyItems(updatedLayby);
    localStorage.setItem('layby', JSON.stringify(updatedLayby));
    
    toast({
      title: "Layby cancelled",
      description: "Your layby plan has been cancelled."
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <Clock className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (laybyItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Helmet>
          <title>Layby Plans - TechHub Harare</title>
          <meta name="description" content="Manage your layby payment plans and track your progress." />
        </Helmet>

        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="mb-8">
              <CreditCard className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">No layby plans yet</h1>
              <p className="text-gray-600">
                Start a layby plan to secure your favorite products with flexible payments.
              </p>
            </div>
            <Link to="/products">
              <Button size="lg">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Layby Plans - TechHub Harare</title>
        <meta name="description" content="Manage your layby payment plans and track your progress." />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Layby Plans</h1>
            <p className="text-gray-600 mt-2">Manage your payment plans and track progress</p>
          </div>
          <Link to="/products" className="text-blue-600 hover:text-blue-700 flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>
        </div>

        {/* Layby Info */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Flexible Payments</h3>
                <p className="text-sm text-gray-600">Pay in installments that work for you</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">No Interest</h3>
                <p className="text-sm text-gray-600">0% interest on all layby plans</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Secure Hold</h3>
                <p className="text-sm text-gray-600">Your items are reserved until paid off</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Layby Items */}
        <div className="space-y-6">
          {laybyItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.brand}</p>
                      </div>
                    </CardTitle>
                    <Badge className={`${getStatusColor(item.status)} text-white`}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1 capitalize">{item.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                      <p className="text-xl font-bold text-gray-900">${item.totalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Paid Amount</p>
                      <p className="text-xl font-bold text-green-600">${item.paidAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Remaining</p>
                      <p className="text-xl font-bold text-blue-600">${item.remainingAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Progress</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${(item.paidAmount / item.totalAmount) * 100}%`
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">
                          {Math.round((item.paidAmount / item.totalAmount) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {item.status === 'active' && (
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        <Button
                          onClick={() => makePayment(item.id, 50)}
                          variant="outline"
                          className="text-sm"
                        >
                          Pay $50
                        </Button>
                        <Button
                          onClick={() => makePayment(item.id, 100)}
                          variant="outline"
                          className="text-sm"
                        >
                          Pay $100
                        </Button>
                        <Button
                          onClick={() => makePayment(item.id, Math.min(200, item.remainingAmount))}
                          variant="outline"
                          className="text-sm"
                        >
                          Pay ${Math.min(200, item.remainingAmount)}
                        </Button>
                        <Button
                          onClick={() => makePayment(item.id, item.remainingAmount)}
                          className="text-sm"
                        >
                          Pay Full
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={() => cancelLayby(item.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Cancel Plan
                      </Button>
                    </div>
                  )}

                  {item.status === 'completed' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 text-green-800">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-medium">Layby Complete!</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        Your item is ready for collection. Contact us to arrange pickup.
                      </p>
                    </div>
                  )}

                  {item.status === 'cancelled' && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 text-red-800">
                        <Clock className="w-5 h-5" />
                        <span className="font-medium">Layby Cancelled</span>
                      </div>
                      <p className="text-sm text-red-700 mt-1">
                        This layby plan has been cancelled. Contact us for refund information.
                      </p>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t text-sm text-gray-600">
                    <p>Started: {new Date(item.startDate).toLocaleDateString()}</p>
                    {item.lastPaymentDate && (
                      <p>Last payment: {new Date(item.lastPaymentDate).toLocaleDateString()}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Layby Terms */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Layby Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <ul className="space-y-2 text-gray-600">
              <li>• Minimum deposit of 20% required to start a layby plan</li>
              <li>• No interest or fees charged on layby plans</li>
              <li>• Items are held for up to 90 days from the start date</li>
              <li>• Full payment must be completed within the holding period</li>
              <li>• Refunds available for cancelled layby plans (processing fees may apply)</li>
              <li>• Items must be collected within 30 days of final payment</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LaybyPage;