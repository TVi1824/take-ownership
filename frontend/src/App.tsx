import { Route, Routes } from 'react-router-dom'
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

export default function App() {
  return (
    <CartProvider>
      <Header />
      <div className="page-wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Routes>
      </div>
    </CartProvider>
  )
}
