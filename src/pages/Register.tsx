import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { User, Mail, Lock, Building2, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete registration
      setTimeout(() => navigate("/"), 1500);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 left-10 w-64 h-64 bg-purple-200 rounded-full opacity-20 blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-10 w-72 h-72 bg-purple-300 rounded-full opacity-20 blur-3xl"
      />

      <div className="w-full max-w-2xl relative z-10">
        {/* Progress steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <motion.div
                  animate={{
                    scale: step === num ? 1.1 : 1,
                    backgroundColor:
                      step >= num ? "#6A4FFC" : "#E5E7EB",
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
                >
                  {step > num ? (
                    <Check className="size-6" />
                  ) : (
                    <span className="text-white">{num}</span>
                  )}
                </motion.div>
                {num < 3 && (
                  <motion.div
                    animate={{
                      backgroundColor:
                        step > num ? "#6A4FFC" : "#E5E7EB",
                    }}
                    className="w-16 h-1 mx-2"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-24">
            <span className="text-sm text-gray-600">Info</span>
            <span className="text-sm text-gray-600">Verify</span>
            <span className="text-sm text-gray-600">Workspace</span>
          </div>
        </div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20"
        >
          <div className="text-center mb-8">
            <h2 className="mb-2 text-gray-900">Create Your Account</h2>
            <p className="text-gray-600">
              {step === 1 && "Let's get started with your basic information"}
              {step === 2 && "Verify your email address"}
              {step === 3 && "Set up your workspace"}
            </p>
          </div>

          <form onSubmit={handleNext}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => updateFormData("name", e.target.value)}
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => updateFormData("password", e.target.value)}
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Must be at least 8 characters
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="text-center py-8">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="w-24 h-24 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center"
                    >
                      <Mail className="size-12 text-purple-600" />
                    </motion.div>
                    <h3 className="mb-2 text-gray-900">Check your email</h3>
                    <p className="text-gray-600 mb-6">
                      We've sent a verification code to<br />
                      <strong>{formData.email}</strong>
                    </p>
                    <div className="flex justify-center space-x-2 mb-6">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Input
                          key={i}
                          type="text"
                          maxLength={1}
                          className="w-12 h-12 text-center rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      className="text-sm text-purple-600 hover:text-purple-700"
                    >
                      Resend code
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                      <Input
                        id="company"
                        type="text"
                        placeholder="Acme Inc."
                        value={formData.company}
                        onChange={(e) => updateFormData("company", e.target.value)}
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-2xl p-6 space-y-3">
                    <h4 className="text-gray-900">What you'll get:</h4>
                    <ul className="space-y-2">
                      {[
                        "Unlimited workflows",
                        "AI-powered automation",
                        "Real-time analytics",
                        "24/7 support",
                      ].map((feature, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center text-gray-700"
                        >
                          <Check className="size-5 text-purple-600 mr-2" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-center">
                    <motion.div
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-20 h-20 mx-auto mb-4 border-4 border-purple-500 border-t-transparent rounded-full"
                    />
                    <p className="text-gray-600">Setting up your workspace...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex items-center space-x-4">
              {step > 1 && (
                <Button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl"
                >
                  Back
                </Button>
              )}
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex-1"
              >
                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300"
                >
                  {step === 3 ? "Complete Setup" : "Continue"}
                </Button>
              </motion.div>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-purple-600 hover:text-purple-700 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
