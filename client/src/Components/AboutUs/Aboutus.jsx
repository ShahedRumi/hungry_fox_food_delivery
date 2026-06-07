"use client"

import { FiStar, FiMail, FiLinkedin, FiGithub } from "react-icons/fi"
import { FaQuoteLeft, FaUsers, FaRocket, FaHeart } from "react-icons/fa"

const TeamMember = ({ member }) => (
  <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:border-orange-200 hover:shadow-orange-500/10 dark:bg-gray-800/50 dark:border-gray-700 dark:hover:bg-gray-800/70 dark:hover:border-gray-600">
    <div className="text-center">
      <div className="relative mb-4 inline-block">
        <img
          src={member.image || "/placeholder.svg"}
          alt={member.name}
          className="h-24 w-24 rounded-full object-cover shadow-lg ring-4 ring-orange-500/20"
        />
        <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg">
          <FiStar className="h-4 w-4" />
        </div>
      </div>

      <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{member.name}</h4>
      <p className="text-sm font-medium mb-4 text-orange-600 dark:text-orange-400">{member.role}</p>

      <div className="flex justify-center gap-3">
        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors duration-200 hover:bg-orange-100 hover:text-orange-600 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white">
          <FiMail className="h-4 w-4" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors duration-200 hover:bg-orange-100 hover:text-orange-600 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white">
          <FiLinkedin className="h-4 w-4" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors duration-200 hover:bg-orange-100 hover:text-orange-600 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white">
          <FiGithub className="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
)

const StatCard = ({ icon: Icon, title, value }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 text-center dark:bg-gray-800/50 dark:border-gray-700">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg mx-auto bg-orange-100 dark:bg-orange-900/30">
      <Icon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
    </div>
    <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">{value}</h3>
    <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
  </div>
)

function AboutUs() {
  const partners = [
    {
      name: "Ayan",
      role: "CEO & Founder",
      image:
        "https://scontent.fdac142-1.fna.fbcdn.net/v/t39.30808-6/468724634_3807619976146903_7858597995336748972_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHstqyNK1SHNvEq9wAFPZxaBOLirYlHK-EE4uKtiUcr4ZWTMvz8t9YXg_yAdEvVLRXQmoVua4hMmbYd6ONcW6t5&_nc_ohc=0xY64eswtYMQ7kNvgF0sgyv&_nc_zt=23&_nc_ht=scontent.fdac142-1.fna&_nc_gid=ArFsJ8c3FYbtizkjFX0bEYS&oh=00_AYANZeHbPYj32739WYILYH4evdTdiIn4aSLm5bF5AIQO1g&oe=675DBEA6",
    },
    {
      name: "Masud",
      role: "COO & Co-Founder",
      image: "https://avatars.githubusercontent.com/u/108082819?v=4",
    },
    {
      name: "Rumi",
      role: "CFO & Strategy",
      image: "https://res.cloudinary.com/dkkf9gp2k/image/upload/v1780852436/photo_2026-06-05_22-58-23_hc7jxu.jpg",
    },
  ]

  const stats = [
    { icon: FaUsers, title: "Happy Customers", value: "10K+" },
    { icon: FaRocket, title: "Orders Delivered", value: "50K+" },
    { icon: FaHeart, title: "Years of Service", value: "5+" },
    { icon: FiStar, title: "Average Rating", value: "4.9" },
  ]

  return (
    <div className="min-h-screen transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">About Hungry Fox</h1>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-600 dark:text-gray-300">
            We are a passionate team dedicated to bringing you the finest culinary experiences. Our mission is to
            connect food lovers with exceptional restaurants and deliver happiness, one meal at a time.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-16">
          {/* Company Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?cs=srgb&dl=pexels-chanwalrus-958545.jpg&fm=jpg"
              alt="Our Company"
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl">
              <FaHeart className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* Company Story */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Story</h2>

            <div className="relative p-6 rounded-xl border-l-4 border-orange-500 bg-orange-50 dark:bg-gray-800/50">
              <FaQuoteLeft className="absolute top-4 left-4 h-6 w-6 text-orange-500 dark:text-orange-400" />
              <p className="text-lg italic pl-8 text-gray-700 dark:text-gray-300">
                "Started from a simple idea to make great food accessible to everyone, Hungry Fox has grown into a
                trusted platform that connects food enthusiasts with their favorite restaurants."
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
                  <FaRocket className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-gray-900 dark:text-white">Our Mission</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    To revolutionize food delivery by providing exceptional service and connecting communities through
                    great food experiences.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
                  <FiStar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-gray-900 dark:text-white">Our Vision</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    To become the most trusted food delivery platform, known for quality, reliability, and exceptional
                    customer service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Meet Our Team</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">The passionate individuals behind Hungry Fox</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <TeamMember key={index} member={partner} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default AboutUs
