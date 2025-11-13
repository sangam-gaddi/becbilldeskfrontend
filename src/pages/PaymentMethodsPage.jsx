import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, CreditCard, Smartphone, Building } from "lucide-react";
import gsap from "gsap";

const PaymentMethodsPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(
      ".payment-card",
      { opacity: 0, y: 50, rotationX: 45 },
      { opacity: 1, y: 0, rotationX: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)" }
    );
  }, []);

  const paymentMethods = [
    { icon: CreditCard, name: "Credit/Debit Card", color: "from-blue-500 to-blue-600" },
    { icon: Smartphone, name: "UPI Payment", color: "from-purple-500 to-purple-600" },
    { icon: Building, name: "Net Banking", color: "from-orange-500 to-orange-600" },
  ];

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

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-4">
            Payment Methods
          </h1>
          <p className="text-white/70 text-lg">
            Choose your preferred payment method
          </p>
        </motion.div>

        {/* Payment methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {paymentMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className="payment-card bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 mx-auto`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-center font-semibold text-lg">{method.name}</h3>
              </div>
            );
          })}
        </div>

        {/* Download receipt CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-3xl border border-green-500/30 p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Payment Successful!
          </h2>
          <p className="text-white/70 mb-8">
            Your transaction has been processed. Download your receipt below.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/download-receipt")}
            className="px-12 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-xl rounded-2xl shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 flex items-center justify-center gap-3 mx-auto"
          >
            <Download className="w-6 h-6" />
            <span>Download Receipt</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentMethodsPage;