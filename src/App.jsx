import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList';
import CategoryFilter from './components/CategoryFilter';
import productsData from './data/products.json';
import './App.css';

function App() {
  const [products, setProducts] = useState(productsData)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [...new Set(productsData.map(p => p.category))]

  useEffect(() => {
    if (selectedCategory === 'All') {
      setProducts(productsData);
    } 
    else {
      setProducts(productsData.filter(product => product.category === selectedCategory))
    }
  }, [selectedCategory])

  return (
    <div className="container mx-auto px-4 py-8 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-900 italic bg-indigo-100">MY STORE</h1>

      <CategoryFilter categories={categories} onSelect={setSelectedCategory} />

      <ProductList products={products} />
    </div>
  )
}

export default App;
