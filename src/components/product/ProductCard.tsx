import type { Product } from "../../types/product.types"
import { Link } from "react-router-dom"

type Props = {
  product: Product
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain mb-4"
      />

      <h3 className="font-semibold text-sm line-clamp-2">
        {product.title}
      </h3>

      <p className="text-blue-600 font-bold mt-2">
        ${product.price}
      </p>

      <Link
        to={`/product/${product.id}`}
        className="block mt-3 bg-black text-white text-center py-2 rounded-md hover:bg-gray-800"
      >
        View Details
      </Link>
    </div>
  )
}

export default ProductCard