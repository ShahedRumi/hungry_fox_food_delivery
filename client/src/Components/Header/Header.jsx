"use client"

import { useState, useRef, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { AiOutlineSearch, AiOutlineMenu, AiOutlineClose } from "react-icons/ai"
import { FaMoon, FaSun, FaRegUserCircle } from "react-icons/fa"
import { GiFox } from "react-icons/gi"
import { FiShoppingCart, FiSettings, FiLogOut, FiUser, FiShield } from "react-icons/fi"
import { useSelector, useDispatch } from "react-redux"
import { toggleTheme } from "../../Redux/Theme/ThemeSlice"
import { logout } from "../../Redux/UserSlice/userSlice"
import CartSlider from "../CartSlider/CartSlider"

function Header() {
  const { currentUser } = useSelector((state) => state.user)
  const { theme } = useSelector((state) => state.theme)
  const cartItemsCount = useSelector((state) => state.cart.items.reduce((total, item) => total + item.quantity, 0))

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const path = useLocation().pathname

  const dropdownRef = useRef(null)
  const userButtonRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        userButtonRef.current &&
        !userButtonRef.current.contains(event.target)
      ) {
        setIsUserDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [path])

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
    setIsUserDropdownOpen(false)
  }

  const handleThemeToggle = () => {
    dispatch(toggleTheme())
  }

  const navigationItems = [
    { path: "/", label: "Home" },
    { path: "/getoffers", label: "Get offers" },
    { path: "/aboutus", label: "About us" },
  ]

  // Theme-based styles
  const themeStyles = {
    header:
      theme === "dark" ? "bg-gray-900/95 border-gray-800 text-white" : "bg-white/95 border-gray-100 text-gray-900",

    button:
      theme === "dark"
        ? "text-gray-400 hover:text-white hover:bg-gray-800/80"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50",

    navLink:
      theme === "dark"
        ? "text-gray-300 hover:text-white hover:bg-gray-800/60"
        : "text-gray-700 hover:text-gray-900 hover:bg-gray-50",

    dropdown:
      theme === "dark"
        ? "bg-gray-900/95 border-gray-800 shadow-2xl shadow-black/50"
        : "bg-white/95 border-gray-200 shadow-2xl shadow-gray-900/10",

    mobileMenu: theme === "dark" ? "bg-gray-900" : "bg-white",

    border: theme === "dark" ? "border-gray-800" : "border-gray-100",
  }

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm transition-all duration-300 ${themeStyles.header}`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Logo Section */}
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              className="group flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
            >
              <div className="relative">
                <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 shadow-lg shadow-orange-500/25">
                  <span className="text-base font-bold tracking-wide text-white">Hungry</span>
                </div>
                <div className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-yellow-400 opacity-80"></div>
              </div>
              <GiFox className="text-2xl text-orange-500 transition-colors duration-200 group-hover:text-orange-600" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-2 lg:flex">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className={`group relative flex items-center gap-2 rounded-lg px-4 py-2 text-base font-medium transition-all duration-200 ${
                    path === item.path
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md shadow-orange-500/30"
                      : themeStyles.navLink
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>

                  {/* Active indicator */}
                  {path === item.path && (
                    <div className="absolute -bottom-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-white/80"></div>
                  )}

                  {/* Hover effect */}
                  {path !== item.path && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:from-orange-900/20 dark:to-red-900/20"></div>
                  )}
                </Link>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Search - Mobile Only */}
              <button
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 lg:hidden ${themeStyles.button}`}
              >
                <AiOutlineSearch className="h-5 w-5" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={handleThemeToggle}
                className={`hidden h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 sm:flex ${themeStyles.button}`}
              >
                {theme === "light" ? <FaMoon className="h-5 w-5" /> : <FaSun className="h-5 w-5 text-yellow-400" />}
              </button>

              {/* Shopping Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`relative flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 ${themeStyles.button}`}
              >
                <FiShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                    {cartItemsCount > 9 ? "9+" : cartItemsCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              {currentUser ? (
                <div className="relative">
                  <button
                    ref={userButtonRef}
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 ${themeStyles.button}`}
                  >
                    <FaRegUserCircle className="h-5 w-5" />
                    {currentUser.isAdmin && (
                      <div className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500">
                        <FiShield className="h-2 w-2 text-white" />
                      </div>
                    )}
                  </button>

                  {/* User Dropdown */}
                  {isUserDropdownOpen && (
                    <div
                      ref={dropdownRef}
                      className={`absolute right-0 top-12 w-60 rounded-xl border p-1 transition-all duration-200 ${themeStyles.dropdown}`}
                    >
                      {/* User Info */}
                      <div className={`border-b p-4 ${themeStyles.border}`}>
                        <div className="flex items-start justify-between">
                          <div className="min-w-0 flex-1">
                            <p
                              className={`truncate text-base font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                            >
                              {currentUser.username}
                            </p>
                            <p className={`truncate text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                              {currentUser.email}
                            </p>
                          </div>
                          {currentUser.isAdmin && (
                            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800">
                              <FiShield className="h-3 w-3" />
                              Admin
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="p-1">
                        <Link
                          to={currentUser.isAdmin ? "/admin" : "/userprofile"}
                          onClick={() => {
                            setIsUserDropdownOpen(false)
                            window.scrollTo(0, 0)
                          }}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-base transition-colors duration-200 ${
                            theme === "dark"
                              ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                          }`}
                        >
                          <FiUser className="h-4 w-4" />
                          Profile
                        </Link>

                        {currentUser.isAdmin && (
                          <Link
                            to="/adminorderpanel"
                            onClick={() => {
                              setIsUserDropdownOpen(false)
                              window.scrollTo(0, 0)
                            }}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-base transition-colors duration-200 ${
                              theme === "dark"
                                ? "text-gray-300 hover:bg-gray-800 hover:text-white"
                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                          >
                            <FiSettings className="h-4 w-4" />
                            Control Orders
                          </Link>
                        )}

                        <div className={`my-1 border-t ${themeStyles.border}`}></div>

                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-base text-red-600 transition-colors duration-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <FiLogOut className="h-4 w-4" />
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/sign-in" onClick={() => window.scrollTo(0, 0)}>
                  <button className="rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2 text-base font-medium text-white shadow-md shadow-orange-500/25 transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30">
                    Sign In
                  </button>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 lg:hidden ${themeStyles.button}`}
              >
                <AiOutlineMenu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
              isMobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Mobile Menu Slider */}
          <div
            className={`absolute right-0 top-0 h-full w-80 shadow-2xl transition-transform duration-300 ease-out ${
              isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            } ${themeStyles.mobileMenu}`}
          >
            <div className="flex h-full flex-col">
              {/* Mobile Header */}
              <div className={`flex items-center justify-between border-b p-5 ${themeStyles.border}`}>
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1.5 shadow-md">
                    <span className="text-base font-bold text-white">Hungry</span>
                  </div>
                  <GiFox className="text-xl text-orange-500" />
                </div>

                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 ${themeStyles.button}`}
                >
                  <AiOutlineClose className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Navigation */}
              <div className="flex-1 space-y-2 p-5">
                {navigationItems.map((item, index) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      window.scrollTo(0, 0)
                    }}
                    className={`flex h-12 w-full items-center rounded-lg px-4 text-base font-medium transition-all duration-200 ${
                      path === item.path
                        ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md"
                        : themeStyles.navLink
                    }`}
                    style={{
                      animationDelay: `${index * 50}ms`,
                      animation: isMobileMenuOpen ? "slideInFromRight 0.3s ease-out forwards" : "none",
                    }}
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Theme Toggle - Mobile */}
                <div className={`border-t pt-4 ${themeStyles.border}`}>
                  <button
                    onClick={() => {
                      handleThemeToggle()
                      setIsMobileMenuOpen(false)
                    }}
                    className={`flex h-12 w-full items-center gap-3 rounded-lg px-4 text-base font-medium transition-colors duration-200 ${themeStyles.navLink}`}
                    style={{
                      animationDelay: "200ms",
                      animation: isMobileMenuOpen ? "slideInFromRight 0.3s ease-out forwards" : "none",
                    }}
                  >
                    {theme === "light" ? (
                      <>
                        <FaMoon className="h-5 w-5" />
                        Dark Mode
                      </>
                    ) : (
                      <>
                        <FaSun className="h-5 w-5 text-yellow-400" />
                        Light Mode
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Slider */}
      <CartSlider isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Mobile Menu Animations */}
      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  )
}

export default Header
