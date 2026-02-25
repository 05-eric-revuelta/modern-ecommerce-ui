import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import type { Product } from "../types/product.types"
import { useCart } from "../context/CartContext"

const ProductDetailPage = () => {
  const { id } = useParams()
  const { addToCart } = useCart()   

  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`)
      const data = await response.json()
      setProduct(data)
    }

    fetchProduct()
  }, [id])

  if (!product) {
    return <div className="text-center mt-10">Loading...</div>
  }

  return (
    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
      <img
        src={product.image}
        alt={product.title}
        className="h-80 object-contain"
      />

      <div>
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-2xl font-bold text-blue-600 mb-6">
          ${product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductDetailPage