import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import './ShopPage.css';

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');

  const allCategories = [
    'All',
    'Computers',
    'Smartphones',
    'Tablets',
    'Accessories',
    'Cameras',
    'Audio',
    'Wearables',
    'Gaming'
  ];

  return (
    <div className="shop-page">
      <div className="shop-container">
        <aside className="filters">
          <h3>Filters</h3>
          
          <div className="search-box">
            <h4>Search</h4>
            <input
              type="text"
              placeholder="Find a gadget..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sort-box">
            <h4>Sort</h4>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="sort-select"
            >
              <option value="newest">What's new</option>
              <option value="price-low">Cheapest first</option>
              <option value="price-high">Most expensive</option>
              <option value="rating">Best rated</option>
              <option value="name">A to Z</option>
            </select>
          </div>

          <div className="category-section">
            <h4>Categories</h4>
            <div className="category-list">
              {allCategories.map(cat => (
                <button
                  key={cat}
                  className={`category-btn ${selectedCategory === null && cat === 'All' ? 'active' : ''} ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat === 'All' ? null : cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <main className="products-main">
          <div className="shop-header">
            <h1>Shop</h1>
            {selectedCategory && <p>Category: <strong>{selectedCategory}</strong></p>}
            {query && <p>Search: <strong>"{query}"</strong></p>}
          </div>
          <ProductList category={selectedCategory} searchTerm={query} sortBy={sort} />
        </main>
      </div>
    </div>
  );
};

export default ShopPage;
