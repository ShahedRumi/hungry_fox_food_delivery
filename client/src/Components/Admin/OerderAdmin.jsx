"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import {
  FiTrash2,
  FiSearch,
  FiDownload,
  FiRefreshCw,
  FiPackage,
  FiClock,
  FiCheckCircle,
  FiTruck,
  FiEye,
  FiTrendingUp,
  FiDollarSign,
  FiX,
  FiCalendar,
  FiUser,
  FiMapPin,
  FiPhone,
} from "react-icons/fi"
import "react-toastify/dist/ReactToastify.css"

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-4">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        </div>
        <div className="w-20 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
      </div>
    </div>
  </div>
)

// Stats Card Component
const StatsCard = ({ title, value, icon: Icon, gradient, change }) => (
  <div
    className={`bg-gradient-to-r ${gradient} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-white/80 text-sm font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold mb-2">{value}</p>
        {change && (
          <div className="flex items-center">
            <FiTrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">{change}</span>
          </div>
        )}
      </div>
      <div className="bg-white/20 p-3 rounded-lg">
        <Icon className="w-8 h-8" />
      </div>
    </div>
  </div>
)

// Order Status Badge Component
const OrderStatusBadge = ({ status }) => {
  const statusConfig = {
    Pending: {
      color:
        "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-700",
      icon: FiClock,
    },
    "In-Delivery": {
      color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-700",
      icon: FiTruck,
    },
    Completed: {
      color:
        "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700",
      icon: FiCheckCircle,
    },
  }

  const config = statusConfig[status] || statusConfig["Pending"]
  const Icon = config.icon

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold border ${config.color}`}>
      <Icon className="w-4 h-4 mr-1.5" />
      {status}
    </span>
  )
}

// Order Card Component for Mobile
const OrderCard = ({ order, onStatusUpdate, onDelete, onViewDetails }) => (
  <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-300">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
          <FiPackage className="text-white text-lg" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white">Order #{order.id}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <OrderStatusBadge status={order.status} />
    </div>

    <div className="space-y-3 mb-4">
      <div className="flex items-center gap-2 text-sm">
        <FiUser className="text-gray-400" />
        <span className="text-gray-900 dark:text-white font-medium">{order.customerName}</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <FiPhone className="text-gray-400" />
        <span className="text-gray-600 dark:text-gray-300">{order.phone}</span>
      </div>
      <div className="flex items-start gap-2 text-sm">
        <FiMapPin className="text-gray-400 mt-0.5" />
        <span className="text-gray-600 dark:text-gray-300 line-clamp-2">{order.address}</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <FiDollarSign className="text-gray-400" />
        <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
          ৳{Number.parseFloat(order.totalAmount || 0).toFixed(2)}
        </span>
      </div>
    </div>

    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
      <select
        value={order.status}
        onChange={(e) => onStatusUpdate(order.id, e.target.value)}
        className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
      >
        <option value="Pending">Pending</option>
        <option value="In-Delivery">In-Delivery</option>
        <option value="Completed">Completed</option>
      </select>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewDetails(order)}
          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
          title="View Details"
        >
          <FiEye className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(order.id)}
          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          title="Delete Order"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
)

