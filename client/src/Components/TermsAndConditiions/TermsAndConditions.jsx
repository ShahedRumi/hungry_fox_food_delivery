"use client"

import { FiFileText, FiUsers, FiCreditCard, FiTruck, FiAlertCircle, FiMail } from "react-icons/fi"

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

function TermsAndConditions() {
  return (
    <div className="min-h-screen transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl mx-auto bg-orange-100 dark:bg-orange-900/30">
            <FiFileText className="h-8 w-8 text-orange-600 dark:text-orange-400" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Terms and Conditions</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="space-y-8">
          <Section icon={FiFileText} title="Acceptance of Terms">
            <p>
              By accessing and using Hungry Fox's services, you accept and agree to be bound by the terms and provision
              of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
            <p>
              These terms apply to all visitors, users, and others who access or use our food delivery platform and
              related services.
            </p>
          </Section>

          <Section icon={FiUsers} title="User Accounts">
            <p>To use our services, you must:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Be at least 18 years old or have parental consent</li>
              <li>Provide accurate and complete registration information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized use</li>
            </ul>
            <p>We reserve the right to suspend or terminate accounts that violate these terms.</p>
          </Section>

          <Section icon={FiTruck} title="Order and Delivery Terms">
            <p>When placing orders through our platform:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>All orders are subject to availability and restaurant acceptance</li>
              <li>Delivery times are estimates and may vary due to weather or traffic</li>
              <li>You must be available to receive your order at the specified address</li>
              <li>Additional charges may apply for special delivery requests</li>
              <li>Orders cannot be modified or cancelled once confirmed by the restaurant</li>
            </ul>
          </Section>

          <Section icon={FiCreditCard} title="Payment Terms">
            <p>Payment and billing policies:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Payment is due at the time of order placement</li>
              <li>We accept major credit cards, debit cards, and digital payment methods</li>
              <li>All prices are inclusive of applicable taxes unless stated otherwise</li>
              <li>Delivery fees and service charges are clearly displayed before checkout</li>
              <li>Refunds are processed according to our refund policy</li>
            </ul>
          </Section>

          <Section icon={FiAlertCircle} title="Prohibited Uses">
            <p>You may not use our service:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>
                To violate any international, federal, provincial, or state regulations, rules, laws, or local
                ordinances
              </li>
              <li>
                To infringe upon or violate our intellectual property rights or the intellectual property rights of
                others
              </li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
              <li>To upload or transmit viruses or any other type of malicious code</li>
            </ul>
          </Section>

          <Section icon={FiAlertCircle} title="Limitation of Liability">
            <p>
              Hungry Fox shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
              including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting
              from your use of the service.
            </p>
            <p>
              Our total liability to you for all claims arising from or relating to the service shall not exceed the
              amount you paid us in the twelve (12) months preceding the claim.
            </p>
          </Section>

          <Section icon={FiFileText} title="Changes to Terms">
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision
              is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
            <p>
              Your continued use of the service after any such changes constitutes your acceptance of the new Terms and
              Conditions.
            </p>
          </Section>

          <Section icon={FiMail} title="Contact Information">
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
            <div className="space-y-2 mt-4">
              <div className="flex items-center gap-2">
                <FiMail className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>Email: legal@hungryfox.com</span>
              </div>
              <div className="flex items-center gap-2">
                <FiFileText className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span>Address: 123 Food Street, Delivery City, DC 12345</span>
              </div>
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="mt-12 p-6 rounded-xl border border-gray-200 text-center bg-gray-50 dark:bg-gray-800/50 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            By using Hungry Fox, you acknowledge that you have read and understood these Terms and Conditions and agree
            to be bound by them.
          </p>
        </div>
      </div>
    </div>
  )
}

export default TermsAndConditions
