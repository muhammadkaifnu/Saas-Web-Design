import { useState } from "react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Play,
  Pause,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock data
const executionData = [
  { time: "00:00", executions: 12, success: 11, failed: 1 },
  { time: "04:00", executions: 8, success: 8, failed: 0 },
  { time: "08:00", executions: 24, success: 22, failed: 2 },
  { time: "12:00", executions: 35, success: 33, failed: 2 },
  { time: "16:00", executions: 28, success: 27, failed: 1 },
  { time: "20:00", executions: 18, success: 17, failed: 1 },
];

const taskBreakdown = [
  { task: "Fetch Data", count: 145 },
  { task: "Process", count: 145 },
  { task: "AI Analysis", count: 142 },
  { task: "Send Email", count: 140 },
];

const executionLogs = [
  {
    id: 1,
    timestamp: "2024-01-15 14:32:15",
    status: "success",
    duration: "1.2s",
    input: '{"user_id": "123", "action": "subscribe"}',
    output: '{"email_sent": true, "status": "success"}',
    error: null,
  },
  {
    id: 2,
    timestamp: "2024-01-15 14:25:08",
    status: "success",
    duration: "0.9s",
    input: '{"user_id": "456", "action": "subscribe"}',
    output: '{"email_sent": true, "status": "success"}',
    error: null,
  },
  {
    id: 3,
    timestamp: "2024-01-15 14:18:42",
    status: "failed",
    duration: "3.5s",
    input: '{"user_id": "789", "action": "subscribe"}',
    output: null,
    error: "API rate limit exceeded",
  },
  {
    id: 4,
    timestamp: "2024-01-15 14:12:30",
    status: "success",
    duration: "1.1s",
    input: '{"user_id": "101", "action": "subscribe"}',
    output: '{"email_sent": true, "status": "success"}',
    error: null,
  },
];

export default function WorkflowDetails() {
  const { id } = useParams();
  const [expandedLog, setExpandedLog] = useState<number | null>(null);

  const toggleLog = (logId: number) => {
    setExpandedLog(expandedLog === logId ? null : logId);
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link
          to="/workflows"
          className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-4"
        >
          <ArrowLeft className="size-4 mr-2" />
          Back to Workflows
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-gray-900">Email Campaign Automation</h1>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                <Play className="size-3 mr-1" />
                Active
              </Badge>
            </div>
            <p className="text-gray-600">
              Automated email sequences based on user behavior
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg shadow-purple-500/30">
                <Play className="size-5 mr-2" />
                Run Test
              </Button>
            </motion.div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="h-12 w-12 p-0 rounded-xl border-gray-200"
                >
                  <MoreVertical className="size-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Pause</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Total Executions</p>
            <CheckCircle2 className="size-5 text-purple-600" />
          </div>
          <h2 className="text-gray-900">1,234</h2>
          <p className="text-sm text-green-600 mt-2">+12% this week</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Success Rate</p>
            <CheckCircle2 className="size-5 text-green-600" />
          </div>
          <h2 className="text-gray-900">96.8%</h2>
          <p className="text-sm text-green-600 mt-2">+2.3% this week</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Failed Runs</p>
            <XCircle className="size-5 text-red-600" />
          </div>
          <h2 className="text-gray-900">42</h2>
          <p className="text-sm text-red-600 mt-2">-5% this week</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Avg. Duration</p>
            <Clock className="size-5 text-blue-600" />
          </div>
          <h2 className="text-gray-900">1.2s</h2>
          <p className="text-sm text-green-600 mt-2">-0.3s this week</p>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Execution Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="text-gray-900 mb-1">Execution Timeline</h3>
          <p className="text-gray-600 mb-6">Last 24 hours</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={executionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" stroke="#9ca3af" />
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
                dataKey="success"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: "#10B981" }}
              />
              <Line
                type="monotone"
                dataKey="failed"
                stroke="#EF4444"
                strokeWidth={2}
                dot={{ fill: "#EF4444" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Task Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="text-gray-900 mb-1">Task Breakdown</h3>
          <p className="text-gray-600 mb-6">Execution steps</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskBreakdown} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis type="category" dataKey="task" stroke="#9ca3af" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="count" fill="#6A4FFC" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Execution Logs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 mb-1">Execution Logs</h3>
            <p className="text-gray-600">Detailed execution history</p>
          </div>
          <Button variant="outline" className="rounded-xl">
            <Download className="size-4 mr-2" />
            Download Logs
          </Button>
        </div>

        <div className="space-y-3">
          {executionLogs.map((log) => (
            <div
              key={log.id}
              className="border border-gray-100 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleLog(log.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <Badge
                    className={
                      log.status === "success"
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : "bg-red-100 text-red-700 hover:bg-red-100"
                    }
                  >
                    {log.status === "success" ? (
                      <CheckCircle2 className="size-3 mr-1" />
                    ) : (
                      <XCircle className="size-3 mr-1" />
                    )}
                    {log.status}
                  </Badge>
                  <p className="text-gray-900">{log.timestamp}</p>
                  <p className="text-gray-600">Duration: {log.duration}</p>
                </div>
                {expandedLog === log.id ? (
                  <ChevronUp className="size-5 text-gray-600" />
                ) : (
                  <ChevronDown className="size-5 text-gray-600" />
                )}
              </button>

              {expandedLog === log.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-gray-100 p-4 bg-gray-50 space-y-4"
                >
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Input:</p>
                    <pre className="bg-white p-3 rounded-lg text-sm text-gray-900 overflow-x-auto">
                      {log.input}
                    </pre>
                  </div>
                  {log.output && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Output:</p>
                      <pre className="bg-white p-3 rounded-lg text-sm text-gray-900 overflow-x-auto">
                        {log.output}
                      </pre>
                    </div>
                  )}
                  {log.error && (
                    <div>
                      <p className="text-sm text-red-600 mb-2">Error:</p>
                      <div className="bg-red-50 p-3 rounded-lg text-sm text-red-700">
                        {log.error}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