function OrderAdmin() {
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [viewMode, setViewMode] = useState("table") // "table" or "cards"

  // Fetch orders for admin
  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await axios.get("http://localhost:12005/api/orders/all", {
        withCredentials: true,
      })
      setOrders(response.data)
      setLoading(false)
    } catch (error) {
      toast.error("Failed to fetch orders")
      setLoading(false)
    }
  }

  const refreshOrders = async () => {
    setRefreshing(true)
    await fetchOrders()
    setRefreshing(false)
    toast.success("Orders refreshed successfully!")
  }

  // Filter orders based on selected status or search query
  useEffect(() => {
    filterOrders(selectedStatus)
  }, [orders, selectedStatus, searchQuery])

  const filterOrders = (status) => {
    let filtered = orders

    if (status !== "All") {
      filtered = orders.filter((order) => order.status === status)
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (order) =>
          order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.id.toString().includes(searchQuery),
      )
    }

    setFilteredOrders(filtered)
  }

  // Handle status update
  const handleStatusUpdate = async (orderId, status) => {
    try {
      const response = await axios.put(
        `http://localhost:12005/api/orders/${orderId}/status`,
        { status },
        { withCredentials: true },
      )
      if (response.status === 200) {
        toast.success("Order status updated successfully!")
        setOrders((prevOrders) => prevOrders.map((order) => (order.id === orderId ? { ...order, status } : order)))
      }
    } catch (error) {
      toast.error("Failed to update status")
    }
  }

  // Handle delete order
  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        const response = await axios.delete(`http://localhost:12005/api/orders/${orderId}`, {
          withCredentials: true,
        })
        if (response.status === 200) {
          toast.success("Order deleted successfully")
          setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId))
        }
      } catch (error) {
        toast.error("Failed to delete order")
      }
    }
  }

  // Calculate stats
  const totalOrders = orders.length
  const pendingOrders = orders.filter((order) => order.status === "Pending").length
  const completedOrders = orders.filter((order) => order.status === "Completed").length
  const totalRevenue = orders.reduce((sum, order) => sum + Number.parseFloat(order.totalAmount || 0), 0)

  const statusButtons = [
    { status: "All", icon: FiPackage, count: totalOrders },
    { status: "Pending", icon: FiClock, count: pendingOrders },
    { status: "In-Delivery", icon: FiTruck, count: orders.filter((order) => order.status === "In-Delivery").length },
    { status: "Completed", icon: FiCheckCircle, count: completedOrders },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        className="mt-20"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Order Management</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Monitor and manage all customer orders</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={refreshOrders}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm text-gray-700 dark:text-gray-300"
              >
                <FiRefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
                <FiDownload className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Orders"
              value={totalOrders}
              icon={FiPackage}
              gradient="from-blue-500 to-blue-600"
              change="+12% this month"
            />
            <StatsCard
              title="Pending Orders"
              value={pendingOrders}
              icon={FiClock}
              gradient="from-yellow-500 to-yellow-600"
              change="+5% this week"
            />
            <StatsCard
              title="Completed Orders"
              value={completedOrders}
              icon={FiCheckCircle}
              gradient="from-green-500 to-green-600"
              change="+18% this month"
            />
            <StatsCard
              title="Total Revenue"
              value={`৳${totalRevenue.toFixed(2)}`}
              icon={FiDollarSign}
              gradient="from-orange-500 to-red-500"
              change="+23% this month"
            />
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Status Filter Buttons */}
            <div className="flex flex-wrap gap-3">
              {statusButtons.map(({ status, icon: Icon, count }) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedStatus === status
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {status}
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      selectedStatus === status
                        ? "bg-white/20"
                        : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order ID, Customer, Phone, or Address..."
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white transition-all duration-300"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode("table")}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === "table"
                    ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode("cards")}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === "cards"
                    ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                Cards
              </button>
            </div>
          </div>
        </div>

        {/* Orders Display */}
        <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-6 space-y-4">
              {[...Array(5)].map((_, index) => (
                <LoadingSkeleton key={index} />
              ))}
            </div>
          ) : viewMode === "cards" ? (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onStatusUpdate={handleStatusUpdate}
                    onDelete={handleDeleteOrder}
                    onViewDetails={setSelectedOrder}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gradient-to-r from-orange-500 to-red-500">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Order ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Customer</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Total</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Address</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                            <FiPackage className="text-white w-5 h-5" />
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">#{order.id}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{order.customerName}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
                          ৳{Number.parseFloat(order.totalAmount || 0).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900 dark:text-white max-w-xs truncate" title={order.address}>
                          {order.address}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900 dark:text-white">{order.phone}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2">
                          <OrderStatusBadge status={order.status} />
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                            className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In-Delivery">In-Delivery</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <FiEye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Delete Order"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredOrders.length === 0 && !loading && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiPackage className="text-4xl text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No orders found</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                {searchQuery || selectedStatus !== "All"
                  ? "Try adjusting your search or filter criteria to find what you're looking for."
                  : "No orders have been placed yet. Orders will appear here once customers start placing them."}
              </p>
            </div>
          )}
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Order Details #{selectedOrder.id}
                  </h3>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Customer Information */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                    <h4 className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white mb-4">
                      <FiUser className="w-5 h-5 text-orange-500" />
                      Customer Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <FiUser className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{selectedOrder.customerName}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <FiPhone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{selectedOrder.phone}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <FiMapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-300">{selectedOrder.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Information */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                    <h4 className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white mb-4">
                      <FiPackage className="w-5 h-5 text-orange-500" />
                      Order Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <FiDollarSign className="w-4 h-4 text-gray-400" />
                        <span className="text-xl font-bold text-orange-600 dark:text-orange-400">
                          ৳{Number.parseFloat(selectedOrder.totalAmount || 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <FiCalendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {new Date(selectedOrder.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <FiClock className="w-4 h-4 text-gray-400" />
                        <OrderStatusBadge status={selectedOrder.status} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Food Items */}
                {selectedOrder.foodItems && (
                  <div className="mt-8">
                    <h4 className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white mb-4">
                      <FiPackage className="w-5 h-5 text-orange-500" />
                      Ordered Items
                    </h4>
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                      <div className="space-y-3">
                        {JSON.parse(selectedOrder.foodItems).map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-600 last:border-b-0"
                          >
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                Quantity: {item.sliderQuantity}
                              </p>
                            </div>
                            <span className="font-semibold text-orange-600 dark:text-orange-400">
                              ৳{(item.price * item.sliderQuantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderAdmin
