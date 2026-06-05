"use client"

import { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import {
  FiPlusCircle,
  FiUsers,
  FiUser,
  FiLogOut,
  FiMoon,
  FiSun,
  FiEdit,
  FiTrash2,
  FiShield,
  FiSearch,
  FiTrendingUp,
  FiDollarSign,
  FiPackage,
  FiActivity,
  FiGrid,
  FiList,
  FiX,
} from "react-icons/fi"
import { MdOutlineDashboardCustomize, MdOutlineFoodBank } from "react-icons/md"
import {
  fetchAllFoodItems,
  addFoodItem,
  deleteFoodItem,
  updateFoodItem,
  fetchAllUsers,
  editUser,
  deleteUser,
  getFoodItemsCount,
} from "../services/Api"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { Button } from "flowbite-react"
import { motion, AnimatePresence } from "framer-motion"

// Loading Skeleton Component
const LoadingSkeleton = ({ type = "card" }) => {
  if (type === "card") {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg animate-pulse">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/6"></div>
      </div>
    </div>
  )
}

// Stats Card Component
const StatsCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-gradient-to-r ${color} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-white/80 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
        {trend && (
          <div className="flex items-center mt-2">
            <FiTrendingUp className="w-4 h-4 mr-1" />
            <span className="text-sm">{trend}</span>
          </div>
        )}
      </div>
      <Icon className="w-8 h-8 text-white/80" />
    </div>
  </motion.div>
)

