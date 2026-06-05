"use client"

import { FiAlertTriangle, FiLock, FiHome } from "react-icons/fi"

const Restricted = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center p-12 rounded-2xl border border-gray-200 max-w-md mx-4 bg-white dark:bg-gray-800 dark:border-gray-700">
        {/* Icon */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full mx-auto bg-red-100 dark:bg-red-900/30">
          <FiAlertTriangle className="h-10 w-10 text-red-600 dark:text-red-400" />
        </div>

        {/* Content */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Access Restricted</h1>
          <p className="text-lg mb-2 text-gray-600 dark:text-gray-300">This area is for administrators only</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            You don't have the required permissions to access this page
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => (window.location.href = "/")}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-base font-medium text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30"
          >
            <FiHome className="h-4 w-4" />
            Go to Homepage
          </button>

          <button
            onClick={() => window.history.back()}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-3 text-base font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            Go Back
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-4 rounded-lg border border-gray-200 bg-gray-50 dark:bg-gray-700/50 dark:border-gray-600">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FiLock className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Need Access?</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Contact your system administrator to request access permissions
          </p>
        </div>
      </div>
    </div>
  )
}

export default Restricted
