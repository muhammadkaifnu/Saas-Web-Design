import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Plus,
  Play,
  Pause,
  MoreVertical,
  Mail,
  MessageSquare,
  Brain,
  Activity,
  Package,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";

const workflows = [
  {
    id: 1,
    name: "Email Campaign Automation",
    description: "Automated email sequences based on user behavior",
    channels: [
      { icon: Mail, name: "Email", color: "text-blue-600" },
      { icon: Brain, name: "OpenAI", color: "text-purple-600" },
    ],
    status: "active",
    runs: 1234,
    lastRun: "2 mins ago",
  },
  {
    id: 2,
    name: "WhatsApp Message Sender",
    description: "Send personalized WhatsApp messages to customers",
    channels: [
      { icon: MessageSquare, name: "WhatsApp", color: "text-green-600" },
      { icon: Package, name: "Database", color: "text-orange-600" },
    ],
    status: "active",
    runs: 856,
    lastRun: "5 mins ago",
  },
  {
    id: 3,
    name: "AI Content Generator",
    description: "Generate blog posts and social media content with AI",
    channels: [
      { icon: Brain, name: "OpenAI", color: "text-purple-600" },
      { icon: Mail, name: "Email", color: "text-blue-600" },
    ],
    status: "paused",
    runs: 432,
    lastRun: "2 hours ago",
  },
  {
    id: 4,
    name: "Data Sync Pipeline",
    description: "Sync data between multiple platforms in real-time",
    channels: [
      { icon: Package, name: "Database", color: "text-orange-600" },
      { icon: Activity, name: "Webhook", color: "text-red-600" },
    ],
    status: "active",
    runs: 2145,
    lastRun: "1 min ago",
  },
  {
    id: 5,
    name: "Invoice Generator",
    description: "Automatically generate and send invoices",
    channels: [
      { icon: Mail, name: "Email", color: "text-blue-600" },
      { icon: Package, name: "Database", color: "text-orange-600" },
    ],
    status: "active",
    runs: 678,
    lastRun: "15 mins ago",
  },
  {
    id: 6,
    name: "Customer Support Bot",
    description: "AI-powered customer support automation",
    channels: [
      { icon: Brain, name: "OpenAI", color: "text-purple-600" },
      { icon: MessageSquare, name: "WhatsApp", color: "text-green-600" },
      { icon: Mail, name: "Email", color: "text-blue-600" },
    ],
    status: "paused",
    runs: 543,
    lastRun: "1 hour ago",
  },
];

export default function Workflows() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredWorkflows = workflows.filter((workflow) =>
    workflow.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="mb-2 text-gray-900">Workflows</h1>
          <p className="text-gray-600">Manage and monitor your automation workflows</p>
        </div>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg shadow-purple-500/30">
            <Plus className="size-5 mr-2" />
            Create New Workflow
          </Button>
        </motion.div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center space-x-4"
      >
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search workflows..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center space-x-2 bg-white rounded-xl border border-gray-200 p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === "grid"
                ? "bg-purple-100 text-purple-600"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === "list"
                ? "bg-purple-100 text-purple-600"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            List
          </button>
        </div>
      </motion.div>

      {/* Workflows Grid/List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {filteredWorkflows.map((workflow, index) => (
          <motion.div
            key={workflow.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{
              y: -4,
              boxShadow: "0 10px 30px -10px rgba(106, 79, 252, 0.3)",
            }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-gray-900">{workflow.name}</h3>
                  <Badge
                    className={
                      workflow.status === "active"
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-100"
                    }
                  >
                    {workflow.status === "active" ? (
                      <Play className="size-3 mr-1" />
                    ) : (
                      <Pause className="size-3 mr-1" />
                    )}
                    {workflow.status}
                  </Badge>
                </div>
                <p className="text-gray-600">{workflow.description}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="size-5 text-gray-600" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-xl">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>
                    {workflow.status === "active" ? "Pause" : "Activate"}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Connected Channels */}
            <div className="flex items-center space-x-2 mb-4">
              {workflow.channels.map((channel, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-1 bg-gray-50 px-3 py-1 rounded-lg"
                >
                  <channel.icon className={`size-4 ${channel.color}`} />
                  <span className="text-sm text-gray-700">{channel.name}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div>
                <p className="text-sm text-gray-600">Total Runs</p>
                <p className="text-gray-900">{workflow.runs.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Last Run</p>
                <p className="text-gray-900">{workflow.lastRun}</p>
              </div>
            </div>

            {/* View Details Button */}
            <Link to={`/workflows/${workflow.id}`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4"
              >
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-purple-200 text-purple-600 hover:bg-purple-50 hover:border-purple-300"
                >
                  View Details
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredWorkflows.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-12 text-center border border-gray-100"
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
            <Activity className="size-12 text-purple-600" />
          </div>
          <h3 className="text-gray-900 mb-2">No workflows found</h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your search or create a new workflow
          </p>
          <Button className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white">
            <Plus className="size-5 mr-2" />
            Create Workflow
          </Button>
        </motion.div>
      )}
    </div>
  );
}
