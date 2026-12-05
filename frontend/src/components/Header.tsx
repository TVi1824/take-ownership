import { Link } from 'react-router-dom'
import { useCart } from '../CartContext'

export function Header() {
  const { totalUnits } = useCart()
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link">
          Take Ownership
        </Link>
        <nav className="header-nav">
          <Link to="/cart" className="cart-link" data-testid="cart-link">
            🛒 Cart
            {totalUnits > 0 && (
              <span className="cart-badge" data-testid="cart-count">
                {totalUnits}
              </span>
            )}
          </Link>
          <Link to="/admin/products" className="admin-link">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  )
}
