import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { Lock, Loader, CheckCircle } from "lucide-react";
import gsap from "gsap";
import toast from "react-hot-toast";

import Input from "../components/Input";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";

const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { token } = useParams();
  const navigate = useNavigate();

  const { resetPassword, error, isLoading, message } = useAuthStore();

  useEffect(() => {
    // GSAP animation for background blur effect
    gsap.to(".blurred-background", {
      opacity: 1,
      duration: 0.5,
    });

    // GSAP entrance animation for the card
    gsap.fromTo(
      ".auth-card",
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    try {
      await resetPassword(token, password);
      
      // Success animation
      gsap.to(".auth-card", {
        scale: 1.05,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
      });

      toast.success("Password reset successfully! Redirecting to login...");
      
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Blurred Background */}
      <div className="blurred-background absolute inset-0 opacity-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter blur-2xl"
          style={{
            backgroundImage: "url('/img/about.webp')",
            transform: "scale(1.1)",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Auth Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="auth-card max-w-md w-full mx-4 bg-gray-900/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10 z-10"
      >
        <div className="p-8">
          {/* Icon Header */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30, delay: 0.2 }}
            className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Lock className="w-8 h-8 text-white" />
          </motion.div>

          <h2 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
            Reset Password
          </h2>
          <p className="text-gray-400 text-center mb-8">
            Enter your new password below
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-red-500 font-semibold mb-4 text-sm bg-red-500/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-red-500/20"
            >
              {error}
            </motion.div>
          )}

          {message && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-green-500 font-semibold mb-4 text-sm bg-green-500/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-green-500/20 flex items-center"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              {message}
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              icon={Lock}
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              icon={Lock}
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {/* Password Strength Meter */}
            {password && <PasswordStrengthMeter password={password} />}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader className="w-6 h-6 animate-spin mx-auto" />
              ) : (
                "Set New Password"
              )}
            </motion.button>
          </form>
        </div>

        <div className="px-8 py-4 bg-gray-900/50 backdrop-blur-sm flex justify-center border-t border-white/5">
          <p className="text-sm text-gray-400">
            Remember your password?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-green-400 hover:underline font-semibold"
            >
              Back to Login
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPasswordPage;