import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ProductDetailPage from "./pages/ProductDetailPage"
import CartPage from "./pages/CartPage"
import Layout from "./components/layout/Layout"
import CheckoutPage from "./pages/CheckoutPage"

function App() {
  return (
    <Layout>
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
     </Routes>
    </Layout>
  )
}

export default App
