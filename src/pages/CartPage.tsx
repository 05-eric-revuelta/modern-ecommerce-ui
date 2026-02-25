import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

const CartPage = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 rounded shadow"
              >
                
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 w-16 object-contain"
                  />

                  <div>
                    <h3 className="font-semibold text-sm">
                      {item.title}
                    </h3>

                    
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="bg-gray-200 px-2 rounded"
                      >
                        -
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="bg-gray-200 px-2 rounded"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                
                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          
          <div className="mt-6 text-right">
            <h2 className="text-2xl font-bold">
              Total: ${total.toFixed(2)}
              <button
                onClick={() => navigate("/checkout")}
                className="mt-4 bg-black text-white px-4 py-2 rounded"
              >
                Proceed to Checkout
              </button>
            </h2>
          </div>
        </>
      )}
    </div>
  )
}

export default CartPage