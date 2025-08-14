import React from 'react';
import { Helmet } from 'react-helmet';
import ProductsList from '@/components/ProductsList.jsx';

const ProductsPage = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Helmet>
        <title>Store - Smartgadgets Zw | Online Store</title>
        <meta name="description" content="Shop the latest gadgets from our online store. Discover amazing deals on smartphones, tablets, and accessories." />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-gradient">Our Online Store</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Browse our extensive collection of the latest tech. All products are sourced from official distributors and come with a warranty.
          </p>
        </div>

        <ProductsList />
      </div>
    </div>
  );
};

export default ProductsPage;