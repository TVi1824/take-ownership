import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../CartContext'

export function Header() {
  const { totalUnits } = useCart()
  const { pathname } = useLocation()

  const isAdmin = pathname.startsWith('/admin')

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link">
          Take Ownership
        </Link>
        <nav className="header-nav">
          {!isAdmin && (
            <Link to="/cart" className="cart-link" data-testid="cart-link">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              Cart
              {totalUnits > 0 && (
                <span className="cart-badge" data-testid="cart-count">
                  {totalUnits}
                </span>
              )}
            </Link>
          )}
          <Link
            to={isAdmin ? '/' : '/admin/products'}
            className={isAdmin ? '' : 'admin-link'}
          >
            {isAdmin ? '← Shop' : 'Admin'}
          </Link>
        </nav>
      </div>
    </header>
  )
}
