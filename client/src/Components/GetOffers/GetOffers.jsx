"use client"

import { useState, useEffect, useCallback, memo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSelector } from "react-redux"
import { FaPercent, FaUtensils, FaIceCream, FaWineGlass, FaCrown, FaClock, FaTicketAlt, FaFire } from "react-icons/fa"
import { FiGift, FiTrendingUp, FiStar, FiShoppingCart, FiTag, FiHeart } from "react-icons/fi"
import { Badge, Button } from "flowbite-react"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

// Optimized Image Component with lazy loading
const OptimizedImage = memo(({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isError, setIsError] = useState(false)

  const handleLoad = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const handleError = useCallback(() => {
    setIsError(true)
    setIsLoaded(true)
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={isError ? "/placeholder.svg?height=200&width=300" : src}
        alt={alt}
        className={`transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
        onLoad={handleLoad}
        onError={handleError}
        loading="lazy"
        {...props}
      />
    </div>
  )
})

// Memoized Flash Sale Item Component
const FlashSaleItem = memo(({ item, index, onLike, likedItems }) => {
  const discountedPrice = (item.originalPrice - (item.originalPrice * item.discount) / 100).toFixed(2)

  const formatTime = useCallback((seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-orange-100/50 dark:border-gray-700/50"
    >
      <div className="relative">
        <OptimizedImage src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover" />

        {/* Badges */}
        <div className="absolute top-3 left-3">
          <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold border-0 shadow-lg">
            <FiTag className="mr-1" />
            {item.discount}% OFF
          </Badge>
        </div>

        <div className="absolute top-3 right-3">
          <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            <FaClock className="inline mr-1 text-orange-400" />
            {formatTime(item.timeRemaining)}
          </div>
        </div>

        <button
          onClick={() => onLike(item.id)}
          className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <FiHeart
            className={`${likedItems.has(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"} transition-colors`}
          />
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full text-sm font-medium">
            {item.category}
          </span>
          <div className="flex items-center text-sm text-gray-500">
            <FiTrendingUp className="mr-1 text-orange-500" />
            {item.soldCount} sold
          </div>
        </div>

        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">{item.name}</h3>

        <div className="flex items-center mb-3">
          <div className="flex text-orange-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={`w-4 h-4 ${i < Math.floor(item.rating) ? "fill-current" : ""}`} />
            ))}
          </div>
          <span className="text-sm text-gray-500">({item.rating})</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <span className="text-lg text-gray-400 line-through mr-2">₹{item.originalPrice}</span>
            <span className="text-xl font-bold text-green-600">₹{discountedPrice}</span>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 border-0 shadow-lg transition-all duration-300">
          <FiShoppingCart className="mr-2" />
          Add to Cart
        </Button>
      </div>
    </motion.div>
  )
})

// Memoized Category Item Component
const CategoryItem = memo(({ category, index }) => {
  const Icon = category.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-orange-100/50 dark:border-gray-700/50"
    >
      <div className="relative h-40 overflow-hidden">
        <OptimizedImage src={category.imageUrl} alt={category.name} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80`}></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="text-white text-4xl drop-shadow-lg" />
        </div>

        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-bold">
          {category.discount}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{category.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{category.description}</p>

        <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-0 shadow-lg transition-all duration-300">
          View Offers
        </Button>
      </div>
    </motion.div>
  )
})

export default function OffersDeals() {
  const { currentUser } = useSelector((state) => state.user)
  const [token, setToken] = useState(null)
  const [lastTokenDate, setLastTokenDate] = useState(null)
  const [isCollecting, setIsCollecting] = useState(false)
  const [likedItems, setLikedItems] = useState(new Set())
  const [activeTab, setActiveTab] = useState("flash-deals")

  // Optimized images with smaller sizes
  const [flashSaleItems, setFlashSaleItems] = useState([
    {
      id: 1,
      name: "Spicy Chicken Burger",
      imageUrl:
        "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 20,
      originalPrice: 500,
      category: "Burger",
      timeRemaining: 81323,
      rating: 4.8,
      soldCount: 156,
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      imageUrl:
        "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 30,
      originalPrice: 700,
      category: "Pizza",
      timeRemaining: 17110,
      rating: 4.9,
      soldCount: 203,
    },
    {
      id: 3,
      name: "Vegan Salad Bowl",
      imageUrl:
        "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 15,
      originalPrice: 400,
      category: "Salad",
      timeRemaining: 54359,
      rating: 4.7,
      soldCount: 89,
    },
    {
      id: 4,
      name: "Grilled Chicken Steak",
      imageUrl:
        "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 25,
      originalPrice: 850,
      category: "Main Course",
      timeRemaining: 45230,
      rating: 4.9,
      soldCount: 134,
    },
    {
      id: 5,
      name: "Chocolate Lava Cake",
      imageUrl:
        "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 18,
      originalPrice: 350,
      category: "Dessert",
      timeRemaining: 62145,
      rating: 4.6,
      soldCount: 98,
    },
    {
      id: 6,
      name: "Fresh Orange Juice",
      imageUrl: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      discount: 12,
      originalPrice: 180,
      category: "Drinks",
      timeRemaining: 38920,
      rating: 4.5,
      soldCount: 67,
    },
  ])

  const couponCodes = ["#hungryfox#66", "#hungryfox12", "#hungryfox88", "#hungryfox44"]

  const categories = [
    {
      name: "Appetizers",
      icon: FaUtensils,
      description: "Start your meal right",
      discount: "Up to 25% OFF",
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
      imageUrl:
        "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
    },
    {
      name: "Main Course",
      icon: FaUtensils,
      description: "Hearty & satisfying",
      discount: "Up to 30% OFF",
      color: "from-red-500 to-orange-500",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      imageUrl:
        "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
    },
    {
      name: "Desserts",
      icon: FaIceCream,
      description: "Sweet endings",
      discount: "Up to 20% OFF",
      color: "from-pink-500 to-orange-500",
      bgColor: "bg-pink-50 dark:bg-pink-900/20",
      imageUrl:
        "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
    },
    {
      name: "Drinks",
      icon: FaWineGlass,
      description: "Refresh & unwind",
      discount: "Up to 15% OFF",
      color: "from-blue-500 to-orange-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      imageUrl: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
    },
  ]

  const specialOffers = [
    {
      title: "Weekend Special",
      description: "Extra 40% off on orders above ₹1000",
      icon: FaCrown,
      color: "from-orange-500 to-amber-500",
      badge: "Limited Time",
      imageUrl:
        "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400&h=200",
    },
    {
      title: "Happy Hours",
      description: "Buy 1 Get 1 Free on selected items",
      icon: FaClock,
      color: "from-amber-500 to-orange-500",
      badge: "Daily 3-6 PM",
      imageUrl: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=400&h=200",
    },
  ]

  useEffect(() => {
    const savedDate = localStorage.getItem("lastTokenDate")
    if (savedDate) {
      setLastTokenDate(new Date(savedDate))
    }
  }, [])

  // Optimized timer with less frequent updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFlashSaleItems((prevItems) => {
        return prevItems.map((item) => ({
          ...item,
          timeRemaining: item.timeRemaining > 0 ? item.timeRemaining - 1 : 0,
        }))
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const collectToken = useCallback(async () => {
    const today = new Date()

    if (lastTokenDate && lastTokenDate.toDateString() === today.toDateString()) {
      toast.warn("You can only collect one token per day. Come back tomorrow!")
    } else {
      setIsCollecting(true)

      setTimeout(() => {
        const newToken = {
          id: Date.now(),
          discount: Math.floor(Math.random() * 21) + 5,
          couponCode: couponCodes[Math.floor(Math.random() * couponCodes.length)],
          expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        }
        setToken(newToken)
        setLastTokenDate(today)
        localStorage.setItem("lastTokenDate", today.toString())
        setIsCollecting(false)

        toast.success("🎉 Token collected! Use it for a discount on your next purchase.")
      }, 1000)
    }
  }, [lastTokenDate, couponCodes])

  const handleLike = useCallback((itemId) => {
    setLikedItems((prev) => {
      const newLikedItems = new Set(prev)
      if (newLikedItems.has(itemId)) {
        newLikedItems.delete(itemId)
      } else {
        newLikedItems.add(itemId)
      }
      return newLikedItems
    })
  }, [])

  const tabs = [
    { id: "flash-deals", label: "Flash Deals", icon: FaFire },
    { id: "daily-offers", label: "Daily Offers", icon: FiGift },
    { id: "categories", label: "Categories", icon: FiTag },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        toastClassName="backdrop-blur-sm bg-white/90 border border-white/20 shadow-xl"
      />

      <div className="container mx-auto px-4 py-8">
        {/* Compact Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/20 dark:to-amber-900/20 text-orange-600 dark:text-orange-400 rounded-full text-sm font-semibold mb-4 border border-orange-200/50">
            <FaFire className="mr-2" />
            Hot Deals & Offers
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Today's Best Deals</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Limited time offers, flash sales, and exclusive discounts just for you
          </p>
        </motion.div>

        {/* Token Collection - Compact */}
        {currentUser && (
          <motion.div
            className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-6 mb-8 text-white relative overflow-hidden shadow-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mr-4">
                  <FaTicketAlt className="text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Daily Token</h3>
                  <p className="text-sm opacity-90">Collect for instant discounts</p>
                </div>
              </div>
              <button
                onClick={collectToken}
                disabled={isCollecting}
                className={`px-6 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg ${
                  isCollecting ? "opacity-75 cursor-not-allowed" : ""
                }`}
              >
                {isCollecting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600 mr-2"></div>
                    Collecting...
                  </div>
                ) : (
                  "Collect Token"
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Token Display - Compact */}
        <AnimatePresence>
          {token && (
            <motion.div
              className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 mb-8 text-white shadow-xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mr-3">
                    <FaPercent className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{token.discount}% OFF</h4>
                    <p className="text-sm opacity-90">Code: {token.couponCode}</p>
                  </div>
                </div>
                <button className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/30 transition-colors">
                  Copy Code
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Tabs */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-1 shadow-lg border border-orange-200/30 dark:border-gray-700">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                      : "text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="mr-2" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "flash-deals" && (
            <motion.div
              key="flash-deals"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                  <FaFire className="text-orange-500 mr-2" />
                  Flash Deals
                </h2>
                <span className="text-sm text-orange-600 bg-orange-100 dark:bg-orange-900/20 px-3 py-1 rounded-full font-semibold">
                  Limited time offers
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {flashSaleItems.map((item, index) => (
                  <FlashSaleItem key={item.id} item={item} index={index} onLike={handleLike} likedItems={likedItems} />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "daily-offers" && (
            <motion.div
              key="daily-offers"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <FiGift className="text-orange-500 mr-2" />
                Daily Special Offers
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {specialOffers.map((offer, index) => {
                  const Icon = offer.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-orange-100/50 dark:border-gray-700/50"
                    >
                      <div className="relative h-32">
                        <OptimizedImage src={offer.imageUrl} alt={offer.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <div
                            className={`w-12 h-12 bg-gradient-to-r ${offer.color} rounded-lg flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="text-white text-xl" />
                          </div>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                            {offer.badge}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{offer.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{offer.description}</p>

                        <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 border-0 shadow-lg transition-all duration-300">
                          Claim Offer
                        </Button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {activeTab === "categories" && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <FiTag className="text-orange-500 mr-2" />
                Category Offers
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => (
                  <CategoryItem key={index} category={category} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
