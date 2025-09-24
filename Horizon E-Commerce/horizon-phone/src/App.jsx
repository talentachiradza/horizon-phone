import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage.jsx';
import ProductsPage from '@/pages/ProductsPage.jsx';
import ProductDetailPage from '@/pages/ProductDetailPage.jsx';
import WishlistPage from '@/pages/WishlistPage.jsx';
import LaybyPage from '@/pages/LaybyPage.jsx';
import BlogPage from '@/pages/BlogPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import FloatingChat from '@/components/FloatingChat';
import ProductsList from '@/components/products/ProductList.jsx';
import AdminLoginPage from '@/pages/admin/AdminLoginPage.jsx';
import AdminDashboard from '@/pages/admin/AdminDashboard.jsx';
import AdminSettings from '@/pages/admin/AdminSettings.jsx';
import AdminContent from '@/pages/admin/AdminContent.jsx';
import useAdminStore from '@/hooks/useAdmin.js';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import SuccessPage from '@/pages/SuccessPage.jsx';
import AdminProducts from '@/pages/admin/AdminProducts.jsx';
import AdminProductForm from '@/pages/admin/AdminProductForm.jsx';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAdminStore();
  return isAuthenticated ? children : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Helmet>
          <title>Smartgadgets Zw - Premium Mobile Phones & Tablets</title>
          <meta name="description" content="Zimbabwe's premier mobile phone and tablet retailer in Harare CBD. Shop the latest smartphones, tablets, and accessories with layby options and secure payment methods." />
        </Helmet>
        
        <Routes>
          <Route path="/admin/*" element={
            <main>
              <Routes>
                <Route path="/login" element={<AdminLoginPage />} />
                <Route path="/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
                <Route path="/settings" element={<PrivateRoute><AdminSettings /></PrivateRoute>} />
                <Route path="/content" element={<PrivateRoute><AdminContent /></PrivateRoute>} />
                <Route path="/products" element={<PrivateRoute><AdminProducts /></PrivateRoute>} />
                <Route path="/products/new" element={<AdminProductForm />} />
                <Route path="/products/edit/:id" element={<AdminProductForm />} />
              </Routes>
            </main>
          } />
          <Route path="/*" element={<FrontendLayout />} />
        </Routes>
        
        <Toaster />
      </div>
    </Router>
  );
}

const FrontendLayout = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  return(
    <>
      <Header setIsCartOpen={setIsCartOpen} />
      <main>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<ProductsPage />} />
          <Route path="/products" element={<ProductsList />}/>
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/layby" element={<LaybyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingChat />
      <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
    </>
  );
}

export default App;

