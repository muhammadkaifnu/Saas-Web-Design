import { motion } from "motion/react";
import {
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Plus,
  Key,
  Play,
  TrendingUp,
} from "lucide-react";
import { Button } from "../components/ui/button";
import StatCard from "../components/StatCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Badge } from "../components/ui/badge";

// Mock data
const lineData = [
  { name: "Mon", runs: 45 },
  { name: "Tue", runs: 52 },
  { name: "Wed", runs: 48 },
  { name: "Thu", runs: 61 },
  { name: "Fri", runs: 55 },
  { name: "Sat", runs: 38 },
  { name: "Sun", runs: 42 },
];

const barData = [
  { name: "Email", tasks: 120 },
  { name: "WhatsApp", tasks: 85 },
  { name: "OpenAI", tasks: 95 },
  { name: "Webhook", tasks: 65 },
  { name: "Database", tasks: 75 },
];

const pieData = [
  { name: "Success", value: 342, color: "#10B981" },
  { name: "Failed", value: 58, color: "#EF4444" },
];

const recentActivity = [
  {
    id: 1,
    workflow: "Email Campaign Automation",
    status: "success",
    lastExecuted: "2 mins ago",
    duration: "1.2s",
  },
  {
    id: 2,
    workflow: "WhatsApp Message Sender",
    status: "success",
    lastExecuted: "5 mins ago",
    duration: "0.8s",
  },
  {
    id: 3,
    workflow: "AI Content Generator",
    status: "failed",
    lastExecuted: "12 mins ago",
    duration: "3.5s",
  },
  {
    id: 4,
    workflow: "Data Sync Pipeline",
    status: "success",
    lastExecuted: "23 mins ago",
    duration: "2.1s",
  },
  {
    id: 5,
    workflow: "Invoice Generator",
    status: "success",
    lastExecuted: "1 hour ago",
    duration: "1.8s",
  },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="mb-2 text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your automations.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          title="Total Workflows"
          value="24"
          change="+12%"
          changeType="positive"
          icon={Activity}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
        <StatCard
          title="Successful Runs"
          value="342"
          change="+8%"
          changeType="positive"
          icon={CheckCircle2}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatCard
          title="Failed Runs"
          value="58"
          change="-3%"
          changeType="negative"
          icon={XCircle}
          iconColor="text-red-600"
          iconBg="bg-red-100"
        />
        <StatCard
          title="Avg. Execution Time"
          value="1.8s"
          change="-0.3s"
          changeType="positive"
          icon={Clock}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-purple-600 to-purple-500 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="mb-2 text-white">Quick Actions</h3>
            <p className="text-purple-100">
              Get started with your automation journey
            </p>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="hidden md:block w-20 h-20 bg-white/10 rounded-full"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="secondary"
              className="w-full h-12 rounded-xl bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
            >
              <Plus className="size-5 mr-2" />
              Create New Workflow
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="secondary"
              className="w-full h-12 rounded-xl bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
            >
              <Key className="size-5 mr-2" />
              Add API Key
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="secondary"
              className="w-full h-12 rounded-xl bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
            >
              <Play className="size-5 mr-2" />
              Test Automation
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-gray-900 mb-1">Workflow Runs</h3>
              <p className="text-gray-600">Daily execution trends</p>
            </div>
            <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-1 rounded-lg">
              <TrendingUp className="size-4" />
              <span className="text-sm">+12%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="runs"
                stroke="#6A4FFC"
                strokeWidth={3}
                dot={{ fill: "#6A4FFC", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="text-gray-900 mb-1">Success Rate</h3>
          <p className="text-gray-600 mb-6">Success vs Failed ratio</p>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm text-gray-600">Success (342)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="text-sm text-gray-600">Failed (58)</span>
            </div>
          </div>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="lg:col-span-3 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="text-gray-900 mb-1">Tasks Executed by Type</h3>
          <p className="text-gray-600 mb-6">Breakdown of automation tasks</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="tasks" fill="#6A4FFC" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 mb-1">Recent Activity</h3>
            <p className="text-gray-600">Latest workflow executions</p>
          </div>
          <Button variant="outline" className="rounded-xl">
            View All
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-gray-600">Workflow Name</th>
                <th className="text-left py-3 px-4 text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-gray-600">Last Executed</th>
                <th className="text-left py-3 px-4 text-gray-600">Duration</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity, index) => (
                <motion.tr
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <p className="text-gray-900">{activity.workflow}</p>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      className={
                        activity.status === "success"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {activity.status === "success" ? (
                        <CheckCircle2 className="size-3 mr-1" />
                      ) : (
                        <XCircle className="size-3 mr-1" />
                      )}
                      {activity.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{activity.lastExecuted}</td>
                  <td className="py-4 px-4 text-gray-600">{activity.duration}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
