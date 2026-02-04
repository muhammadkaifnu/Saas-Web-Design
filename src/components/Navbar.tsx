import { useState } from "react";
import { motion } from "motion/react";
import { Bell, Search, Sun, Moon, User } from "lucide-react";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [notifications] = useState(3);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-50"
    >
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <Input
            type="search"
            placeholder="Search workflows, tasks..."
            className="pl-10 h-10 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500 bg-gray-50"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        {/* Theme toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsDark(!isDark)}
          className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors"
        >
          {isDark ? (
            <Sun className="size-5 text-gray-600" />
          ) : (
            <Moon className="size-5 text-gray-600" />
          )}
        </motion.button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors relative"
            >
              <Bell className="size-5 text-gray-600" />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-purple-600 text-white text-xs">
                  {notifications}
                </Badge>
              )}
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 rounded-xl">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="space-y-2 p-2">
              <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                <p className="text-sm text-gray-900">Workflow completed</p>
                <p className="text-xs text-gray-500 mt-1">
                  "Email Campaign" finished successfully
                </p>
                <p className="text-xs text-gray-400 mt-1">2 minutes ago</p>
              </div>
              <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                <p className="text-sm text-gray-900">API key expires soon</p>
                <p className="text-xs text-gray-500 mt-1">
                  Your OpenAI key expires in 7 days
                </p>
                <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
              </div>
              <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                <p className="text-sm text-gray-900">Workflow failed</p>
                <p className="text-xs text-gray-500 mt-1">
                  "Data Sync" encountered an error
                </p>
                <p className="text-xs text-gray-400 mt-1">3 hours ago</p>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Avatar className="w-8 h-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-purple-100 text-purple-600">
                  <User className="size-4" />
                </AvatarFallback>
              </Avatar>
              <div className="text-left hidden md:block">
                <p className="text-sm text-gray-900">John Doe</p>
                <p className="text-xs text-gray-500">john@company.com</p>
              </div>
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.header>
  );
}
