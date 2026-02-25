import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import type { Product } from "../types/product.types"
import ProductCard from "../components/product/ProductCard"

const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProducts()
      setProducts(data)
    }

    fetchData()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default HomePage
  