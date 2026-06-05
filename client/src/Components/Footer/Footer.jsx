"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaChevronDown } from "react-icons/fa"
import { GiFox } from "react-icons/gi"
import { FiShield, FiUsers, FiCreditCard, FiStar, FiMail, FiPhone, FiMapPin } from "react-icons/fi"
import { motion, AnimatePresence } from "framer-motion"

function Footer() {
  const [openAccordion, setOpenAccordion] = useState(null)

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index)
  }

  const accordionItems = [
    {
      title: "Quality Tested Products",
      icon: <FiStar className="text-amber-500" />,
      content:
        "We ensure all our products are quality-tested and meet high standards for durability, freshness, and safety. Every dish is prepared with premium ingredients.",
      color: "from-amber-500 to-orange-500",
    },
    {
      title: "Authorized User Login",
      icon: <FiUsers className="text-blue-500" />,
      content:
        "Our platform ensures that only authorized users can access specific features and services. Secure authentication protects your account and personal data.",
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Safe Transactions",
      icon: <FiCreditCard className="text-green-500" />,
      content:
        "We use advanced encryption methods and secure payment gateways to ensure your transactions are protected. Your financial information is always safe with us.",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Premium Features",
      icon: <FiShield className="text-purple-500" />,
      content:
        "Explore our additional features like personalized recommendations, 24/7 live support, easy returns, loyalty rewards, and exclusive member benefits.",
      color: "from-purple-500 to-pink-500",
    },
  ]

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://facebook.com",
      color: "from-orange-600 to-red-600",
      hoverColor: "hover:from-orange-700 hover:to-red-700",
    },
    {
      icon: FaTwitter,
      href: "https://twitter.com",
      color: "from-amber-500 to-orange-500",
      hoverColor: "hover:from-amber-600 hover:to-orange-600",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com",
      color: "from-red-500 to-orange-500",
      hoverColor: "hover:from-red-600 hover:to-orange-600",
    },
    {
      icon: FaLinkedinIn,
      href: "https://linkedin.com",
      color: "from-orange-700 to-red-700",
      hoverColor: "hover:from-orange-800 hover:to-red-800",
    },
  ]

  const quickLinks = [
    { name: "About Us", href: "/aboutus" },
    { name: "Services", href: "/service" },
    { name: "Contact", href: "/contactus" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/termandconditions" },
  ]

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Elegant Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
        </div>
        <div className="relative flex justify-center">
          <div className="bg-white dark:bg-gray-900 px-6">
            <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
          </div>
        </div>
      </div>

      <footer className="py-16">
        <div className="container mx-auto px-6">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-flex items-center space-x-3 mb-6 group">
                <div className="relative">
                  <span className="px-4 py-2.5 bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 rounded-2xl text-white font-bold text-lg shadow-xl group-hover:shadow-2xl transition-all duration-300">
                    Hungry
                  </span>
                </div>
                <GiFox className="text-3xl text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300" />
              </Link>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Delivering exceptional culinary experiences with premium quality ingredients and outstanding service.
                Your satisfaction is our passion.
              </p>

              <div className="space-y-3">
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <FiMail className="mr-3 text-orange-500" />
                  <span>hello@hungry.com</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <FiPhone className="mr-3 text-orange-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <FiMapPin className="mr-3 text-orange-500" />
                  <span>123 Food Street, Culinary City</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Links</h3>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Follow Us</h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-gradient-to-r ${social.color} ${social.hoverColor} rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-xl`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="text-white text-lg" />
                    </motion.a>
                  )
                })}
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Newsletter</h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 dark:text-white"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-r-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Features Accordion */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Us</h3>
              <div className="space-y-3">
                {accordionItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg overflow-hidden"
                    initial={false}
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon}
                        <span className="font-semibold text-gray-900 dark:text-white">{item.title}</span>
                      </div>
                      <motion.div
                        animate={{ rotate: openAccordion === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FaChevronDown className="text-gray-500 dark:text-gray-400" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {openAccordion === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-4">
                            <div className={`h-1 bg-gradient-to-r ${item.color} rounded-full mb-3`}></div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{item.content}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <p className="text-gray-600 dark:text-gray-400">
                  © 2024 Hungry. All rights reserved. Made with ❤️ for food lovers.
                </p>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Service Status: Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
