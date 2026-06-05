"use client"

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import {
  removeItem,
  clearCart,
  incrementSliderQuantity,
  decrementSliderQuantity,
  setToken,
  clearToken,
} from "../../Redux/CartSlice/cartSlice"
import { FiX, FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight, FiTag, FiPercent } from "react-icons/fi"
import { motion, AnimatePresence } from "framer-motion"
import { MdOutlineShoppingCartCheckout } from "react-icons/md"
import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function CartSlider({ isOpen, onClose }) {
  const { items, discount, token } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = useState("")
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const validCoupons = {
    "#hungryfox#66": 10,
    "#hungryfox12": 15,
    "#hungryfox88": 20,
    "#hungryfox44": 5,
  }

  const handleCouponApply = () => {
    if (validCoupons[couponCode]) {
      const appliedDiscount = validCoupons[couponCode]
      dispatch(setToken({ token: couponCode, discount: appliedDiscount }))
      toast.success(`🎉 Coupon applied! You've got ${appliedDiscount}% off.`)
      setCouponCode("")
    } else {
      dispatch(clearToken())
      toast.error("❌ Invalid coupon code.")
    }
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      setIsCheckingOut(false)
      onClose() // Close the cart slider
      navigate("/checkout")
    }, 1500)
  }

  const handleClearCart = () => {
    dispatch(clearCart())
    toast.info("🗑️ Cart cleared successfully!")
  }

  // Calculate totals
  const subtotal = items.reduce((total, item) => {
    const quantity = item.sliderQuantity || item.quantity || 0
    return quantity > 0 ? total + item.price * quantity : total
  }, 0)

  const deliveryFee = subtotal > 500 ? 0 : 50
  const tax = subtotal * 0.05
  const discountAmount = (subtotal * discount) / 100
  const totalPrice = subtotal + deliveryFee + tax - discountAmount

  const isCartEmpty = items.length === 0 || items.every((item) => (item.sliderQuantity || item.quantity || 0) === 0)
  const activeItems = items.filter((item) => (item.sliderQuantity || item.quantity || 0) > 0)

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Cart Slider */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 w-full max-w-md h-full bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500 to-red-500">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <FiShoppingBag className="text-white text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Your Cart</h2>
              <p className="text-white/80 text-sm">
                {activeItems.length} items • ৳{subtotal.toFixed(2)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <FiX className="text-white text-xl" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence>
            {items.length > 0 ? (
              <div className="space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      {/* Item Image */}
                      <div className="relative">
                        <img
                          src={item.imageUrl || "/placeholder.svg?height=60&width=60"}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-xl shadow-lg"
                        />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">{item.sliderQuantity || item.quantity}</span>
                        </div>
                      </div>

                      {/* Item Details */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">{item.category}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              ৳{item.price.toFixed(2)} each
                            </span>
                            <div className="text-lg font-bold text-orange-600 dark:text-orange-400">
                              ৳{(item.price * (item.sliderQuantity || item.quantity)).toFixed(2)}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => dispatch(decrementSliderQuantity(item.id))}
                              className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                              <FiMinus className="text-gray-600 dark:text-gray-300" />
                            </button>
                            <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                              {item.sliderQuantity || item.quantity}
                            </span>
                            <button
                              onClick={() => dispatch(incrementSliderQuantity(item.id))}
                              className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                              <FiPlus className="text-gray-600 dark:text-gray-300" />
                            </button>
                            <button
                              onClick={() => dispatch(removeItem(item.id))}
                              className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-900/40 transition-colors ml-2"
                            >
                              <FiTrash2 className="text-red-500 text-sm" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiShoppingBag className="text-4xl text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Your cart is empty</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Add some delicious items to get started!</p>
                <button
                  onClick={onClose}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Coupon Section */}
        {activeItems.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800/50">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Have a coupon code?
              </label>
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <FiTag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code"
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white"
                  />
                </div>
                <button
                  onClick={handleCouponApply}
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Applied Coupon Display */}
            {token && discount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3 mb-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FiPercent className="text-green-600 dark:text-green-400" />
                    <span className="text-green-800 dark:text-green-300 font-semibold text-sm">
                      {token} - {discount}% OFF Applied
                    </span>
                  </div>
                  <button
                    onClick={() => dispatch(clearToken())}
                    className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200"
                  >
                    <FiX />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Footer - Order Summary & Checkout */}
        {activeItems.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            {/* Order Summary */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal ({activeItems.length} items)</span>
                <span>৳{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Delivery Fee {subtotal > 500 && <span className="text-green-500">(Free!)</span>}</span>
                <span className={subtotal > 500 ? "line-through text-green-500" : ""}>৳{deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax (5%)</span>
                <span>৳{tax.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount ({discount}%)</span>
                  <span>-৳{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="border-t border-gray-300 dark:border-gray-600 pt-3">
                <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                  <span>Total</span>
                  <span>৳{totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <motion.button
                onClick={handleCheckout}
                disabled={isCartEmpty || isCheckingOut}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                whileHover={{ scale: isCheckingOut || isCartEmpty ? 1 : 1.02 }}
                whileTap={{ scale: isCheckingOut || isCartEmpty ? 1 : 0.98 }}
              >
                <AnimatePresence mode="wait">
                  {isCheckingOut ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center"
                    >
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Processing...
                    </motion.div>
                  ) : (
                    <motion.div
                      key="checkout"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center"
                    >
                      <MdOutlineShoppingCartCheckout className="mr-2 text-xl" />
                      Proceed to Checkout
                      <FiArrowRight className="ml-2" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <button
                onClick={handleClearCart}
                className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
              >
                <FiTrash2 className="inline mr-2" />
                Clear Cart
              </button>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center mt-4 text-xs text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              Secure checkout • SSL encrypted
            </div>
          </div>
        )}

        {/* Toast Container */}
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
          toastClassName="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border border-white/20 dark:border-gray-700/20 shadow-xl"
        />
      </motion.div>
    </>
  )
}

export default CartSlider
