"use client"

import { useState, useEffect } from "react"
import { FiShoppingCart, FiStar, FiEye, FiFilter } from "react-icons/fi"
import { Badge } from "flowbite-react"
import { fetchAllFoodItems } from "../services/Api"
import { useDispatch, useSelector } from "react-redux"
import { addItem } from "../../Redux/CartSlice/cartSlice"
import { ToastContainer, toast } from "react-toastify"
import { motion } from "framer-motion"
import "react-toastify/dist/ReactToastify.css"
import { MdRestaurantMenu } from "react-icons/md"

function FoodList() {
  const [foods, setFoods] = useState([])
  const [filteredFoods, setFilteredFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState("")
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const data = await fetchAllFoodItems()
        const foodsWithRatings = data.map((food) => ({
          ...food,
          rating: (Math.random() * (5 - 4) + 4).toFixed(1),
        }))
        setFoods(foodsWithRatings)
        setFilteredFoods(foodsWithRatings)
        setLoading(false)
      } catch (err) {
        setError("Failed to load food items. Please try again later.")
        setLoading(false)
      }
    }

    loadFoods()
  }, [])

  const handleAddItem = (food) => {
    const existingItem = cartItems.find((item) => item.id === food.id)
    if (existingItem) {
      toast.info(`"${food.name}" is already in your cart!`, { autoClose: 2000 })
    } else {
      dispatch(addItem(food))
      toast.success(`Added "${food.name}" to your cart!`, { autoClose: 2000 })
    }
  }

  const handleFilterChange = (e) => {
    const selectedFilter = e.target.value
    setFilter(selectedFilter)

    const sortedFoods = [...foods]
    if (selectedFilter === "price-low-high") {
      sortedFoods.sort((a, b) => a.price - b.price)
    } else if (selectedFilter === "price-high-low") {
      sortedFoods.sort((a, b) => b.price - a.price)
    } else if (selectedFilter === "name") {
      sortedFoods.sort((a, b) => a.name.localeCompare(b.name))
    } else if (selectedFilter === "category") {
      sortedFoods.sort((a, b) => a.category.localeCompare(b.category))
    }

    setFilteredFoods(sortedFoods)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex justify-center items-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "linear" }}
            className="relative mb-8"
          >
            <div className="w-20 h-20 border-4 border-amber-200 dark:border-amber-600 border-t-amber-500 dark:border-t-amber-400 rounded-full"></div>
            <MdRestaurantMenu className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl text-amber-600 dark:text-amber-400" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-semibold bg-gradient-to-r from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent"
          >
            Preparing our exquisite menu...
          </motion.p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex justify-center items-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-6 mx-auto">
            <MdRestaurantMenu className="text-3xl text-red-500 dark:text-red-400" />
          </div>
          <div className="text-xl text-red-600 dark:text-red-400 font-medium max-w-md">{error}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          toastClassName="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border border-white/20 dark:border-gray-700/20 shadow-xl"
        />

        {/* Premium Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-amber-500/10 to-orange-500/10 dark:from-amber-400/20 dark:to-orange-400/20 rounded-full mb-8 backdrop-blur-sm border border-amber-200/50 dark:border-amber-600/30"
          >
            <MdRestaurantMenu className="text-amber-600 dark:text-amber-400 mr-2 text-lg" />
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
              Premium Collection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
          >
            <span className="block bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
              Our Exquisite
            </span>
            <motion.span
              className="block bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 dark:from-amber-400 dark:via-orange-400 dark:to-amber-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              Menu
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Discover our carefully curated selection of premium dishes, crafted with the finest ingredients and culinary
            expertise.
          </motion.p>
        </div>

        {/* Enhanced Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6"
        >
          <div className="flex items-center space-x-4">
            <div className="inline-flex items-center px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full border border-slate-200/50 dark:border-gray-700/50 shadow-lg">
              <MdRestaurantMenu className="text-amber-600 dark:text-amber-400 mr-2" />
              <span className="font-semibold text-slate-700 dark:text-gray-300">
                {filteredFoods.length} Premium Dishes
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-6 py-3 border border-slate-200/50 dark:border-gray-700/50 shadow-lg">
            <FiFilter className="text-xl text-amber-600 dark:text-amber-400" />
            <select
              className="bg-transparent border-none outline-none text-slate-700 dark:text-gray-300 font-medium cursor-pointer"
              value={filter}
              onChange={handleFilterChange}
            >
              <option value="" className="bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300">
                Sort by
              </option>
              <option value="price-low-high" className="bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300">
                Price: Low to High
              </option>
              <option value="price-high-low" className="bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300">
                Price: High to Low
              </option>
              <option value="name" className="bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300">
                Name
              </option>
              <option value="category" className="bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300">
                Category
              </option>
            </select>
          </div>
        </motion.div>

        {/* Premium Food Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {filteredFoods.map((food, index) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 border border-white/20 dark:border-gray-700/30"
            >
              <div className="relative overflow-hidden">
                <img
                  src={food.imageUrl || "/placeholder.svg?height=200&width=200"}
                  alt={food.name}
                  className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Premium Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                {/* View Details Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="flex items-center px-4 py-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-slate-900 dark:text-white rounded-full font-semibold hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-lg">
                    <FiEye className="mr-2" />
                    View Details
                  </button>
                </div>

                {/* Premium Rating Badge */}
                <div className="absolute top-3 right-3">
                  <Badge
                    color="warning"
                    className="bg-gradient-to-r from-amber-400 to-orange-400 dark:from-amber-500 dark:to-orange-500 text-white font-semibold shadow-lg backdrop-blur-sm border-0"
                  >
                    <FiStar className="inline-block mr-1 fill-current" />
                    {food.rating}
                  </Badge>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3">
                  <Badge
                    color="success"
                    className="bg-white/90 dark:bg-gray-800/90 text-slate-700 dark:text-gray-300 font-medium shadow-md backdrop-blur-sm border-0"
                  >
                    {food.category}
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <h5 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {food.name}
                </h5>

                <div className="flex justify-between items-center mb-6">
                  <div className="text-3xl font-bold">
                    <span className="text-lg text-slate-500 dark:text-gray-400">&#2547;</span>
                    <span className="bg-gradient-to-r from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
                      {food.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleAddItem(food)}
                  className="w-full flex items-center justify-center bg-gradient-to-r from-amber-600 to-orange-500 dark:from-amber-500 dark:to-orange-400 hover:from-amber-700 hover:to-orange-600 dark:hover:from-amber-600 dark:hover:to-orange-500 text-white font-semibold rounded-xl py-3 px-4 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <FiShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredFoods.length === 0 && !loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="w-24 h-24 bg-slate-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <MdRestaurantMenu className="text-4xl text-slate-400 dark:text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-600 dark:text-gray-400 mb-3">No dishes found</h3>
            <p className="text-slate-500 dark:text-gray-500 text-lg">
              Try adjusting your filters to discover more delicious options.
            </p>
          </motion.div>
        )}

        {/* Floating Cart Summary */}
        {cartItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <div className="bg-gradient-to-r from-amber-600 to-orange-500 dark:from-amber-500 dark:to-orange-400 text-white px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/20 dark:border-gray-700/20">
              <div className="flex items-center space-x-4">
                <FiShoppingCart className="text-xl" />
                <div>
                  <div className="font-semibold">{cartItems.length} items in cart</div>
                  <div className="text-sm opacity-90">
                    &#2547;{cartItems.reduce((total, item) => total + item.price, 0).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default FoodList
