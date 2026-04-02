import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand">
        <Link to="/" style={{ marginRight: '1rem' }}>QA Shop</Link>
        <Link to="/products" style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>Products</Link>
      </div>
      <div className="nav-search">
        <SearchBar />
      </div>
      <div className="nav-actions">
        <Link to="/cart" className="action-btn" id="nav-cart">
          <ShoppingCart size={24} />
          {totalItems > 0 && <span className="cart-badge" data-testid="cart-badge">{totalItems}</span>}
        </Link>
        <Link to="/login" className="action-btn" id="nav-login" title="Login (Test)">
          <User size={24} />
        </Link>
        {/* Shadow DOM User Profile Target */}
        <user-profile-icon></user-profile-icon>
      </div>
    </nav>
  );
}
