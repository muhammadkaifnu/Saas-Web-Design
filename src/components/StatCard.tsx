import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export default function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "text-purple-600",
  iconBg = "bg-purple-100",
}: StatCardProps) {
  const changeColors = {
    positive: "text-green-600 bg-green-50",
    negative: "text-red-600 bg-red-50",
    neutral: "text-gray-600 bg-gray-50",
  };

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(106, 79, 252, 0.3)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center`}>
          <Icon className={`size-6 ${iconColor}`} />
        </div>
        {change && (
          <span className={`text-sm px-2 py-1 rounded-lg ${changeColors[changeType]}`}>
            {change}
          </span>
        )}
      </div>
      <h3 className="text-gray-900 mb-1">{value}</h3>
      <p className="text-gray-600">{title}</p>
    </motion.div>
  );
}
