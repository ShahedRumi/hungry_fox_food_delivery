"use client"

import { FiShield, FiEye, FiLock, FiDatabase, FiMail, FiPhone } from "react-icons/fi"

const Section = ({ icon: Icon, title, children }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 dark:bg-gray-800/50 dark:border-gray-700">
    <div className="flex items-center gap-3 mb-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
        <Icon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
      </div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
    </div>
    <div className="space-y-4 text-gray-600 dark:text-gray-300">{children}</div>
  </div>
)

function PrivacyPolicy() {
  return (
    <div className="min-h-screen transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl mx-auto bg-orange-100 dark:bg-orange-900/30">
            <FiShield className="h-8 w-8 text-orange-600 dark:text-orange-400" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Privacy Policy</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="space-y-8">
          <Section icon={FiEye} title="Information We Collect">
            <p>We collect information you provide directly to us, such as when you:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Create an account or place an order</li>
              <li>Contact us for customer support</li>
              <li>Subscribe to our newsletter</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p>
              This information may include your name, email address, phone number, delivery address, payment
              information, and order history.
            </p>
          </Section>

          <Section icon={FiDatabase} title="How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>Provide customer support and respond to your inquiries</li>
              <li>Send you promotional materials and updates (with your consent)</li>
              <li>Improve our services and develop new features</li>
              <li>Comply with legal obligations and protect our rights</li>
            </ul>
          </Section>

          <Section icon={FiLock} title="Information Sharing and Disclosure">
            <p>We do not sell, trade, or otherwise transfer your personal information to third parties except:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>To restaurant partners to fulfill your orders</li>
              <li>To delivery partners to complete deliveries</li>
              <li>To payment processors to handle transactions</li>
              <li>When required by law or to protect our rights</li>
              <li>With your explicit consent</li>
            </ul>
            <p>All third parties are required to maintain the confidentiality of your information.</p>
          </Section>

          <Section icon={FiShield} title="Data Security">
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Encryption of sensitive data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication measures</li>
              <li>Employee training on data protection practices</li>
            </ul>
          </Section>

          <Section icon={FiEye} title="Your Rights and Choices">
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access and update your personal information</li>
              <li>Delete your account and associated data</li>
              <li>Opt out of promotional communications</li>
              <li>Request a copy of your data</li>
              <li>Object to certain processing activities</li>
            </ul>
            <p>To exercise these rights, please contact us using the information provided below.</p>
          </Section>

          <Section icon={FiMail} title="Contact Us">
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
            <div className="space-y-2 mt-4">
              <div className="flex items-center gap-2">
                <FiMail className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>Email: privacy@hungryfox.com</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>Phone: +1 (555) 123-4567</span>
              </div>
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="mt-12 p-6 rounded-xl border border-gray-200 text-center bg-gray-50 dark:bg-gray-800/50 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            This Privacy Policy is effective as of the date stated above and will remain in effect except with respect
            to any changes in its provisions in the future, which will be in effect immediately after being posted on
            this page.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
