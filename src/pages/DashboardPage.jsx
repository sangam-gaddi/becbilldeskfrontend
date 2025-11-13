import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogOut, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuthStore } from "../store/authStore";
import FeeCard from "../components/FeeCard";
import InvoiceModal from "../components/InvoiceModal";
import UserInfo from "../components/UserInfo";
import { generateMockUserData, generateFeeTypes } from "../utils/mockData";
import AnimatedTitle from "../components/AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const DashboardPage = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [mockUserData, setMockUserData] = useState(null);
  const [feeTypes, setFeeTypes] = useState([]);
  const [selectedFees, setSelectedFees] = useState({});
  const [showInvoice, setShowInvoice] = useState(false);
  const [grandTotal, setGrandTotal] = useState(0);

  const containerRef = useRef(null);

  useEffect(() => {
    const userData = generateMockUserData(user);
    const fees = generateFeeTypes();
    
    setMockUserData(userData);
    setFeeTypes(fees);
  }, [user]);

  useEffect(() => {
    if (!mockUserData) return;

    const ctx = gsap.context(() => {
      gsap.from(".dashboard-header", {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".user-welcome", {
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        delay: 0.3,
        ease: "back.out(1.7)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [mockUserData]);

  useEffect(() => {
    const total = Object.entries(selectedFees).reduce((sum, [key, selected]) => {
      if (selected) {
        const fee = feeTypes.find(f => f.id === key);
        return sum + (fee?.total || 0);
      }
      return sum;
    }, 0);

    setGrandTotal(total);
  }, [selectedFees, feeTypes]);

  const handleFeeToggle = (feeId) => {
    setSelectedFees(prev => ({
      ...prev,
      [feeId]: !prev[feeId]
    }));
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleConfirm = () => {
    if (Object.values(selectedFees).some(v => v)) {
      setShowInvoice(true);
    }
  };

  const selectedCount = Object.values(selectedFees).filter(Boolean).length;

  if (!mockUserData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="three-body">
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-black overflow-hidden"
    >
      {/* Logout Button */}
      <div className="dashboard-header fixed top-6 right-6 z-50">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 bg-violet-300 rounded-lg text-black font-general text-xs uppercase hover:bg-violet-400 transition-colors"
        >
          <span>Logout</span>
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Welcome Section */}
      <div className="user-welcome relative pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-general text-sm uppercase text-blue-50 mb-5 text-center">
            Welcome to Your Payment Portal
          </p>
          
          <AnimatedTitle
            title={`${mockUserData.name.split(' ')[0]}<b>'</b>s <br /> Dashb<b>o</b>ard`}
            containerClass="mt-5 text-center"
          />

          <div className="mt-8 text-center">
            <p className="font-circular-web text-lg text-blue-50">
              USN: {mockUserData.usn}
            </p>
            <p className="font-circular-web text-sm text-violet-50 opacity-50 mt-2">
              Manage your fee payments seamlessly
            </p>
          </div>
        </div>
      </div>

      {/* User Info Section */}
      <UserInfo userData={mockUserData} />

      {/* Fee Selection Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="font-general text-sm uppercase text-blue-50 mb-3">
            Select Fee Types
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            Choose the fees you want to pay. Click on cards to view detailed breakdown.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
          {feeTypes.map((fee, index) => (
            <FeeCard
              key={fee.id}
              fee={fee}
              isSelected={selectedFees[fee.id]}
              onToggle={() => handleFeeToggle(fee.id)}
              index={index}
            />
          ))}
        </div>

        {/* Grand Total & Confirm */}
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-2xl px-6"
          >
            <div className="bg-violet-300 backdrop-blur-xl rounded-lg p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-general text-xs uppercase text-black/70 mb-1">
                    {selectedCount} fee{selectedCount !== 1 ? 's' : ''} selected
                  </p>
                  <p className="font-circular-web text-sm text-black/50">
                    Total Amount Payable
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-zentry text-5xl font-black text-black">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full py-4 bg-black text-white font-general text-xs uppercase rounded-lg hover:bg-black/80 transition-colors flex items-center justify-center gap-2"
              >
                <span>Confirm Selection</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Invoice Modal */}
      <AnimatePresence>
        {showInvoice && (
          <InvoiceModal
            selectedFees={feeTypes.filter(f => selectedFees[f.id])}
            grandTotal={grandTotal}
            userData={mockUserData}
            onClose={() => setShowInvoice(false)}
            onProceed={() => navigate("/payment-methods")}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardPage;