export default function AdminPanel() {
  const { currentUser } = useSelector((state) => state.user)
  const dispatch = useDispatch()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [foodItems, setFoodItems] = useState([])
  const [users, setUsers] = useState([])
  const [foodItemsCount, setFoodItemsCount] = useState(0)
  const [newFoodItem, setNewFoodItem] = useState({ name: "", category: "", price: "", image: null })
  const [editingFoodItem, setEditingFoodItem] = useState(null)
  const [editingUser, setEditingUser] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState("grid") // 'grid' or 'list'

  useEffect(() => {
    const authenticateUser = async () => {
      if (currentUser && currentUser.isAdmin) {
        setIsAuthenticated(true)
        await Promise.all([loadFoodItems(), loadUsers(), loadFoodItemsCount()])
        setIsInitialLoading(false)
      } else if (currentUser) {
        navigate("/")
      } else {
        navigate("/sign-in")
      }
    }

    authenticateUser()
  }, [currentUser, navigate])

  const loadFoodItems = async () => {
    try {
      const data = await fetchAllFoodItems()
      setFoodItems(data)
    } catch (error) {
      console.error("Error fetching food items", error)
      toast.error("Failed to load food items")
    }
  }

  const loadUsers = async () => {
    try {
      const data = await fetchAllUsers()
      setUsers(data)
    } catch (error) {
      console.error("Error fetching users", error)
      toast.error("Failed to load users")
    }
  }

  const loadFoodItemsCount = async () => {
    try {
      const countData = await getFoodItemsCount()
      if (countData && typeof countData.count === "number") {
        setFoodItemsCount(countData.count)
      } else {
        setFoodItemsCount(0)
      }
    } catch (error) {
      console.error("Error fetching food items count", error)
      setFoodItemsCount(0)
    }
  }

  const handleAddFood = async () => {
    if (!newFoodItem.name || !newFoodItem.category || !newFoodItem.price) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)
    try {
      await addFoodItem(newFoodItem)
      toast.success("Food item added successfully!")
      loadFoodItems()
      loadFoodItemsCount()
      setNewFoodItem({ name: "", category: "", price: "", image: null })
    } catch (error) {
      console.error("Error adding food item", error)
      toast.error("Failed to add food item.")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateFood = async () => {
    if (!editingFoodItem) return
    setLoading(true)

    try {
      const updatedFoodItem = {
        ...editingFoodItem,
        image: editingFoodItem.image || foodItems.find((item) => item.id === editingFoodItem.id)?.imageUrl,
      }

      await updateFoodItem(editingFoodItem.id, updatedFoodItem)
      toast.success("Food item updated successfully!")
      loadFoodItems()
      setEditingFoodItem(null)
    } catch (error) {
      console.error("Error updating food item", error)
      toast.error("Failed to update food item.")
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteFood = async (id) => {
    if (window.confirm("Are you sure you want to delete this food item?")) {
      try {
        await deleteFoodItem(id)
        toast.success("Food item deleted successfully!")
        loadFoodItems()
        loadFoodItemsCount()
      } catch (error) {
        console.error("Error deleting food item", error)
        toast.error("Failed to delete food item.")
      }
    }
  }

  const handleUpdateUser = async () => {
    if (!editingUser) return
    setLoading(true)

    try {
      await editUser(editingUser.id, editingUser)
      toast.success("User updated successfully!")
      loadUsers()
      setEditingUser(null)
    } catch (error) {
      console.error("Error updating user", error)
      toast.error("Failed to update user.")
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id)
        toast.success("User deleted successfully!")
        loadUsers()
      } catch (error) {
        console.error("Error deleting user", error)
        toast.error("Failed to delete user.")
      }
    }
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle("dark")
  }

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" })
    navigate("/sign-in")
  }

  const filteredFoodItems = foodItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || item.category.toLowerCase() === filterCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: MdOutlineDashboardCustomize },
    { id: "add", label: "Add Food Item", icon: FiPlusCircle },
    { id: "food", label: "Manage Food Items", icon: MdOutlineFoodBank },
    { id: "users", label: "Manage Users", icon: FiUsers },
    { id: "profile", label: "Profile", icon: FiUser },
  ]

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300">Authenticating...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex pt-20 ${isDarkMode ? "dark" : ""}`}
    >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme={isDarkMode ? "dark" : "light"}
        toastClassName="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border border-white/20 dark:border-gray-700/20 shadow-xl"
      />

      {/* Enhanced Sidebar */}
      <div className="w-64 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
              <FiShield className="text-white text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Panel</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Management Dashboard</p>
            </div>
          </div>

          <nav className="space-y-2">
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

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={toggleDarkMode}
              className="flex items-center w-full p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-xl transition-all duration-300"
            >
              {isDarkMode ? <FiSun className="mr-3" /> : <FiMoon className="mr-3" />}
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center w-full p-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-300 mt-2"
            >
              <FiLogOut className="mr-3" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {sidebarItems.find((item) => item.id === activeTab)?.label}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back, {currentUser?.username}</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Online</span>
              </div>
            </div>
          </div>

          {/* Content based on active tab */}
          <AnimatePresence mode="wait">
            {isInitialLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <LoadingSkeleton />
                <LoadingSkeleton />
                <LoadingSkeleton />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === "dashboard" && (
                  <div className="space-y-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <StatsCard
                        title="Total Food Items"
                        value={foodItemsCount}
                        icon={FiPackage}
                        color="from-orange-500 to-red-500"
                        trend="+12% this month"
                      />
                      <StatsCard
                        title="Total Users"
                        value={users.length}
                        icon={FiUsers}
                        color="from-amber-500 to-orange-500"
                        trend="+8% this month"
                      />
                      <StatsCard
                        title="Revenue"
                        value="$12,345"
                        icon={FiDollarSign}
                        color="from-orange-600 to-red-600"
                        trend="+15% this month"
                      />
                      <StatsCard
                        title="Orders"
                        value="1,234"
                        icon={FiActivity}
                        color="from-yellow-500 to-orange-500"
                        trend="+23% this month"
                      />
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Recent Activity</h3>
                      <div className="space-y-4">
                        {foodItems.slice(0, 5).map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                          >
                            <img
                              src={item.imageUrl || "/placeholder.svg?height=40&width=40"}
                              alt={item.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                            </div>
                            <span className="text-lg font-bold text-green-600">${item.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "add" && (
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6">
                    <div className="max-w-2xl mx-auto">
                      <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                          <FiPlusCircle className="text-white text-xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Add New Food Item</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          Fill in the details to add a new food item to your menu
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Food Name
                            </label>
                            <input
                              type="text"
                              placeholder="Enter food name"
                              value={newFoodItem.name}
                              onChange={(e) => setNewFoodItem({ ...newFoodItem, name: e.target.value })}
                              className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white transition-all duration-300"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Category
                            </label>
                            <input
                              type="text"
                              placeholder="Enter food category"
                              value={newFoodItem.category}
                              onChange={(e) => setNewFoodItem({ ...newFoodItem, category: e.target.value })}
                              className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white transition-all duration-300"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Price (৳)
                          </label>
                          <input
                            type="number"
                            placeholder="Enter price"
                            value={newFoodItem.price}
                            onChange={(e) => setNewFoodItem({ ...newFoodItem, price: e.target.value })}
                            className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white transition-all duration-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Image
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files[0]
                              setNewFoodItem({ ...newFoodItem, image: file })
                            }}
                            className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white transition-all duration-300"
                          />

                          {/* Image Preview */}
                          {newFoodItem.image && (
                            <div className="mt-3">
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Image Preview:</p>
                              <div className="relative w-32 h-32 mx-auto">
                                <img
                                  src={URL.createObjectURL(newFoodItem.image) || "/placeholder.svg"}
                                  alt="Preview"
                                  className="w-full h-full object-cover rounded-lg shadow-lg"
                                />
                                <button
                                  type="button"
                                  onClick={() => setNewFoodItem({ ...newFoodItem, image: null })}
                                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                                >
                                  <FiX className="text-xs" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={handleAddFood}
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Adding...
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <FiPlusCircle className="mr-2" />
                              Add Food Item
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "food" && (
                  <div className="space-y-6">
                    {/* Search, Filter and View Toggle */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6">
                      <div className="flex flex-col lg:flex-row gap-4">
                        <div className="flex-1 relative">
                          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search food items..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white"
                          />
                        </div>

                        <select
                          value={filterCategory}
                          onChange={(e) => setFilterCategory(e.target.value)}
                          className="px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white"
                        >
                          <option value="all">All Categories</option>
                          {[...new Set(foodItems.map((item) => item.category))].map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>

                        {/* View Toggle */}
                        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
                          <button
                            onClick={() => setViewMode("grid")}
                            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                              viewMode === "grid"
                                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md"
                                : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                            }`}
                          >
                            <FiGrid className="mr-2" />
                            Grid
                          </button>
                          <button
                            onClick={() => setViewMode("list")}
                            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                              viewMode === "list"
                                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md"
                                : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                            }`}
                          >
                            <FiList className="mr-2" />
                            List
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Food Items Display */}
                    <div
                      className={
                        viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"
                      }
                    >
                      {filteredFoodItems.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                        >
                          {editingFoodItem && editingFoodItem.id === item.id ? (
                            <div className="p-6 space-y-4">
                              <input
                                type="text"
                                value={editingFoodItem.name}
                                onChange={(e) => setEditingFoodItem({ ...editingFoodItem, name: e.target.value })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <input
                                type="text"
                                value={editingFoodItem.category}
                                onChange={(e) => setEditingFoodItem({ ...editingFoodItem, category: e.target.value })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <input
                                type="number"
                                value={editingFoodItem.price}
                                onChange={(e) => setEditingFoodItem({ ...editingFoodItem, price: e.target.value })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <input
                                type="file"
                                onChange={(e) => setEditingFoodItem({ ...editingFoodItem, image: e.target.files[0] })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <div className="flex space-x-2">
                                <Button
                                  onClick={handleUpdateFood}
                                  disabled={loading}
                                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                                >
                                  {loading ? "Updating..." : "Update"}
                                </Button>
                                <Button
                                  onClick={() => setEditingFoodItem(null)}
                                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="relative">
                                <img
                                  src={item.imageUrl || "/placeholder.svg?height=200&width=300"}
                                  alt={item.name}
                                  className="w-full h-48 object-cover"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-1 rounded-full">
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                    ${item.price}
                                  </span>
                                </div>
                              </div>
                              <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                                      {item.name}
                                    </h4>
                                    <p className="text-gray-600 dark:text-gray-400">{item.category}</p>
                                  </div>
                                  <div className="flex space-x-2">
                                    <button
                                      onClick={() => setEditingFoodItem(item)}
                                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                    >
                                      <FiEdit />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteFood(item.id)}
                                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                    >
                                      <FiTrash2 />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "users" && (
                  <div className="space-y-6">
                    {/* Search */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6">
                      <div className="relative">
                        <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Users Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredUsers.map((user) => (
                        <motion.div
                          key={user.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-6 hover:shadow-2xl transition-all duration-300"
                        >
                          {editingUser && editingUser.id === user.id ? (
                            <div className="space-y-4">
                              <input
                                type="text"
                                value={editingUser.username}
                                onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <input
                                type="email"
                                value={editingUser.email}
                                onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                                className="w-full p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                              />
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={!!editingUser.isAdmin}
                                  onChange={(e) => setEditingUser({ ...editingUser, isAdmin: e.target.checked })}
                                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-gray-900 dark:text-white">Admin privileges</span>
                              </label>
                              <div className="flex space-x-2">
                                <Button
                                  onClick={handleUpdateUser}
                                  disabled={loading}
                                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                                >
                                  {loading ? "Updating..." : "Update"}
                                </Button>
                                <Button
                                  onClick={() => setEditingUser(null)}
                                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white"
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="flex items-center space-x-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                                  <FiUser className="text-white text-xl" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">{user.username}</h4>
                                    {user.isAdmin && (
                                      <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs rounded-full font-semibold">
                                        Admin
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => setEditingUser(user)}
                                  className="flex-1 flex items-center justify-center p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                >
                                  <FiEdit className="mr-1" />
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(user.id)}
                                  className="flex-1 flex items-center justify-center p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                  <FiTrash2 className="mr-1" />
                                  Delete
                                </button>
                              </div>
                            </>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "profile" && (
                  <div className="max-w-2xl mx-auto">
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl p-8 text-center">
                      <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FiShield className="text-white text-3xl" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Admin Profile</h3>
                      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">{currentUser.username}</p>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">Administrator</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                          <p className="text-lg font-semibold text-green-600">Active</p>
                        </div>
                      </div>

                      <Button
                        onClick={handleLogout}
                        className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <FiLogOut className="mr-2" />
                        Logout
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
