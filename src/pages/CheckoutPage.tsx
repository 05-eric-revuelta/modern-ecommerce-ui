import { useState } from "react"
import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"


const CheckoutPage = () => {
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )
  

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: ""
  })

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    address: ""
  })

  const [success, setSuccess] = useState(false)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validate = () => {
    let valid = true
    const newErrors = { name: "", email: "", address: "" }

    if (!form.name.trim()) {
      newErrors.name = "Name is required"
      valid = false
    }

    if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address"
      valid = false
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required"
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return
    
        setSuccess(true)
    clearCart()

    setTimeout(() => {
    navigate("/")
    }, 2000)
  }

  if (success) {
    return (
      <div className="max-w-xl mx-auto p-10 text-center">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-green-600 mb-2">
            🎉 Order Confirmed!
          </h2>
          <p className="text-gray-600">
            Thank you for your purchase.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Redirecting to home page...
          </p>
        </div>
      </div>
    )
  }

  
  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto p-6">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="mb-6 border rounded p-4 bg-gray-50">
  <h2 className="text-xl font-semibold mb-3">Order Summary</h2>

  {cart.map(item => (
    <div key={item.id} className="flex justify-between text-sm mb-2">
      <span>
        {item.title} x {item.quantity}
      </span>
      <span>
        ${(item.price * item.quantity).toFixed(2)}
      </span>
    </div>
  ))}

  <div className="border-t pt-2 mt-2 flex justify-between font-bold">
    <span>Total</span>
    <span>${total.toFixed(2)}</span>
  </div>
</div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="address"
            placeholder="Shipping Address"
            value={form.address}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.address && (
            <p className="text-red-500 text-sm">{errors.address}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Confirm Order
        </button>
      </form>
    </div>
  )
}

export default CheckoutPage