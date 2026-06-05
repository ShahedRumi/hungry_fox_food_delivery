"use client"

import { useState } from "react"
import { FaTruck, FaBirthdayCake, FaUtensils, FaCoffee } from "react-icons/fa"
import { FiArrowRight, FiX } from "react-icons/fi"

const ServiceCard = ({ service, onLearnMore }) => (
  <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:border-orange-200 hover:shadow-orange-500/10 dark:bg-gray-800/50 dark:border-gray-700 dark:hover:bg-gray-800/70 dark:hover:border-gray-600">
    <div className="text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl mx-auto transition-all duration-300 group-hover:scale-110 bg-orange-100 dark:bg-orange-900/30">
        <span className="text-2xl text-orange-600 dark:text-orange-400">{service.icon}</span>
      </div>

      <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{service.title}</h3>

      <p className="text-base mb-6 leading-relaxed text-gray-600 dark:text-gray-300">{service.description}</p>

      <button
        onClick={() => onLearnMore(service)}
        className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 group-hover:gap-3 bg-orange-100 text-orange-600 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:hover:bg-orange-900/50"
      >
        Learn More
        <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </button>
    </div>
  </div>
)

const ServiceModal = ({ service, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    {/* Backdrop */}
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

    {/* Modal */}
    <div className="relative w-full max-w-4xl rounded-2xl border border-gray-200 shadow-2xl bg-white dark:bg-gray-800 dark:border-gray-700">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
      >
        <FiX className="h-5 w-5" />
      </button>

      <div className="grid gap-8 p-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative">
          <img
            src={service.image || "/placeholder.svg"}
            alt={service.title}
            className="w-full rounded-xl object-cover shadow-lg"
          />
          <div className="absolute -bottom-4 -right-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 shadow-lg">
            <span className="text-xl text-white">{service.icon}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{service.title}</h3>

          <p className="text-lg mb-6 leading-relaxed text-gray-600 dark:text-gray-300">{service.details}</p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                <div className="h-2 w-2 rounded-full bg-orange-600 dark:bg-orange-400" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Available 24/7 for your convenience</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                <div className="h-2 w-2 rounded-full bg-orange-600 dark:bg-orange-400" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Professional and experienced team</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                <div className="h-2 w-2 rounded-full bg-orange-600 dark:bg-orange-400" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Competitive pricing and quality guarantee</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-8 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-base font-medium text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  </div>
)

function Services() {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 1,
      icon: <FaTruck />,
      title: "Food Delivery",
      description: "Fast and reliable delivery service so you can enjoy your favorite meals at home.",
      details:
        "We offer quick food delivery service to ensure that your food reaches you fresh and hot. Our delivery personnel are trained to deliver within the promised time frame, ensuring an excellent experience every time. With real-time tracking and professional drivers, your satisfaction is guaranteed.",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      icon: <FaBirthdayCake />,
      title: "Catering",
      description: "Let us handle your event with our exceptional catering services for any occasion.",
      details:
        "Our catering services are perfect for weddings, corporate events, and private parties. We provide a range of menus to suit your event's theme and can tailor them to fit your specific needs. From intimate gatherings to large celebrations, we ensure every detail is perfect.",
      image:
        "https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      icon: <FaUtensils />,
      title: "Dine-In",
      description: "Enjoy a cozy dining experience with our delicious meals served in a relaxed setting.",
      details:
        "Our dine-in experience offers a comfortable ambiance where you can relax and enjoy freshly prepared meals. Whether you're here for a casual meal or a special occasion, we ensure a memorable dining experience with attentive service and exceptional food quality.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 4,
      icon: <FaCoffee />,
      title: "Specialty Coffee",
      description: "Indulge in freshly brewed specialty coffee to accompany your meal or enjoy on its own.",
      details:
        "Our specialty coffee is made from freshly roasted beans and brewed to perfection. We offer a variety of coffee drinks, including espressos, lattes, cappuccinos, and more. Each cup is crafted by our skilled baristas who are passionate about delivering the perfect coffee experience.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
  ]

  return (
    <div className="min-h-screen transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Our Services</h1>
          <p className="text-lg max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
            Discover our comprehensive range of food services designed to satisfy every craving and occasion. From quick
            delivery to elegant catering, we've got you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onLearnMore={(service) => setSelectedService(service)} />
          ))}
        </div>

        {/* Service Modal */}
        {selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}
      </div>
    </div>
  )
}

export default Services
