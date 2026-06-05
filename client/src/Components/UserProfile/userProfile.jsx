"use client"

import { useEffect, useState } from "react"
import { FaCalendarAlt, FaReceipt } from "react-icons/fa"
import {
  FiUser,
  FiPackage,
  FiLogOut,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiTruck,
  FiCheckCircle,
  FiShield,
  FiStar,
  FiEdit,
} from "react-icons/fi"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "../../Redux/UserSlice/userSlice"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import "react-toastify/dist/ReactToastify.css"

// Import order status images
import pendingImage from "../../Images/Order icons/pending.svg"
import onTheWayImage from "../../Images/Order icons/on the way.png"
import completedImage from "../../Images/Order icons/completed.png"

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="animate-pulse space-y-4">
    {[...Array(3)].map((_, index) => (
      <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gray-300 dark:bg-gray-600 rounded-xl"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
)

// Order Status Badge Component
const OrderStatusBadge = ({ status }) => {
  const statusConfig = {
    Pending: {
      color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      icon: FiClock,
      gradient: "from-yellow-400 to-orange-400",
    },
    "In-Delivery": {
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
      icon: FiTruck,
      gradient: "from-blue-400 to-purple-400",
    },
    Completed: {
      color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      icon: FiCheckCircle,
      gradient: "from-green-400 to-emerald-400",
    },
  }

  const config = statusConfig[status] || statusConfig["Pending"]
  const Icon = config.icon

  return (
    <div className="flex items-center">
      <div className={`w-3 h-3 bg-gradient-to-r ${config.gradient} rounded-full mr-2 animate-pulse`}></div>
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        <Icon className="w-4 h-4 mr-1" />
        {status}
      </span>
    </div>
  )
}

function UserProfile() {
  const { currentUser } = useSelector((state) => state.user)
  const dispatch = useDispatch()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("profile")
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
    toast.success("Logged out successfully!")
  }

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const response = await axios.get("http://localhost:12005/api/orders", {
          withCredentials: true,
        })
        setOrders(response.data)
      } catch (error) {
        toast.error("Failed to fetch orders.")
      } finally {
        setLoading(false)
      }
    }

    if (activeTab === "orders") {
      fetchOrders()
    }
  }, [activeTab])

  const getOrderStatusImage = (status) => {
    switch (status) {
      case "Pending":
        return pendingImage
      case "In-Delivery":
        return onTheWayImage
      case "Completed":
        return completedImage
      default:
        return pendingImage
    }
  }

  const sidebarItems = [
    { id: "profile", label: "Profile", icon: FiUser },
    { id: "orders", label: "My Orders", icon: FiPackage },
  ]

  const userStats = [
    { label: "Total Orders", value: orders.length, icon: FiPackage, color: "from-orange-500 to-red-500" },
    {
      label: "Completed",
      value: orders.filter((order) => order.status === "Completed").length,
      icon: FiCheckCircle,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "In Progress",
      value: orders.filter((order) => order.status !== "Completed").length,
      icon: FiClock,
      color: "from-blue-500 to-indigo-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        toastClassName="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border border-white/20 dark:border-gray-700/20 shadow-xl"
      />

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6 sticky top-24">
              {/* User Info */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <FiUser className="text-white text-2xl" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{currentUser?.username}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{currentUser?.email}</p>
                <div className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 text-orange-600 dark:text-orange-400 rounded-full text-xs font-semibold mt-2">
                  <FiShield className="mr-1" />
                  Verified User
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2 mb-8">
                {sidebarItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center w-full p-3 rounded-xl font-medium transition-all duration-300 ${
                        activeTab === item.id
                          ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-105"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:translate-x-1"
                      }`}
                      whileHover={{ scale: activeTab === item.id ? 1.05 : 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="mr-3 text-lg" />
                      {item.label}
                    </motion.button>
                  )
                })}
              </nav>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center w-full p-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-300 font-medium"
              >
                <FiLogOut className="mr-3" />
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Profile Header */}
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Profile Information</h2>
                      <button className="flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold">
                        <FiEdit className="mr-2" />
                        Edit Profile
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                          <FiUser className="text-orange-500 mr-3 text-xl" />
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Username</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{currentUser?.username}</p>
                          </div>
                        </div>

                        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                          <FiMail className="text-orange-500 mr-3 text-xl" />
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{currentUser?.email}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                          <FiPhone className="text-orange-500 mr-3 text-xl" />
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                            <p className="font-semibold text-gray-900 dark:text-white">+1 (555) 123-4567</p>
                          </div>
                        </div>

                        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                          <FiMapPin className="text-orange-500 mr-3 text-xl" />
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Address</p>
                            <p className="font-semibold text-gray-900 dark:text-white">123 Food Street, City</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {userStats.map((stat, index) => {
                      const Icon = stat.icon
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`bg-gradient-to-r ${stat.color} p-6 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-all duration-300`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white/80 text-sm font-medium">{stat.label}</p>
                              <p className="text-3xl font-bold">{stat.value}</p>
                            </div>
                            <Icon className="w-8 h-8 text-white/80" />
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Activity</h3>
                    <div className="space-y-4">
                      <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mr-4">
                          <FiCheckCircle className="text-green-600 dark:text-green-400" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 dark:text-white">Account Created</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome to our platform!</p>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Today</span>
                      </div>

                      <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mr-4">
                          <FiStar className="text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 dark:text-white">Profile Verified</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Your account has been verified</p>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Today</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Orders Header */}
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order History</h2>
                        <p className="text-gray-600 dark:text-gray-400">Track and manage your orders</p>
                      </div>
                      <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-xl">
                        <FiPackage className="text-lg" />
                        <span className="font-semibold">{orders.length} Orders</span>
                      </div>
                    </div>
                  </div>

                  {/* Orders List */}
                  <div className="space-y-6">
                    {loading ? (
                      <LoadingSkeleton />
                    ) : orders.length === 0 ? (
                      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-12 text-center">
                        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                          <FiPackage className="text-4xl text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No orders yet</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                          Start exploring our delicious menu and place your first order!
                        </p>
                        <button
                          onClick={() => navigate("/")}
                          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
                        >
                          Browse Menu
                        </button>
                      </div>
                    ) : (
                      orders.map((order, index) => (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                        >
                          <div className="p-6">
                            <div className="flex items-start justify-between mb-6">
                              <div className="flex items-center space-x-4">
                                <div className="relative">
                                  <img
                                    src={getOrderStatusImage(order.status) || "/placeholder.svg"}
                                    alt={order.status}
                                    className="w-16 h-16 object-cover rounded-xl shadow-lg"
                                  />
                                  {order.status === "In-Delivery" && (
                                    <motion.div
                                      className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-xl"
                                      animate={{
                                        opacity: [0.5, 1, 0.5],
                                      }}
                                      transition={{
                                        duration: 2,
                                        repeat: Number.POSITIVE_INFINITY,
                                        ease: "easeInOut",
                                      }}
                                    />
                                  )}
                                </div>
                                <div>
                                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                    Order #{order.id}
                                  </h3>
                                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="flex items-center">
                                      <FaCalendarAlt className="mr-1" />
                                      {new Date(order.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center">
                                      <FaReceipt className="mr-1" />৳{Number.parseFloat(order.totalAmount).toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <OrderStatusBadge status={order.status} />
                            </div>

                            {/* Order Items */}
                            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-4">
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Order Items</h4>
                              <div className="space-y-2">
                                {JSON.parse(order.foodItems).map((item, itemIndex) => (
                                  <div key={itemIndex} className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                      <img
                                        src={item.imageUrl || "/placeholder.svg?height=40&width=40"}
                                        alt={item.name}
                                        className="w-10 h-10 object-cover rounded-lg"
                                      />
                                      <div>
                                        <p className="font-medium text-gray-900 dark:text-white text-sm">{item.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                          Qty: {item.sliderQuantity || item.quantity}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                      ৳{(item.price * (item.sliderQuantity || item.quantity)).toFixed(2)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Order Progress */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div
                                  className={`w-3 h-3 rounded-full ${
                                    order.status === "Pending" ? "bg-yellow-400 animate-pulse" : "bg-green-400"
                                  }`}
                                ></div>
                                <span className="text-sm text-gray-600 dark:text-gray-400">Order Placed</span>
                                <div
                                  className={`w-3 h-3 rounded-full ${
                                    order.status === "In-Delivery"
                                      ? "bg-blue-400 animate-pulse"
                                      : order.status === "Completed"
                                        ? "bg-green-400"
                                        : "bg-gray-300"
                                  }`}
                                ></div>
                                <span className="text-sm text-gray-600 dark:text-gray-400">In Delivery</span>
                                <div
                                  className={`w-3 h-3 rounded-full ${
                                    order.status === "Completed" ? "bg-green-400" : "bg-gray-300"
                                  }`}
                                ></div>
                                <span className="text-sm text-gray-600 dark:text-gray-400">Delivered</span>
                              </div>

                              <button className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-semibold text-sm">
                                Track Order
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
