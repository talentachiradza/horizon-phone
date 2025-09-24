import React, { useState } from 'react'; // Import useState
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import useAdminStore from '@/hooks/useAdmin.js';

const Footer = () => {
  const { toast } = useToast();
  const { subscriptionEmail, contactEmail, mapCoordinates, socialLinks } = useAdminStore();
  
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8080/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(email), 
      });

      if (response.ok) {
        toast({
          title: "🎉 Thanks for subscribing!",
          description: "You'll receive our latest updates and exclusive offers soon! 📧"
        });
        setEmail(''); 
      } else {
        const errorText = await response.text();
        toast({
          title: "Uh oh! Something went wrong.",
          description: errorText || "Failed to subscribe. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Subscription error:', error);
      toast({
        title: "Subscription failed!",
        description: "An unexpected error occurred. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };
  
  const socialMediaPlatforms = [
      { name: 'Facebook', icon: Facebook, key: 'facebook' },
      { name: 'Twitter', icon: Twitter, key: 'twitter' },
      { name: 'Instagram', icon: Instagram, key: 'instagram' },
      { name: 'Youtube', icon: Youtube, key: 'youtube' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h3 className="text-2xl font-bold mb-4">Stay Updated with Latest Tech!</h3>
            <p className="text-blue-100 mb-6">
              Get exclusive deals, new product alerts, and tech tips delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/70"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required
              />
              <Button type="submit" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gradient">Smartgadgets Zw</span>
                <p className="text-sm text-gray-400">Harare</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Zimbabwe's premier mobile phone and tablet retailer, bringing you the latest technology 
              with exceptional service and competitive prices.
            </p>
            <div className="flex space-x-4">
                {socialMediaPlatforms.map((social) => (
                socialLinks[social.key] && (
                  <a
                    key={social.key}
                    href={socialLinks[social.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white p-2"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                )
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/products" className="text-gray-400 hover:text-white transition-colors text-sm">
                All Products
              </Link>
              <Link to="/products?category=smartphones" className="text-gray-400 hover:text-white transition-colors text-sm">
                Smartphones
              </Link>
              <Link to="/products?category=tablets" className="text-gray-400 hover:text-white transition-colors text-sm">
                Tablets
              </Link>
              <Link to="/products?category=accessories" className="text-gray-400 hover:text-white transition-colors text-sm">
                Accessories
              </Link>
              <Link to="/layby" className="text-gray-400 hover:text-white transition-colors text-sm">
                Layby Options
              </Link>
              <Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">
                Tech Blog
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Customer Service</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact Us
              </Link>
              <span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
                Shipping Info
              </span>
              <span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
                Returns & Exchanges
              </span>
              <span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
                Warranty
              </span>
              <span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
                FAQ
              </span>
              <span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
                Privacy Policy
              </span>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">
                    {mapCoordinates.split(',')[0].trim()} Main Street<br />
                    Harare CBD, Zimbabwe
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-400">+263 123 456 789</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-400">{contactEmail}</span>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-sm text-gray-400">
                <strong>Store Hours:</strong><br />
                Mon - Fri: 8:00 AM - 6:00 PM<br />
                Sat: 9:00 AM - 5:00 PM<br />
                Sun: 10:00 AM - 4:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Smartgadgets Zw. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">We Accept:</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-blue-600 px-2 py-1 rounded">PayNow</span>
              <span className="text-xs bg-blue-600 px-2 py-1 rounded">PayPal</span>
              <span className="text-xs bg-green-600 px-2 py-1 rounded">Layby</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;