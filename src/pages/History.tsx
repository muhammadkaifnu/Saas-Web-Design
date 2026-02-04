import { useState } from "react";
import { motion } from "motion/react";
import {
  History as HistoryIcon,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Download,
  Search,
  Calendar,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const historyData = [
  {
    id: 1,
    workflow: "Email Campaign Automation",
    timestamp: "2024-01-15 14:32:15",
    status: "success",
    duration: "1.2s",
    tasksExecuted: 5,
  },
  {
    id: 2,
    workflow: "WhatsApp Message Sender",
    timestamp: "2024-01-15 14:25:08",
    status: "success",
    duration: "0.9s",
    tasksExecuted: 3,
  },
  {
    id: 3,
    workflow: "AI Content Generator",
    timestamp: "2024-01-15 14:18:42",
    status: "failed",
    duration: "3.5s",
    tasksExecuted: 2,
  },
  {
    id: 4,
    workflow: "Data Sync Pipeline",
    timestamp: "2024-01-15 14:12:30",
    status: "success",
    duration: "2.1s",
    tasksExecuted: 8,
  },
  {
    id: 5,
    workflow: "Invoice Generator",
    timestamp: "2024-01-15 14:05:18",
    status: "success",
    duration: "1.8s",
    tasksExecuted: 4,
  },
  {
    id: 6,
    workflow: "Customer Support Bot",
    timestamp: "2024-01-15 13:58:45",
    status: "failed",
    duration: "5.2s",
    tasksExecuted: 3,
  },
  {
    id: 7,
    workflow: "Email Campaign Automation",
    timestamp: "2024-01-15 13:47:23",
    status: "success",
    duration: "1.1s",
    tasksExecuted: 5,
  },
  {
    id: 8,
    workflow: "Data Sync Pipeline",
    timestamp: "2024-01-15 13:35:12",
    status: "success",
    duration: "2.3s",
    tasksExecuted: 8,
  },
  {
    id: 9,
    workflow: "WhatsApp Message Sender",
    timestamp: "2024-01-15 13:22:56",
    status: "success",
    duration: "0.8s",
    tasksExecuted: 3,
  },
  {
    id: 10,
    workflow: "AI Content Generator",
    timestamp: "2024-01-15 13:15:34",
    status: "success",
    duration: "2.8s",
    tasksExecuted: 4,
  },
];

export default function History() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const filteredHistory = historyData.filter((item) => {
    const matchesSearch = item.workflow
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="mb-2 text-gray-900">Execution History</h1>
          <p className="text-gray-600">
            View timeline of all workflow executions
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            variant="outline"
            className="h-12 px-6 rounded-xl border-gray-200"
          >
            <Download className="size-5 mr-2" />
            Export Logs
          </Button>
        </motion.div>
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
            <HistoryIcon className="size-5 text-purple-600" />
          </div>
          <h2 className="text-gray-900">1,234</h2>
          <p className="text-sm text-gray-600 mt-2">This month</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Successful</p>
            <CheckCircle2 className="size-5 text-green-600" />
          </div>
          <h2 className="text-gray-900">1,192</h2>
          <p className="text-sm text-green-600 mt-2">96.6% success rate</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Failed</p>
            <XCircle className="size-5 text-red-600" />
          </div>
          <h2 className="text-gray-900">42</h2>
          <p className="text-sm text-red-600 mt-2">3.4% failure rate</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Avg. Duration</p>
            <Clock className="size-5 text-blue-600" />
          </div>
          <h2 className="text-gray-900">1.8s</h2>
          <p className="text-sm text-gray-600 mt-2">Per execution</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <Input
              type="search"
              placeholder="Search workflows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-12 rounded-xl border-gray-200">
              <div className="flex items-center">
                <Filter className="size-4 mr-2 text-gray-400" />
                <SelectValue placeholder="Filter by status" />
              </div>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="h-12 rounded-xl border-gray-200">
              <div className="flex items-center">
                <Calendar className="size-4 mr-2 text-gray-400" />
                <SelectValue placeholder="Filter by date" />
              </div>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            className="h-12 rounded-xl border-gray-200"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
              setDateFilter("all");
            }}
          >
            Clear Filters
          </Button>
        </div>
      </motion.div>

      {/* History Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
      >
        <h3 className="text-gray-900 mb-6">Execution Timeline</h3>

        <div className="space-y-4">
          {filteredHistory.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.03 }}
              whileHover={{ x: 4 }}
              className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-xl transition-all cursor-pointer border border-transparent hover:border-gray-100"
            >
              {/* Status Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.status === "success"
                    ? "bg-green-100"
                    : "bg-red-100"
                }`}
              >
                {item.status === "success" ? (
                  <CheckCircle2 className="size-6 text-green-600" />
                ) : (
                  <XCircle className="size-6 text-red-600" />
                )}
              </div>

              {/* Workflow Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-gray-900 truncate">{item.workflow}</h4>
                <p className="text-gray-600">{item.timestamp}</p>
              </div>

              {/* Stats */}
              <div className="hidden md:flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="text-gray-900">{item.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Tasks</p>
                  <p className="text-gray-900">{item.tasksExecuted}</p>
                </div>
              </div>

              {/* Status Badge */}
              <Badge
                className={
                  item.status === "success"
                    ? "bg-green-100 text-green-700 hover:bg-green-100"
                    : "bg-red-100 text-red-700 hover:bg-red-100"
                }
              >
                {item.status === "success" ? (
                  <CheckCircle2 className="size-3 mr-1" />
                ) : (
                  <XCircle className="size-3 mr-1" />
                )}
                {item.status}
              </Badge>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          <p className="text-gray-600">
            Showing {filteredHistory.length} of {historyData.length} executions
          </p>
          <div className="flex space-x-2">
            <Button variant="outline" className="rounded-xl" disabled>
              Previous
            </Button>
            <Button variant="outline" className="rounded-xl">
              Next
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Empty State */}
      {filteredHistory.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-12 text-center border border-gray-100"
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
            <HistoryIcon className="size-12 text-purple-600" />
          </div>
          <h3 className="text-gray-900 mb-2">No execution history found</h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your filters or run a workflow to see execution history
          </p>
          <Button className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white">
            Clear Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
