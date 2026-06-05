"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import { FaClock, FaTruck, FaCheckCircle, FaReceipt, FaCalendarAlt } from "react-icons/fa"
import { AiOutlineLoading3Quarters } from "react-icons/ai"

// Custom Loading Spinner Component
const LoadingSpinner = ({ theme }) => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-4">
      <AiOutlineLoading3Quarters
        className={`h-8 w-8 animate-spin ${theme === "dark" ? "text-orange-400" : "text-orange-500"}`}
      />
      <p className={`text-base font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
        Loading your orders...
      </p>
    </div>
  </div>
)

// Status Badge Component
const StatusBadge = ({ status, theme }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case "Pending":
        return {
          icon: FaClock,
          bgColor: theme === "dark" ? "bg-yellow-900/30 border-yellow-700" : "bg-yellow-50 border-yellow-200",
          textColor: theme === "dark" ? "text-yellow-400" : "text-yellow-700",
          iconColor: theme === "dark" ? "text-yellow-400" : "text-yellow-500",
        }
      case "In-Delivery":
        return {
          icon: FaTruck,
          bgColor: theme === "dark" ? "bg-blue-900/30 border-blue-700" : "bg-blue-50 border-blue-200",
          textColor: theme === "dark" ? "text-blue-400" : "text-blue-700",
          iconColor: theme === "dark" ? "text-blue-400" : "text-blue-500",
        }
      case "Completed":
        return {
          icon: FaCheckCircle,
          bgColor: theme === "dark" ? "bg-green-900/30 border-green-700" : "bg-green-50 border-green-200",
          textColor: theme === "dark" ? "text-green-400" : "text-green-700",
          iconColor: theme === "dark" ? "text-green-400" : "text-green-500",
        }
      default:
        return {
          icon: FaClock,
          bgColor: theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-gray-50 border-gray-200",
          textColor: theme === "dark" ? "text-gray-400" : "text-gray-600",
          iconColor: theme === "dark" ? "text-gray-400" : "text-gray-500",
        }
    }
  }

  const config = getStatusConfig(status)
  const Icon = config.icon

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${config.bgColor}`}>
      <Icon className={`h-4 w-4 ${config.iconColor}`} />
      <span className={`text-sm font-semibold ${config.textColor}`}>{status}</span>
    </div>
  )
}

// Order Card Component
const OrderCard = ({ order, theme }) => {
  const foodItems = JSON.parse(order.foodItems)
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <div
      className={`rounded-xl border p-6 transition-all duration-200 hover:shadow-lg ${
        theme === "dark"
          ? "bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 hover:border-gray-600"
          : "bg-white border-gray-200 hover:shadow-orange-500/10 hover:border-orange-200"
      }`}
    >
      {/* Order Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              theme === "dark" ? "bg-orange-900/30" : "bg-orange-100"
            }`}
          >
            <FaReceipt className={`h-4 w-4 ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              Order #{order.id}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <FaCalendarAlt className={`h-3 w-3 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`} />
              <span className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>{orderDate}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={order.status} theme={theme} />
      </div>

      {/* Order Details */}
      <div className="space-y-4">
        {/* Total Amount */}
        <div className="flex items-center justify-between">
          <span className={`text-base font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
            Total Amount:
          </span>
          <span className={`text-xl font-bold ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`}>
            ৳{Number.parseFloat(order.totalAmount).toFixed(2)}
          </span>
        </div>

        {/* Food Items */}
        <div>
          <h4 className={`text-base font-semibold mb-2 ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
            Items Ordered:
          </h4>
          <div className="space-y-2">
            {foodItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between rounded-lg p-3 ${
                  theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                }`}
              >
                <span className={`text-sm font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                  {item.name}
                </span>
                <span className={`text-sm font-semibold ${theme === "dark" ? "text-orange-400" : "text-orange-600"}`}>
                  x{item.sliderQuantity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Empty State Component
const EmptyState = ({ theme }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
    <div
      className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
        theme === "dark" ? "bg-gray-800" : "bg-gray-100"
      }`}
    >
      <FaReceipt className={`h-8 w-8 ${theme === "dark" ? "text-gray-600" : "text-gray-400"}`} />
    </div>
    <h3 className={`text-xl font-semibold mb-2 ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
      No Orders Found
    </h3>
    <p className={`text-base ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
      You haven't placed any orders yet. Start exploring our delicious menu!
    </p>
  </div>
)

function OrderStatus({ theme = "light" }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:12005/api/orders", {
          withCredentials: true,
        })
        setOrders(response.data)
      } catch (error) {
        toast.error("Failed to fetch orders.")
        console.error("Error fetching orders:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <div className={`min-h-screen transition-colors duration-200 ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="mx-auto max-w-4xl px-4 py-8">
          <LoadingSpinner theme={theme} />
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            Your Order Status
          </h1>
          <p className={`text-base ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
            Track your orders and see their current status
          </p>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <EmptyState theme={theme} />
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} theme={theme} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderStatus
