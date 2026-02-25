import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"

const Navbar = () => {
  const { cart } = useCart()

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          E-Commerce
        </Link>

        <div className="space-x-6 flex items-center">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link to="/cart" className="hover:text-blue-600 relative">
            Cart

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar