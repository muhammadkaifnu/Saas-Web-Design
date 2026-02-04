import { motion } from "motion/react";
import {
  Check,
  Crown,
  Zap,
  TrendingUp,
  ArrowRight,
  Download,
  CreditCard,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for individuals and small projects",
    features: [
      "Up to 10 workflows",
      "1,000 tasks/month",
      "Basic analytics",
      "Email support",
      "7-day history",
    ],
    icon: Zap,
    color: "from-blue-600 to-blue-500",
    popular: false,
  },
  {
    name: "Pro",
    price: "$99",
    period: "/month",
    description: "For professionals and growing teams",
    features: [
      "Unlimited workflows",
      "10,000 tasks/month",
      "Advanced analytics",
      "Priority support",
      "30-day history",
      "Custom integrations",
      "Team collaboration",
    ],
    icon: Crown,
    color: "from-purple-600 to-purple-500",
    popular: true,
  },
  {
    name: "Business",
    price: "$299",
    period: "/month",
    description: "For large teams and enterprises",
    features: [
      "Unlimited everything",
      "100,000 tasks/month",
      "Custom analytics",
      "24/7 dedicated support",
      "Unlimited history",
      "White-label options",
      "Advanced security",
      "SLA guarantee",
    ],
    icon: TrendingUp,
    color: "from-orange-600 to-orange-500",
    popular: false,
  },
];

const invoices = [
  {
    id: "INV-2024-001",
    date: "Jan 15, 2024",
    amount: "$99.00",
    status: "paid",
  },
  {
    id: "INV-2024-002",
    date: "Dec 15, 2023",
    amount: "$99.00",
    status: "paid",
  },
  {
    id: "INV-2024-003",
    date: "Nov 15, 2023",
    amount: "$99.00",
    status: "paid",
  },
];

export default function Billing() {
  const currentPlan = "Pro";
  const tasksUsed = 7543;
  const tasksLimit = 10000;
  const usagePercentage = (tasksUsed / tasksLimit) * 100;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="mb-2 text-gray-900">Billing & Subscription</h1>
        <p className="text-gray-600">Manage your plan and billing information</p>
      </motion.div>

      {/* Current Plan Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-purple-600 to-purple-500 rounded-2xl p-8 text-white shadow-xl"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <Badge className="bg-white/20 text-white hover:bg-white/20 mb-3 backdrop-blur-sm">
              Current Plan
            </Badge>
            <h2 className="text-white mb-2">Pro Plan</h2>
            <p className="text-purple-100">
              Next billing date: February 15, 2024
            </p>
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Crown className="size-8 text-white" />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-purple-100">Tasks Used This Month</p>
              <p className="text-white">
                {tasksUsed.toLocaleString()} / {tasksLimit.toLocaleString()}
              </p>
            </div>
            <Progress value={usagePercentage} className="h-2 bg-white/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-purple-100 mb-1">Workflows</p>
              <p className="text-white text-2xl">Unlimited</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-purple-100 mb-1">Team Members</p>
              <p className="text-white text-2xl">5</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-purple-100 mb-1">Support</p>
              <p className="text-white text-2xl">Priority</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Plans */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="text-gray-900 mb-2">Upgrade Your Plan</h2>
          <p className="text-gray-600">
            Choose the perfect plan for your automation needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px -10px rgba(106, 79, 252, 0.4)",
              }}
              className={`bg-white rounded-2xl p-8 border ${
                plan.popular
                  ? "border-purple-200 shadow-xl shadow-purple-500/20 ring-2 ring-purple-600"
                  : "border-gray-100 shadow-sm"
              } relative overflow-hidden`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-4 py-1 text-sm transform rotate-12 translate-x-6 -translate-y-2">
                    Popular
                  </div>
                </div>
              )}

              <div
                className={`w-14 h-14 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mb-6`}
              >
                <plan.icon className="size-7 text-white" />
              </div>

              <h3 className="text-gray-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-gray-900 text-4xl">{plan.price}</span>
                <span className="text-gray-600 ml-2">{plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="size-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  className={`w-full h-12 rounded-xl ${
                    plan.name === currentPlan
                      ? "bg-gray-100 text-gray-900 hover:bg-gray-200"
                      : plan.popular
                      ? `bg-gradient-to-r ${plan.color} hover:opacity-90 text-white shadow-lg`
                      : "bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-900"
                  }`}
                >
                  {plan.name === currentPlan ? (
                    "Current Plan"
                  ) : (
                    <>
                      Upgrade to {plan.name}
                      <ArrowRight className="size-4 ml-2" />
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 mb-1">Payment Method</h3>
            <p className="text-gray-600">Manage your payment information</p>
          </div>
          <Button variant="outline" className="rounded-xl">
            Update
          </Button>
        </div>

        <div className="flex items-center space-x-4 bg-gray-50 rounded-xl p-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center">
            <CreditCard className="size-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-gray-900">Visa ending in 4242</p>
            <p className="text-gray-600">Expires 12/2025</p>
          </div>
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            Default
          </Badge>
        </div>
      </motion.div>

      {/* Billing History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 mb-1">Billing History</h3>
            <p className="text-gray-600">Download your past invoices</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-gray-600">Invoice ID</th>
                <th className="text-left py-3 px-4 text-gray-600">Date</th>
                <th className="text-left py-3 px-4 text-gray-600">Amount</th>
                <th className="text-left py-3 px-4 text-gray-600">Status</th>
                <th className="text-right py-3 px-4 text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice, index) => (
                <motion.tr
                  key={invoice.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <p className="text-gray-900">{invoice.id}</p>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{invoice.date}</td>
                  <td className="py-4 px-4 text-gray-900">{invoice.amount}</td>
                  <td className="py-4 px-4">
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      {invoice.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                    >
                      <Download className="size-4 mr-2" />
                      Download
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
