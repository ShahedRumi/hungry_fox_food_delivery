"use client"

import { useState } from "react"
import { Carousel } from "flowbite-react"
import { FiShoppingCart, FiHeart, FiStar, FiTrendingUp } from "react-icons/fi"

const banner1 = "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
const banner2 = "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
const banner3 = "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
const banner4 = "https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg"

const slides = [
  {
    id: 1,
    image: banner1,
    title: "Authentic Italian Pizza",
    category: "Italian Cuisine",
    price: 999,
    rating: 4.8,
    description: "Wood-fired pizza with fresh mozzarella and basil",
    badge: "Chef's Special",
  },
  {
    id: 2,
    image: banner2,
    title: "Gourmet Beef Burger",
    category: "American Classic",
    price: 849,
    rating: 4.7,
    description: "Juicy beef patty with premium toppings",
    badge: "Best Seller",
  },
  {
    id: 3,
    image: banner3,
    title: "Creamy Alfredo Pasta",
    category: "Italian Cuisine",
    price: 1050,
    rating: 4.9,
    description: "Rich and creamy pasta with parmesan cheese",
    badge: "Premium",
  },
  {
    id: 4,
    image: banner4,
    title: "Fresh Salmon Sushi",
    category: "Japanese Delicacy",
    price: 1599,
    rating: 4.9,
    description: "Fresh salmon with perfectly seasoned sushi rice",
    badge: "Trending",
  },
]

function AddsBanner() {
  const [likedItems, setLikedItems] = useState(new Set())

  const handleLike = (itemId) => {
    const newLikedItems = new Set(likedItems)
    if (newLikedItems.has(itemId)) {
      newLikedItems.delete(itemId)
    } else {
      newLikedItems.add(itemId)
    }
    setLikedItems(newLikedItems)
  }

  const handleAddToCart = (item) => {
    console.log(`Added ${item.title} to cart`)
    // Add your cart logic here
  }

  return (
    <div className="w-full h-[300px] sm:h-[350px] lg:h-[400px] relative overflow-hidden rounded-2xl shadow-2xl">
      <Carousel
        className="w-full h-full"
        slideInterval={5000}
        indicators={true}
        leftControl={
          <div className="hidden sm:flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        }
        rightControl={
          <div className="hidden sm:flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        }
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Minimal Bottom Gradient for Text Readability */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Content Container */}
            <div className="absolute inset-0 flex items-end justify-center p-4 sm:p-6">
              <div className="text-center text-white max-w-4xl mx-auto mb-4">
                {/* Badge */}
                <div className="inline-flex items-center mb-3">
                  <div className="flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                    <FiTrendingUp className="w-3 h-3 mr-1" />
                    <span className="text-xs font-semibold uppercase tracking-wider">{slide.badge}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 leading-tight">
                  <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-lg">
                    {slide.title}
                  </span>
                </h2>

                {/* Category and Rating */}
                <div className="flex items-center justify-center gap-4 mb-3">
                  <span className="text-sm font-medium text-white/90">{slide.category}</span>
                  <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                  <div className="flex items-center">
                    <FiStar className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span className="text-sm font-medium text-white/90">{slide.rating}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-xl sm:text-2xl font-bold">&#2547; {slide.price.toLocaleString()}/-</span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleLike(slide.id)}
                    className={`flex items-center px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 backdrop-blur-sm border ${
                      likedItems.has(slide.id)
                        ? "bg-red-500 border-red-400 text-white"
                        : "bg-white/10 border-white/30 text-white hover:bg-white/20"
                    }`}
                  >
                    <FiHeart className={`w-4 h-4 mr-1 ${likedItems.has(slide.id) ? "fill-current" : ""}`} />
                    {likedItems.has(slide.id) ? "Liked" : "Like"}
                  </button>

                  <button
                    onClick={() => handleAddToCart(slide)}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full font-medium text-sm transition-all duration-300 shadow-lg"
                  >
                    <FiShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

export default AddsBanner
