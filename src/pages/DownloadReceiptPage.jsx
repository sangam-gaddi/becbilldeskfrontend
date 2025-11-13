import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, CheckCircle, Calendar, User, Hash, Building } from "lucide-react";
import gsap from "gsap";
import { useAuthStore } from "../store/authStore";

const DownloadReceiptPage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const receiptRef = useRef(null);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      ".receipt-container",
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    );

    // Stagger receipt items
    gsap.from(".receipt-item", {
      x: -30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      delay: 0.5,
      ease: "power3.out",
    });
  }, []);

  const handleDownload = () => {
    // Placeholder for actual PDF generation
    gsap.to(".download-btn", {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        alert("Receipt download feature will be implemented with PDF generation!");
      }
    });
  };

  const transactionId = `TXN${Date.now().toString().slice(-10)}`;
  const transactionDate = new Date().toLocaleString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-emerald-300 hover:text-emerald-200 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Dashboard</span>
        </motion.button>

        {/* Receipt */}
        <div className="receipt-container bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
          {/* Success Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 500 }}
            >
              <CheckCircle className="w-20 h-20 text-white mx-auto mb-4" strokeWidth={2.5} />
            </motion.div>
            <h1 className="text-4xl font-black text-white mb-2">Payment Successful!</h1>
            <p className="text-green-100 text-lg">Your transaction has been completed</p>
          </div>

          {/* Receipt Content */}
          <div ref={receiptRef} className="p-8">
            {/* Transaction Info */}
            <div className="mb-8 pb-8 border-b-2 border-dashed border-gray-300">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Transaction Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="receipt-item flex items-start gap-3">
                  <Hash className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Transaction ID</p>
                    <p className="text-gray-900 font-bold">{transactionId}</p>
                  </div>
                </div>
                <div className="receipt-item flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Date & Time</p>
                    <p className="text-gray-900 font-bold">{transactionDate}</p>
                  </div>
                </div>
                <div className="receipt-item flex items-start gap-3">
                  <User className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Student Name</p>
                    <p className="text-gray-900 font-bold">{user?.name}</p>
                  </div>
                </div>
                <div className="receipt-item flex items-start gap-3">
                  <Building className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <p className="text-gray-500 text-sm mb-1">USN</p>
                    <p className="text-gray-900 font-bold">{user?.usn}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Summary</h2>
              <div className="space-y-4">
                <div className="receipt-item flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">College Fees</span>
                  <span className="text-gray-900 font-bold">₹110,000</span>
                </div>
                <div className="receipt-item flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Development Fees</span>
                  <span className="text-gray-900 font-bold">₹20,000</span>
                </div>
                <div className="receipt-item flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Examination Fees</span>
                  <span className="text-gray-900 font-bold">₹4,200</span>
                </div>
                <div className="receipt-item flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Hostel Fees</span>
                  <span className="text-gray-900 font-bold">₹59,000</span>
                </div>
              </div>
            </div>

            {/* Grand Total */}
            <div className="receipt-item bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-white text-2xl font-bold">Total Amount Paid</span>
                <span className="text-white text-4xl font-black">₹193,200</span>
              </div>
            </div>

            {/* Download Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownload}
              className="download-btn w-full py-5 px-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-xl rounded-2xl shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              <span>Download Receipt (PDF)</span>
            </motion.button>

            {/* Footer Note */}
            <p className="text-center text-gray-500 text-sm mt-6">
              This is a computer-generated receipt. No signature required.
            </p>
          </div>

          {/* BecBillDESK Footer */}
          <div className="bg-gray-100 px-8 py-6 text-center border-t border-gray-200">
            <p className="text-gray-700 font-semibold text-lg mb-1">BecBillDESK</p>
            <p className="text-gray-500 text-sm">Bangalore Engineering College</p>
            <p className="text-gray-400 text-xs mt-2">For queries, contact: support@becbilldesk.edu.in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadReceiptPage;