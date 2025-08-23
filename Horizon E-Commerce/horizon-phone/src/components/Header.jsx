import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Heart, User, Menu, X, Smartphone, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import useAdminStore from '@/hooks/useAdmin.js';
import { useCart } from '@/hooks/useCart.jsx';
import { getProducts } from '@/services/apiService'; 
const Header = ({ setIsCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated } = useAdminStore();
  const { cartItems } = useCart();
  const wishlistItems = JSON.parse(localStorage.getItem('wishlist') || '[]');

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = e => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/store?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleAccountClick = () => {
    toast({
      title: "🚧 Account feature coming soon!",
      description: "User accounts and authentication will be available soon. Stay tuned! 🚀"
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2 text-sm text-gray-600 border-b border-gray-100">
          <div className="hidden md:block">
            📍 Located in Harare CBD | 📞 +263 123 456 789
          </div>
          <div className="flex items-center space-x-4">
            <span>🚚 Free delivery on orders over $100</span>
            {isAuthenticated && (
              <Link to="/admin/dashboard">
                <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-blue-600">
                  <Wrench className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Button>
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">Smartgadgets Zw</h1>
              <p className="text-xs text-gray-500">Harare</p>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search phones, tablets, accessories..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pr-10 border-gray-300 focus:border-blue-500"
              />
              <Button type="submit" size="sm" className="absolute right-1 top-1 h-8 w-8 p-0">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </form>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={handleAccountClick} className="hidden md:flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>Account</span>
            </Button>
            <Link to="/wishlist">
              <Button variant="ghost" size="sm" className="relative">
                <Heart className="w-5 h-5" />
                {wishlistItems.length > 0 && <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">{wishlistItems.length}</Badge>}
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="relative" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">{totalCartItems}</Badge>}
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8 py-3 border-t border-gray-100">
          <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/store" className="text-gray-700 hover:text-blue-600 transition-colors">Store</Link>
          <Link to="/layby" className="text-gray-700 hover:text-blue-600 transition-colors">Layby</Link>
          <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors">Blog</Link>
          <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
        </nav>
      </div>

      {isMenuOpen && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <form onSubmit={handleSearch} className="flex">
              <div className="relative w-full">
                <Input type="text" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pr-10" />
                <Button type="submit" size="sm" className="absolute right-1 top-1 h-8 w-8 p-0">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </form>
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
              <Link to="/store" className="text-gray-700 hover:text-blue-600 transition-colors">Store</Link>
              <Link to="/layby" className="text-gray-700 hover:text-blue-600 transition-colors">Layby</Link>
              <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors">Blog</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
              <Button variant="ghost" onClick={handleAccountClick} className="justify-start p-0 h-auto text-gray-700 hover:text-blue-600">Account</Button>
            </nav>
          </div>
        </motion.div>
      )}
    </header>
  );
};
export default Header;