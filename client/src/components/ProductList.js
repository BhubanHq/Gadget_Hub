import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ category = null, searchTerm = '', sortBy = 'newest' }) => {
  const [items, setItems] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from API
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const params = category ? { category } : {};
        const res = await axios.get('/api/products', { params });
        setItems(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [category]);

  // Apply search and sort
  useEffect(() => {
    let result = [...items];

    // filter by search query
    if (searchTerm) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // sort results
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    setDisplayed(result);
  }, [items, searchTerm, sortBy]);

  if (loading) return <div className="product-list"><p>Loading...</p></div>;
  if (error) return <div className="product-list"><p>Error: {error}</p></div>;

  return (
    <div className="product-list-wrapper">
      <div className="product-count">
        {displayed.length} product{displayed.length !== 1 ? 's' : ''}
      </div>
      <div className="product-list">
        {displayed.length > 0 ? (
          displayed.map(p => <ProductCard key={p._id} product={p} />)
        ) : (
          <p className="no-products">Nothing found</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
