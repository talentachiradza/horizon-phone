import React from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { categories, brands } from '@/data/products';

const ProductFilters = ({ filters, setFilters, clearFilters }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handlePriceChange = (value) => {
    setFilters(prev => ({ ...prev, priceRange: value }));
  };

  return (
    <Card className="p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>Clear All</Button>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
        <div className="relative">
          <Input
            type="text"
            name="searchQuery"
            placeholder="Search..."
            value={filters.searchQuery}
            onChange={handleInputChange}
            className="pr-10"
          />
          <Search className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="radio" name="selectedCategory" value="" checked={filters.selectedCategory === ''} onChange={handleInputChange} className="mr-2"/>
            All Categories
          </label>
          {categories.map(category => (
            <label key={category.id} className="flex items-center">
              <input type="radio" name="selectedCategory" value={category.id} checked={filters.selectedCategory === category.id} onChange={handleInputChange} className="mr-2"/>
              {category.name} ({category.count})
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input type="radio" name="selectedBrand" value="" checked={filters.selectedBrand === ''} onChange={handleInputChange} className="mr-2"/>
            All Brands
          </label>
          {brands.map(brand => (
            <label key={brand.id} className="flex items-center">
              <input type="radio" name="selectedBrand" value={brand.name} checked={filters.selectedBrand === brand.name} onChange={handleInputChange} className="mr-2"/>
              {brand.name} ({brand.count})
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
        <div className="px-2">
          <Slider value={filters.priceRange} onValueChange={handlePriceChange} max={1500} min={0} step={50} className="mb-4" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductFilters;