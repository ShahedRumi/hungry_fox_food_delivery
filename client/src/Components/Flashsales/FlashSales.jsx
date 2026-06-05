"use client"

import { useEffect, useState } from "react"
import { Badge, Button, Select } from "flowbite-react"
import { FiClock, FiZap, FiTrendingUp, FiShoppingCart, FiTag } from "react-icons/fi"
import { motion } from "framer-motion"

// Import your images
import flashSaleGif1 from "../../Images/Flashsales/flash.gif"
import sales from "../../Images/Flashsales/sales.gif"
import spicyburger from "../../Images/Flashsales/sb.jpg"
import Pepperoni_Pizza from "../../Images/Flashsales/pepa.jpg"
import Vegan_Salad_Bowl from "../../Images/Flashsales/salad.jpg"

function FlashSales() {
  const [flashSaleItems, setFlashSaleItems] = useState([
    {
      id: 1,
      name: "Spicy Chicken Burger",
      imageUrl: spicyburger,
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
      imageUrl: Pepperoni_Pizza,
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
      imageUrl: Vegan_Salad_Bowl,
      discount: 15,
      originalPrice: 400,
      category: "Salad",
      timeRemaining: 54359,
      rating: 4.7,
      soldCount: 89,
    },
  ])

  const categories = ["All", "Burger", "Pizza", "Salad"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredItems =
    selectedCategory === "All" ? flashSaleItems : flashSaleItems.filter((item) => item.category === selectedCategory)

  const calculateDiscountedPrice = (originalPrice, discount) => {
    return originalPrice - (originalPrice * discount) / 100
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(
      2,
      "0",
    )}`
  }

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

  return (
    <div className="py-16 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full mb-6 backdrop-blur-sm border border-red-200/50"
          >
            <FiZap className="text-red-600 mr-2 text-lg" />
            <span className="text-sm font-semibold text-red-700 uppercase tracking-wider">Limited Time Offers</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
          >
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Flash Sales
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Exclusive deals for a limited time only. Don't miss out on these incredible offers!
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-2 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            <Select
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
              className="min-w-[200px] border-0 bg-transparent focus:ring-0"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </div>
        </motion.div>

        {/* Promotional Banners */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <img
              src={flashSaleGif1 || "/placeholder.svg"}
              alt="Flash Sale 1"
              className="w-full h-32 sm:h-40 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20" />
          </div>
          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <img
              src={sales || "/placeholder.svg"}
              alt="Flash Sale 2"
              className="w-full h-32 sm:h-40 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20" />
          </div>
        </motion.div>

        {/* Flash Sale Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const discountedPrice = calculateDiscountedPrice(item.originalPrice, item.discount)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-white/20 dark:border-gray-700/30"
              >
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-sm px-3 py-1 rounded-full shadow-lg border-0">
                    <FiTag className="mr-1" />
                    {item.discount}% OFF
                  </Badge>
                </div>

                {/* Timer */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center bg-black/80 backdrop-blur-sm text-white rounded-full px-3 py-2 text-xs font-bold shadow-lg">
                    <FiClock className="mr-1 text-red-400" />
                    {formatTime(item.timeRemaining)}
                  </div>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.imageUrl || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full font-medium">
                      {item.category}
                    </span>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <FiTrendingUp className="mr-1" />
                      {item.soldCount} sold
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2">
                    {item.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(item.rating) ? "fill-current" : "text-gray-300"}`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">({item.rating})</span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center justify-center mb-6">
                    <span className="text-lg text-gray-500 dark:text-gray-400 line-through mr-3">
                      &#2547; {item.originalPrice}
                    </span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      &#2547; {discountedPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => console.log(`Navigating to ${item.name}...`)}
                    className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <FiShoppingCart className="mr-2" />
                    <span className="font-semibold">Shop Now</span>
                  </Button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <FiZap className="mr-3 text-xl" />
            <span>More Flash Deals Coming Soon!</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default FlashSales
