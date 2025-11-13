import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { User, Mail, Lock, Loader, IdCard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import toast from "react-hot-toast";

import Input from "../components/Input";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [usn, setUsn] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { signup, error, isLoading } = useAuthStore();

  useEffect(() => {
    gsap.to(".blurred-background", {
      opacity: 1,
      duration: 0.5,
    });

    gsap.fromTo(
      ".auth-card",
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
    );
  }, []);

  const handleSignUp = async (e) => {
    e.preventDefault();

    try {
      await signup(email, password, name, usn);
      toast.success("Account created successfully!");
      navigate("/verify-email");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="auth-card max-w-md w-full mx-4 bg-gray-900/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10 z-10"
      >
        <div className="p-8">
          <h2 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
            Create Account
          </h2>
          <p className="text-gray-400 text-center mb-8">
            Join BecBillDESK today
          </p>

          <form onSubmit={handleSignUp}>
            <Input
              icon={User}
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              icon={IdCard}
              type="text"
              placeholder="USN (e.g., 2BA23IS083)"
              value={usn}
              onChange={(e) => setUsn(e.target.value.toUpperCase())}
              required
              maxLength="10"
            />
            <Input
              icon={Mail}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              icon={Lock}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="text-red-500 font-semibold mb-4 text-sm bg-red-500/10 px-4 py-2 rounded-lg">
                {error}
              </p>
            )}

            <PasswordStrengthMeter password={password} />

            <motion.button
              className="mt-5 w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader className="animate-spin mx-auto size-6" />
              ) : (
                "Sign Up"
              )}
            </motion.button>
          </form>
        </div>

        <div className="px-8 py-4 bg-gray-900/50 backdrop-blur-sm flex justify-center border-t border-white/5">
          <p className="text-sm text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-green-400 hover:underline font-semibold">
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;