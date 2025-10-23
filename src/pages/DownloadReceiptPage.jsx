import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Download, CheckCircle, ArrowLeft, Printer } from "lucide-react";
import gsap from "gsap";

import { useAuthStore } from "../store/authStore";

const DownloadReceiptPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    gsap.fromTo(
      ".receipt-card",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
    );
  }, []);

  const handleDownload = () => {
    // Placeholder for download functionality
    alert("Receipt download feature coming soon!");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate("/payment-methods")}
            className="flex items-center space-x-2 text-green-400 hover:text-green-300 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Payment Methods</span>
          </button>
        </motion.div>

        {/* Success Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30, delay: 0.2 }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
          <p className="text-gray-400">Your transaction has been completed</p>
        </motion.div>

        {/* Receipt Card */}
        <motion.div
          className="receipt-card bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Receipt Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">BecBillDESK</h2>
              <p className="text-green-100">Payment Receipt</p>
            </div>
          </div>

          {/* Receipt Body */}
          <div className="p-8 space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Transaction ID</span>
                <span className="font-mono text-gray-900 font-semibold">
                  TXN{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Date & Time</span>
                <span className="text-gray-900 font-semibold">
                  {new Date().toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Payment Method</span>
                <span className="text-gray-900 font-semibold">UPI Payment</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Status</span>
                <span className="text-green-600 font-semibold flex items