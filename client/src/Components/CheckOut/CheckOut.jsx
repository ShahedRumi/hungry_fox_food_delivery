"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { clearCart } from "../../Redux/CartSlice/cartSlice"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import {
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaCreditCard,
  FaMobile,
  FaTag,
  FaShoppingCart,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa"
import { AiOutlineLoading3Quarters } from "react-icons/ai"

// Custom Loading Spinner
const LoadingSpinner = () => <AiOutlineLoading3Quarters className="h-4 w-4 animate-spin" />

// Input Field Component
const InputField = ({ label, icon: Icon, theme, error, ...props }) => (
  <div className="space-y-2">
    <label
      className={`flex items-center gap-2 text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
    >
      <Icon className={`h-4 w-4 ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`} />
      {label}
    </label>
    <input
      className={`w-full rounded-lg border px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 ${
        error
          ? "border-red-500 focus:ring-red-500/20"
          : theme === "dark"
            ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500/20"
            : "border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-orange-500 focus:ring-orange-500/20"
      }`}
      {...props}
    />
    {error && <p className="text-sm text-red-500">{error}</p>}
  </div>
)

// Textarea Field Component
const TextareaField = ({ label, icon: Icon, theme, error, ...props }) => (
  <div className="space-y-2">
    <label
      className={`flex items-center gap-2 text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
    >
      <Icon className={`h-4 w-4 ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`} />
      {label}
    </label>
    <textarea
      className={`w-full rounded-lg border px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 resize-none ${
        error
          ? "border-red-500 focus:ring-red-500/20"
          : theme === "dark"
            ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500/20"
            : "border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-orange-500 focus:ring-orange-500/20"
      }`}
      rows={3}
      {...props}
    />
    {error && <p className="text-sm text-red-500">{error}</p>}
  </div>
)

// Select Field Component
const SelectField = ({ label, icon: Icon, theme, children, ...props }) => (
  <div className="space-y-2">
    <label
      className={`flex items-center gap-2 text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
    >
      <Icon className={`h-4 w-4 ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`} />
      {label}
    </label>
    <select
      className={`w-full rounded-lg border px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 ${
        theme === "dark"
          ? "border-gray-600 bg-gray-700 text-white focus:border-orange-500 focus:ring-orange-500/20"
          : "border-gray-300 bg-white text-gray-900 focus:border-orange-500 focus:ring-orange-500/20"
      }`}
      {...props}
    >
      {children}
    </select>
  </div>
)

// Order Summary Component
const OrderSummary = ({ items, totalPrice, discountedPrice, discount, theme }) => (
  <div
    className={`rounded-xl border p-6 ${
      theme === "dark" ? "bg-gray-800/50 border-gray-700" : "bg-gray-50 border-gray-200"
    }`}
  >
    <h3
      className={`flex items-center gap-2 text-lg font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-gray-900"}`}
    >
      <FaShoppingCart className={`h-5 w-5 ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`} />
      Order Summary
    </h3>

    <div className="space-y-3 mb-4">
      {items.map((item, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex-1">
            <p className={`text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>{item.name}</p>
            <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
              Qty: {item.sliderQuantity}
            </p>
          </div>
          <span className={`text-sm font-semibold ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`}>
            ৳{(item.price * item.sliderQuantity).toFixed(2)}
          </span>
        </div>
      ))}
    </div>

    <div className={`border-t pt-4 space-y-2 ${theme === "dark" ? "border-gray-600" : "border-gray-200"}`}>
      <div className="flex justify-between">
        <span className={`text-base ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>Subtotal:</span>
        <span className={`text-base font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
          ৳{totalPrice}
        </span>
      </div>
      {discount > 0 && (
        <div className="flex justify-between">
          <span className="text-base text-green-600">Discount ({discount}%):</span>
          <span className="text-base font-medium text-green-600">-৳{(totalPrice - discountedPrice).toFixed(2)}</span>
        </div>
      )}
      <div
        className={`flex justify-between text-xl font-bold pt-2 border-t ${theme === "dark" ? "border-gray-600" : "border-gray-200"}`}
      >
        <span className={theme === "dark" ? "text-white" : "text-gray-900"}>Total:</span>
        <span className={`${theme === "dark" ? "text-orange-400" : "text-orange-600"}`}>৳{discountedPrice}</span>
      </div>
    </div>
  </div>
)

// Sign In Required Component
const SignInRequired = ({ theme }) => (
  <div className={`min-h-screen flex items-center justify-center ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
    <div
      className={`text-center p-8 rounded-xl border max-w-md mx-4 ${
        theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      }`}
    >
      <div
        className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full mx-auto ${
          theme === "dark" ? "bg-orange-900/30" : "bg-orange-100"
        }`}
      >
        <FaLock className={`h-8 w-8 ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`} />
      </div>
      <h2 className={`text-2xl font-bold mb-4 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
        Sign In Required
      </h2>
      <p className={`text-base mb-6 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
        Please sign in to proceed with checkout and place your order.
      </p>
      <button
        onClick={() => (window.location.href = "/sign-in")}
        className="w-full rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-base font-medium text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30"
      >
        Sign In
      </button>
    </div>
  </div>
)

function Checkout({ theme = "light" }) {
  const { currentUser } = useSelector((state) => state.user)
  const { items, discount } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [userDetails, setUserDetails] = useState({
    name: "",
    address: "",
    phone: "",
    paymentMethod: "cash",
    onlinePaymentMethod: "Bkash",
  })

  const [couponCode, setCouponCode] = useState("")
  const [couponApplied, setCouponApplied] = useState(false)

  const validCoupons = {
    "#hungryfox#66": 10,
    "#hungryfox12": 15,
    "#hungryfox88": 20,
    "#hungryfox44": 5,
  }

  const totalPrice = items
    .reduce((total, item) => {
      return total + item.price * item.sliderQuantity
    }, 0)
    .toFixed(2)

  const discountedPrice = (totalPrice * (1 - discount / 100)).toFixed(2)

  const handleChange = (e) => {
    const { name, value } = e.target
    setUserDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!userDetails.name.trim()) newErrors.name = "Name is required"
    if (!userDetails.address.trim()) newErrors.address = "Address is required"
    if (!userDetails.phone.trim()) newErrors.phone = "Phone number is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCouponApply = () => {
    if (validCoupons[couponCode]) {
      // You'll need to implement the Redux actions for coupon management
      setCouponApplied(true)
      toast.success(`Coupon applied! You've got ${validCoupons[couponCode]}% off.`)
    } else {
      setCouponApplied(false)
      toast.error("Invalid coupon code.")
    }
  }

  const handleOrderNow = async () => {
    if (!validateForm()) {
      toast.error("Please fill out all required fields.")
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(
        "http://localhost:12005/api/orders",
        {
          userId: currentUser.id,
          customerName: userDetails.name,
          address: userDetails.address,
          phone: userDetails.phone,
          foodItems: items,
          totalAmount: discountedPrice,
          paymentMethod: userDetails.paymentMethod,
          onlinePaymentMethod: userDetails.onlinePaymentMethod,
        },
        { withCredentials: true },
      )

      if (response.status === 201) {
        toast.success("Order placed successfully!")
        dispatch(clearCart())
        setUserDetails({
          name: "",
          address: "",
          phone: "",
          paymentMethod: "cash",
          onlinePaymentMethod: "Bkash",
        })
        setTimeout(() => navigate("/orderstatus"), 2000)
      }
    } catch (error) {
      toast.error("Failed to place order. Please try again.")
      console.error("Order placement error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!currentUser) {
    return <SignInRequired theme={theme} />
  }

  if (items.length === 0) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}
      >
        <div
          className={`text-center p-8 rounded-xl border max-w-md mx-4 ${
            theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          }`}
        >
          <div
            className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full mx-auto ${
              theme === "dark" ? "bg-gray-700" : "bg-gray-100"
            }`}
          >
            <FaShoppingCart className={`h-8 w-8 ${theme === "dark" ? "text-gray-500" : "text-gray-400"}`} />
          </div>
          <h2 className={`text-2xl font-bold mb-4 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            Your Cart is Empty
          </h2>
          <p className={`text-base mb-6 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            Add some delicious items to your cart before proceeding to checkout.
          </p>
          <button
            onClick={() => navigate("/")}
            className="w-full rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-base font-medium text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>Checkout</h1>
          <p className={`text-base ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            Complete your order details below
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div
              className={`rounded-xl border p-6 ${
                theme === "dark" ? "bg-gray-800/50 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <h2 className={`text-xl font-semibold mb-6 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Delivery Information
              </h2>

              <div className="space-y-6">
                <InputField
                  label="Full Name"
                  icon={FaUser}
                  theme={theme}
                  type="text"
                  name="name"
                  value={userDetails.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  error={errors.name}
                />

                <TextareaField
                  label="Delivery Address"
                  icon={FaMapMarkerAlt}
                  theme={theme}
                  name="address"
                  value={userDetails.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  error={errors.address}
                />

                <InputField
                  label="Phone Number"
                  icon={FaPhone}
                  theme={theme}
                  type="tel"
                  name="phone"
                  value={userDetails.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  error={errors.phone}
                />

                <SelectField
                  label="Payment Method"
                  icon={FaCreditCard}
                  theme={theme}
                  name="paymentMethod"
                  value={userDetails.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="cash">Cash on Delivery</option>
                  <option value="online">Online Payment</option>
                </SelectField>

                {userDetails.paymentMethod === "online" && (
                  <SelectField
                    label="Online Payment Method"
                    icon={FaMobile}
                    theme={theme}
                    name="onlinePaymentMethod"
                    value={userDetails.onlinePaymentMethod}
                    onChange={handleChange}
                  >
                    <option value="Bkash">Bkash</option>
                    <option value="Nagad">Nagad</option>
                  </SelectField>
                )}

                {/* Coupon Code */}
                <div className="space-y-2">
                  <label
                    className={`flex items-center gap-2 text-sm font-medium ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}
                  >
                    <FaTag className={`h-4 w-4 ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`} />
                    Coupon Code
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter coupon code"
                      className={`flex-1 rounded-lg border px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 ${
                        theme === "dark"
                          ? "border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500/20"
                          : "border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-orange-500 focus:ring-orange-500/20"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={handleCouponApply}
                      className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                        couponApplied
                          ? "bg-green-500 text-white"
                          : "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg hover:shadow-orange-500/30"
                      }`}
                    >
                      {couponApplied ? <FaCheckCircle className="h-4 w-4" /> : "Apply"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <OrderSummary
                items={items}
                totalPrice={totalPrice}
                discountedPrice={discountedPrice}
                discount={discount}
                theme={theme}
              />

              {/* Place Order Button */}
              <button
                onClick={handleOrderNow}
                disabled={loading}
                className={`w-full mt-6 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
              >
                {loading ? (
                  <>
                    <LoadingSpinner />
                    Processing...
                  </>
                ) : (
                  <>
                    <FaLock className="h-4 w-4" />
                    Place Order
                  </>
                )}
              </button>

              <p className={`text-xs text-center mt-3 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                Your order will be confirmed after clicking "Place Order"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
