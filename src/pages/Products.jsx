import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Products.css';

const MOCK_DATA = [
  { id: 1, name: "Automation Framework Pro", price: 199.99, category: "Software" },
  { id: 2, name: "Selenium WebDriver Guide", price: 49.99, category: "Books" },
  { id: 3, name: "Playwright Mastery", price: 59.99, category: "Books" },
  { id: 4, name: "Cypress Testing Book", price: 45.00, category: "Books" },
  { id: 5, name: "Appium Mobile Testing", price: 89.99, category: "Software" },
  { id: 6, name: "QA Engineering Shirt", price: 25.00, category: "Apparel" },
  { id: 7, name: "Testing Coffee Mug", price: 15.00, category: "Accessories" }
];

export default function Products() {
  const [filterCategory, setFilterCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(200);
  const { addToCart } = useCart();

  const filteredProducts = MOCK_DATA.filter(p => {
    return (filterCategory === 'All' || p.category === filterCategory) && p.price <= maxPrice;
  });

  return (
    <div className="products-layout">
      <aside className="filters-sidebar glass-panel">
        <h2>Filters</h2>
        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select id="category-filter" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="All">All</option>
            <option value="Software">Software</option>
            <option value="Books">Books</option>
            <option value="Apparel">Apparel</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="price-filter">Max Price: ${maxPrice}</label>
          <input 
            type="range" 
            id="price-filter" 
            min="0" 
            max="200" 
            value={maxPrice} 
            onChange={(e) => setMaxPrice(Number(e.target.value))} 
          />
        </div>
      </aside>
      
      <div className="products-grid">
        {filteredProducts.map(p => (
          <div key={p.id} className="product-card glass-panel" data-testid={`product-${p.id}`}>
            <div className="product-image-placeholder">IMG</div>
            <h3>{p.name}</h3>
            <p className="price">${p.price.toFixed(2)}</p>
            <button 
              className="btn-primary add-to-cart-btn" 
              data-product-id={p.id}
              onClick={(e) => { 
                e.target.textContent = 'Added!'; 
                setTimeout(() => e.target.textContent = 'Add to Cart', 1000); 
                addToCart(p); 
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
        {filteredProducts.length === 0 && <p className="no-products">No products match your filters.</p>}
      </div>
    </div>
  );
}
