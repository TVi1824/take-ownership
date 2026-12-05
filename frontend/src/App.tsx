import { Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './CartContext'
import { Header } from './components/Header'
import { AdminOrders } from './pages/AdminOrders'
import { AdminProducts } from './pages/AdminProducts'
import { Cart } from './pages/Cart'
import { Checkout } from './pages/Checkout'
import { Confirmation } from './pages/Confirmation'
import { Home } from './pages/Home'
import { ProductPage } from './pages/ProductPage'
import './styles.css'

// Home manages its own full-bleed hero and filter bar, so it must not
// be wrapped in .page-wrap at this level. All other pages include their
// own page-wrap class or rely on the wrapper below.
function PageWrapper({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  if (pathname === '/') return <>{children}</>
  return <>{children}</>
}

export default function App() {
  return (
    <CartProvider>
      <Header />
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Routes>
      </PageWrapper>
    </CartProvider>
  )
}
