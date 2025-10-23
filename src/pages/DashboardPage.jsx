import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, LogOut, User, CheckCircle } from "lucide-react";
import gsap from "gsap";
import toast from "react-hot-toast";

import { useAuthStore } from "../store/authStore";

const DashboardPage = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(
      ".dashboard-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  const handlePayment = () => {
    navigate("/payment-methods");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="dashboard-card bg-gray-800/50 backdrop-blur-xl rounded-3xl p-8 mb-8 border border-white/10 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Welcome back, {user?.name || "User"}!
                </h1>
                <p className="text-gray-400 flex items-center mt-1">
                  {user?.email}
                  {user?.isVerified && (
                    <CheckCircle className="w-4 h-4 text-green-400 ml-2" />
                  )}
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors shadow-lg"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="dashboard-card bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30 shadow-xl"
          >
            <h3 className="text-gray-300 text-sm mb-2">Account Status</h3>
            <p className="text-3xl font-bold text-white">
              {user?.isVerified ? "Verified" : "Pending"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="dashboard-card bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30 shadow-xl"
          >
            <h3 className="text-gray-300 text-sm mb-2">Total Transactions</h3>
            <p className="text-3xl font-bold text-white">0</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="dashboard-card bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 shadow-xl"
          >
            <h3 className="text-gray-300 text-sm mb-2">Member Since</h3>
            <p className="text-3xl font-bold text-white">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "Recently"}
            </p>
          </motion.div>
        </div>

        {/* Payment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="dashboard-card bg-gray-800/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
        >
          <div className="text-center">
            <CreditCard className="w-16 h-16 mx-auto mb-4 text-green-400" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Ready to Make a Payment?
            </h2>
            <p className="text-gray-400 mb-6">
              Access our secure payment gateway to complete your transactions
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePayment}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
            >
              Go to Payment Methods
            </motion.button>
          </div>
        </motion.div>

        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="dashboard-card bg-gray-800/50 backdrop-blur-xl rounded-3xl p-8 mt-8 border border-white/10 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Account Details</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-700">
              <span className="text-gray-400">Name</span>
              <span className="text-white font-semibold">{user?.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-700">
              <span className="text-gray-400">Email</span>
              <span className="text-white font-semibold">{user?.email}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-700">
              <span className="text-gray-400">Account Type</span>
              <span className="text-white font-semibold">Standard</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-400">Last Login</span>
              <span className="text-white font-semibold">
                {user?.lastLogin
                  ? new Date(user.lastLogin).toLocaleString()
                  : "Just now"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;