import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

const FeeCard = ({ fee, isSelected, onToggle, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.98, .98, .98)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  const handleCardClick = (e) => {
    if (e.target.closest('.checkbox-wrapper')) return;
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative border-hsla overflow-hidden rounded-md transition-all duration-300 cursor-pointer"
      style={{ transform: transformStyle }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${
        isSelected 
          ? 'bg-gradient-to-br from-violet-500/20 to-blue-500/20' 
          : 'bg-gradient-to-br from-violet-300/5 to-blue-300/5'
      }`} />

      {/* Content */}
      <div className="relative z-10 p-6 md:p-8">
        {/* Header with checkbox */}
        <div className="flex items-start justify-between mb-6">
          <h1 className="bento-title special-font text-blue-50 pr-4">
            {fee.title}
          </h1>

          {/* Custom Checkbox */}
          <div 
            className="checkbox-wrapper flex-shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
          >
            <div className={`
              w-10 h-10 rounded-lg border-2 flex items-center justify-center 
              transition-all duration-300 cursor-pointer
              ${isSelected 
                ? 'bg-violet-300 border-violet-300 scale-110' 
                : 'bg-transparent border-white/30 hover:border-white/50 hover:bg-white/5'
              }
            `}>
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-6 h-6 text-black" strokeWidth={3} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Expand indicator */}
        <div className="flex items-center justify-between mb-4 opacity-70 hover:opacity-100 transition-opacity">
          <p className="font-circular-web text-sm text-blue-50">
            {isExpanded ? 'Hide' : 'View'} Breakdown
          </p>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-blue-50" />
          </motion.div>
        </div>

        {/* Expandable details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-5 mb-6 border border-white/10">
                <h4 className="font-general text-xs uppercase text-violet-50 mb-4">
                  Fee Breakdown
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                  {fee.breakdown.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex justify-between items-center text-sm font-circular-web"
                    >
                      <span className="text-blue-50/70">{item.name}</span>
                      <span className="text-blue-50 font-semibold">
                        ₹{item.amount.toLocaleString('en-IN')}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Total amount */}
        <div className="flex items-end justify-between pt-4 border-t border-white/10">
          <span className="font-general text-xs uppercase text-blue-50/50">Total Amount</span>
          <span className="font-zentry text-4xl font-black text-violet-300">
            ₹{fee.total.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default FeeCard;
