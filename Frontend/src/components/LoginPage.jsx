import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, LogIn, Sparkles, User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";

const LoginPage = ({ onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleGoogleAuth = async (event) => {
      const { success, userData, message } = event.data;

      if (success && userData) {
        try {
          setLoading(true);
          const backendUrl =
            import.meta.env.VITE_BACKEND || "http://localhost:5000";

          // Use consistent username and password for Google users
          const googleUsername = userData.email
            .split("@")[0]
            .replace(/[^a-zA-Z0-9]/g, "");
          const googlePassword = "google_auth_" + userData.googleId;

          // Try to login with Google credentials
          const response = await axios.post(`${backendUrl}/login`, {
            username: googleUsername,
            password: googlePassword,
          });

          localStorage.setItem("userId", response.data.userId);
          localStorage.setItem("userPlan", response.data.plan);

          alert("Login Successful with Google!");
          window.location.href = "/dashboard";
        } catch (error) {
          setLoading(false);
          if (error.response?.status === 400) {
            setErrors({
              general:
                "No account found with this Google account. Please sign up first.",
            });
          } else {
            setErrors({
              general: error.response?.data?.message || "Login failed",
            });
          }
        }
      } else if (message) {
        setErrors({ general: message });
      }
    };

    window.addEventListener("message", handleGoogleAuth);
    return () => window.removeEventListener("message", handleGoogleAuth);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleGoogleLogin = () => {
    const backendUrl = import.meta.env.VITE_BACKEND || "http://localhost:5000";
    const popup = window.open(
      `${backendUrl}/user/verify-email`,
      "GoogleLogin",
      "width=500,height=600"
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setLoading(true);
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND}/login`,
          {
            username: formData.username,
            password: formData.password,
          }
        );

        localStorage.setItem("userId", response.data.userId);
        localStorage.setItem("userPlan", response.data.plan);

        alert("Login Successful!");
      } catch (error) {
        setErrors({ general: error.response?.data?.message || "Login failed" });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Lock className="w-16 h-16 text-blue-500 dark:text-blue-400" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Login to continue to TwinSaathi
          </p>
        </div>

        {/* Error Message */}
        {errors.general && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm"
          >
            {errors.general}
          </motion.div>
        )}

        {/* Google Login Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogleLogin}
          type="button"
          className="w-full mb-4 py-3 rounded-xl bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 text-gray-700 dark:text-gray-200 font-semibold shadow-md transition-all flex items-center justify-center gap-3"
        >
          <FcGoogle className="w-6 h-6" />
          Continue with Google
        </motion.button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
          <span className="text-gray-500 dark:text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.username
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all`}
                placeholder="Enter your username"
              />
            </div>
            {errors.username && (
              <p className="mt-1 text-sm text-red-500">{errors.username}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className={`w-full pl-10 pr-12 py-3 rounded-xl border ${
                  errors.password
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all`}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-600 dark:text-gray-400">
              <input type="checkbox" className="mr-2 rounded" />
              Remember me
            </label>
            <a
              href="#"
              className="text-blue-500 dark:text-blue-400 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Login
              </>
            )}
          </motion.button>
        </form>

        {/* Signup Link */}
        {onSwitchToSignup && (
          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <button
              onClick={onSwitchToSignup}
              className="text-blue-500 dark:text-blue-400 hover:underline font-semibold"
            >
              Sign up now
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span>Powered by TwinSaathi AI</span>
      </div>
    </div>
  );
};

export default LoginPage;
