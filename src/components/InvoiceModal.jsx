import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { X, ArrowRight } from "lucide-react";

const InvoiceModal = ({ selectedFees, grandTotal, userData, onClose, onProceed }) => {
  const totalRef = useRef(null);

  useEffect(() => {
    // Animate total number
    gsap.fromTo(
      totalRef.current,
      { innerText: 0 },
      {
        innerText: grandTotal,
        duration: 1.5,
        ease: "power2.out",
        snap: { innerText: 1 },
        onUpdate: function() {
          const value = Math.round(this.targets()[0].innerText);
          this.targets()[0].innerText = `₹${value.toLocaleString('en-IN')}`;
        }
      }
    );

    // Stagger fee items
    gsap.from(".invoice-item", {
      x: -30,
      opacity: 0,
      duration: 0.4,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.3,
    });
  }, [grandTotal]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-black/95 backdrop-blur-2xl rounded-lg border-hsla max-w-3xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all z-10"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Header */}
        <div className="p-8 pb-6 border-b border-white/10">
          <h1 className="bento-title special-font text-blue-50">
            Inv<b>o</b>ice Summary
          </h1>
          <p className="font-circular-web text-sm text-blue-50/50 mt-2">
            Review your fee selection
          </p>
        </div>

        {/* User info */}
        <div className="px-8 py-6 bg-violet-300/5 border-b border-white/10">
          <div className="grid grid-cols-2 gap-4 font-circular-web text-sm">
            <div>
              <p className="text-blue-50/50 mb-1">Student Name</p>
              <p className="text-blue-50">{userData.name}</p>
            </div>
            <div>
              <p className="text-blue-50/50 mb-1">USN</p>
              <p className="text-blue-50">{userData.usn}</p>
            </div>
            <div>
              <p className="text-blue-50/50 mb-1">Admission ID</p>
              <p className="text-blue-50">{userData.admissionId}</p>
            </div>
            <div>
              <p className="text-blue-50/50 mb-1">Academic Year</p>
              <p className="text-blue-50">Year {userData.academicYear}, Sem {userData.sem}</p>
            </div>
          </div>
        </div>

        {/* Fee items */}
        <div className="p-8 space-y-4">
          {selectedFees.map((fee, index) => (
            <div
              key={index}
              className="invoice-item flex justify-between items-center p-5 bg-violet-300/5 rounded-lg border border-white/10 hover:bg-violet-300/10 transition-all"
            >
              <div>
                <h3 className="font-general text-sm uppercase text-blue-50 mb-1">
                  {fee.title}
                </h3>
                <p className="font-circular-web text-xs text-blue-50/50">
                  {fee.breakdown.length} items
                </p>
              </div>
              <p className="font-zentry text-2xl font-black text-violet-300">
                ₹{fee.total.toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>

        {/* Grand total */}
        <div className="px-8 py-6 bg-violet-300/10 border-y border-white/10">
          <div className="flex justify-between items-center">
            <span className="font-general text-sm uppercase text-blue-50">
              Grand Total
            </span>
            <span
              ref={totalRef}
              className="font-zentry text-5xl font-black text-violet-300"
            >
              ₹0
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="p-8">
          <button
            onClick={onProceed}
            className="w-full py-5 bg-violet-300 text-black font-general text-xs uppercase rounded-lg hover:bg-violet-400 transition-all flex items-center justify-center gap-2"
          >
            <span>Proceed to Payment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InvoiceModal;
