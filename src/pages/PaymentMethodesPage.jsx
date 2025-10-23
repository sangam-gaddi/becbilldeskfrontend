import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  Smartphone,
  Building2,
  Download,
  ArrowLeft,
} from "lucide-react";
import gsap from "gsap";

const PaymentMethodsPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(
      ".payment-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" }
    );
  }, []);

  const paymentMethods = [
    {
      icon: CreditCard,
      title: "Credit/Debit Card",
      description: "Visa, Mastercard, Amex accepted",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Smartphone,
      title: "UPI Payment",
      description: "PhonePe, Google Pay, Paytm",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Building2,
      title: "Net Banking",
      description: "All major banks supported",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center space-x-2 text-green-400 hover:text-green-300 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-white mb-2">Payment Methods</h1>
          <p className="text-gray-400">Choose your preferred payment method</p>
        </motion.div>

        {/* Payment Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {paymentMethods.map((method, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="payment-card bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl cursor-pointer transition-all hover:border-green-500/50"
            >
              <div
                className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-lg flex items-center justify-center mb-4`}
              >
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {method.title}
              </h3>
              <p className="text-gray-400 text-sm">{method.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Download Receipt Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="payment-card bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-3xl p-8 border border-green-500/30 shadow-2xl"
        >
          <div className="text-center">
            <Download className="w-16 h-16 mx-auto mb-4 text-green-400" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Transaction Complete?
            </h2>
            <p className="text-gray-300 mb-6">
              Download your payment receipt for your records
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/download-receipt")}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 inline-flex items-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download Receipt</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="payment-card bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl"
          >
            <h3 className="text-lg font-bold text-white mb-3">
              🔒 Secure Payments
            </h3>
            <p className="text-gray-400 text-sm">
              All transactions are encrypted and secured with industry-standard
              SSL certificates
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="payment-card bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl"
          >
            <h3 className="text-lg font-bold text-white mb-3">
              ⚡ Instant Processing
            </h3>
            <p className="text-gray-400 text-sm">
              Your payments are processed instantly and receipts are generated
              immediately
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsPage;