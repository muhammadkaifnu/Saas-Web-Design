import { useState } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Key,
  Eye,
  EyeOff,
  Copy,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Mail,
  MessageSquare,
  Brain,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { toast } from "sonner@2.0.3";

const apiKeys = [
  {
    id: 1,
    name: "OpenAI API Key",
    service: "OpenAI",
    icon: Brain,
    key: "sk-proj-abc123xyz789...",
    status: "valid",
    addedDate: "Jan 15, 2024",
    lastUsed: "2 mins ago",
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100",
  },
  {
    id: 2,
    name: "WhatsApp Cloud API",
    service: "WhatsApp",
    icon: MessageSquare,
    key: "EAAXYz123456789...",
    status: "valid",
    addedDate: "Jan 10, 2024",
    lastUsed: "5 mins ago",
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
  },
  {
    id: 3,
    name: "Email SMTP",
    service: "Email",
    icon: Mail,
    key: "smtp_key_987654321...",
    status: "expired",
    addedDate: "Dec 28, 2023",
    lastUsed: "2 days ago",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
];

export default function ApiKeys() {
  const [showKeys, setShowKeys] = useState<{ [key: number]: boolean }>({});
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newKey, setNewKey] = useState({
    name: "",
    service: "",
    key: "",
  });

  const toggleKeyVisibility = (keyId: number) => {
    setShowKeys((prev) => ({ ...prev, [keyId]: !prev[keyId] }));
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
    toast.success("API key copied to clipboard");
  };

  const handleAddKey = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("API key added successfully");
    setIsAddDialogOpen(false);
    setNewKey({ name: "", service: "", key: "" });
  };

  const maskKey = (key: string) => {
    return key.substring(0, 12) + "..." + key.substring(key.length - 4);
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="mb-2 text-gray-900">API Keys</h1>
          <p className="text-gray-600">
            Manage your API keys for different services
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg shadow-purple-500/30">
                <Plus className="size-5 mr-2" />
                Add API Key
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle>Add New API Key</DialogTitle>
              <DialogDescription>
                Enter your API key details to connect a new service
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddKey} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="keyName">Key Name</Label>
                <Input
                  id="keyName"
                  placeholder="e.g., Production OpenAI Key"
                  value={newKey.name}
                  onChange={(e) =>
                    setNewKey({ ...newKey, name: e.target.value })
                  }
                  className="h-12 rounded-xl"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Service</Label>
                <select
                  id="service"
                  value={newKey.service}
                  onChange={(e) =>
                    setNewKey({ ...newKey, service: e.target.value })
                  }
                  className="w-full h-12 rounded-xl border border-gray-200 px-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="">Select a service</option>
                  <option value="openai">OpenAI</option>
                  <option value="whatsapp">WhatsApp Cloud API</option>
                  <option value="email">Email SMTP</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="apiKey">API Key</Label>
                <Input
                  id="apiKey"
                  type="password"
                  placeholder="Enter your API key"
                  value={newKey.key}
                  onChange={(e) =>
                    setNewKey({ ...newKey, key: e.target.value })
                  }
                  className="h-12 rounded-xl"
                  required
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 h-12 rounded-xl"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 h-12 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white"
                >
                  Add Key
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* API Keys Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {apiKeys.map((apiKey, index) => (
          <motion.div
            key={apiKey.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              y: -4,
              boxShadow: "0 10px 30px -10px rgba(106, 79, 252, 0.3)",
            }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div
                  className={`w-12 h-12 ${apiKey.iconBg} rounded-xl flex items-center justify-center`}
                >
                  <apiKey.icon className={`size-6 ${apiKey.iconColor}`} />
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{apiKey.name}</h3>
                  <p className="text-gray-600">{apiKey.service}</p>
                </div>
              </div>
              <Badge
                className={
                  apiKey.status === "valid"
                    ? "bg-green-100 text-green-700 hover:bg-green-100"
                    : "bg-red-100 text-red-700 hover:bg-red-100"
                }
              >
                {apiKey.status === "valid" ? (
                  <CheckCircle2 className="size-3 mr-1" />
                ) : (
                  <XCircle className="size-3 mr-1" />
                )}
                {apiKey.status}
              </Badge>
            </div>

            {/* API Key Display */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between">
                <code className="text-sm text-gray-900">
                  {showKeys[apiKey.id] ? apiKey.key : maskKey(apiKey.key)}
                </code>
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleKeyVisibility(apiKey.id)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    {showKeys[apiKey.id] ? (
                      <EyeOff className="size-4 text-gray-600" />
                    ) : (
                      <Eye className="size-4 text-gray-600" />
                    )}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard(apiKey.key)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <Copy className="size-4 text-gray-600" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex items-center justify-between text-sm mb-4">
              <div>
                <p className="text-gray-600">Added</p>
                <p className="text-gray-900">{apiKey.addedDate}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-600">Last Used</p>
                <p className="text-gray-900">{apiKey.lastUsed}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Button
                  variant="outline"
                  className="w-full rounded-xl border-gray-200 hover:bg-gray-50"
                >
                  <Edit className="size-4 mr-2" />
                  Edit
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="rounded-xl border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="size-4" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Empty State Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border border-purple-100 shadow-sm flex flex-col items-center justify-center text-center"
        >
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <Key className="size-8 text-purple-600" />
          </div>
          <h3 className="text-gray-900 mb-2">Add More API Keys</h3>
          <p className="text-gray-600 mb-6">
            Connect additional services to expand your automation capabilities
          </p>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Plus className="size-4 mr-2" />
            Add Key
          </Button>
        </motion.div>
      </motion.div>

      {/* Security Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-blue-50 rounded-2xl p-6 border border-blue-100"
      >
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Key className="size-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-gray-900 mb-2">Security Best Practices</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  Never share your API keys publicly or commit them to version
                  control
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  Rotate your keys regularly to maintain security
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  Use different keys for development and production environments
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  Monitor your API usage to detect any unauthorized access
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
