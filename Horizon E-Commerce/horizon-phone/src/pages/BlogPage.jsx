import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Smartphone, Tablet, Headphones } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "iPhone 15 Pro Max vs Samsung Galaxy S24 Ultra: The Ultimate Comparison",
      excerpt: "We put the two flagship smartphones head-to-head to help you decide which one is right for you.",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
      category: "Reviews",
      author: "Tech Team",
      date: "2024-01-20",
      readTime: "8 min read",
      featured: true
    },
    {
      id: 2,
      title: "Best Budget Smartphones Under $500 in 2024",
      excerpt: "Discover amazing smartphones that won't break the bank but still deliver excellent performance.",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      category: "Buying Guide",
      author: "Sarah Johnson",
      date: "2024-01-18",
      readTime: "6 min read",
      featured: false
    },
    {
      id: 3,
      title: "iPad Pro vs Samsung Galaxy Tab: Which Tablet Reigns Supreme?",
      excerpt: "A comprehensive comparison of the leading tablets for productivity and entertainment.",
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
      category: "Reviews",
      author: "Mike Chen",
      date: "2024-01-15",
      readTime: "10 min read",
      featured: true
    },
    {
      id: 4,
      title: "Essential Phone Accessories Every User Needs",
      excerpt: "From cases to chargers, here are the must-have accessories to protect and enhance your device.",
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
      category: "Accessories",
      author: "Lisa Wong",
      date: "2024-01-12",
      readTime: "5 min read",
      featured: false
    },
    {
      id: 5,
      title: "Wireless Earbuds Showdown: AirPods Pro vs Galaxy Buds Pro",
      excerpt: "Which premium earbuds offer the best sound quality, features, and value for money?",
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
      category: "Reviews",
      author: "David Park",
      date: "2024-01-10",
      readTime: "7 min read",
      featured: false
    },
    {
      id: 6,
      title: "How to Choose the Perfect Phone Case for Your Device",
      excerpt: "Protection, style, and functionality - find the ideal case that meets all your needs.",
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
      category: "Tips",
      author: "Emma Davis",
      date: "2024-01-08",
      readTime: "4 min read",
      featured: false
    }
  ];

  const categories = [
    { name: "All", count: 6, icon: Smartphone },
    { name: "Reviews", count: 3, icon: Smartphone },
    { name: "Buying Guide", count: 1, icon: Tablet },
    { name: "Accessories", count: 1, icon: Headphones },
    { name: "Tips", count: 1, icon: Smartphone }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Tech Blog - TechHub Harare | Latest Tech News & Reviews</title>
        <meta name="description" content="Stay updated with the latest tech trends, product reviews, and buying guides from Zimbabwe's premier mobile retailer." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Tech Insights & Reviews</h1>
            <p className="text-xl text-blue-100 mb-8">
              Stay ahead of the curve with expert reviews, buying guides, and the latest tech trends from our team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                📱 Smartphone Reviews
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                💡 Buying Guides
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                🔧 Tech Tips
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <h3 className="text-lg font-semibold">Categories</h3>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category, index) => (
                  <motion.button
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <category.icon className="w-5 h-5 text-blue-600" />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.count}</Badge>
                  </motion.button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Featured Posts */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                      <div className="relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <Badge className="absolute top-4 left-4 bg-blue-600">
                          Featured
                        </Badge>
                        <Badge className="absolute top-4 right-4 bg-white text-gray-900">
                          {post.category}
                        </Badge>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <User className="w-4 h-4" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(post.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <span>{post.readTime}</span>
                        </div>
                        <Button className="w-full group">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Recent Posts */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Articles</h2>
              <div className="space-y-6">
                {regularPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="md:w-2/3 p-6">
                          <div className="flex items-center space-x-2 mb-3">
                            <Badge variant="outline">{post.category}</Badge>
                            <span className="text-sm text-gray-500">{post.readTime}</span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 mb-4">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <User className="w-4 h-4" />
                                <span>{post.author}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(post.date).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" className="group">
                              Read More
                              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Newsletter Signup */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl font-bold mb-4">Stay Updated with Tech Trends</h3>
                <p className="text-blue-100 mb-6">
                  Get the latest articles, reviews, and tech insights delivered to your inbox weekly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <Button className="bg-white text-blue-600 hover:bg-gray-100">
                    Subscribe
                  </Button>
                </div>
              </motion.div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;