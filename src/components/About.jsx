import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IdCard, Lock, Loader } from "lucide-react";
import toast from "react-hot-toast";

import AnimatedTitle from "./AnimatedTitle";
import { useAuthStore } from "../store/authStore";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const [formData, setFormData] = useState({
    usn: "",
    password: "",
  });

  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();

  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });

    clipAnimation.to(
      ".login-form-container",
      {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
      },
      0
    );
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.usn, formData.password);
      toast.success("Login successful! Welcome back!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    navigate("/forgot-password");
  };

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Welcome to BecBillDESK
        </p>

        <AnimatedTitle
          title="l<b>o</b>gin to the world's <br /> largest shared p<b>a</b>yment"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>please, remember your USN registered with your account</p>
          <p className="text-gray-500">
            use LTE+ network for fast & seamless transactions...
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
          
          {/* Login Form Overlay */}
          <div className="login-form-container absolute inset-0 flex items-center justify-center">
            <div className="login-card w-full max-w-md mx-4">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="form-group relative">
                  <IdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
                  <input
                    type="text"
                    id="usn"
                    name="usn"
                    value={formData.usn}
                    onChange={(e) => {
                      const newValue = e.target.value.toUpperCase();
                      setFormData({ ...formData, usn: newValue });
                    }}
                    maxLength="10"
                    className="w-full pl-12 pr-6 py-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl text-white text-lg placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all shadow-lg uppercase"
                    placeholder="USN (e.g., 2BA23IS083)"
                    required
                  />
                </div>

                <div className="form-group relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-6 py-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl text-white text-lg placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all shadow-lg"
                    placeholder="Password"
                    required
                  />
                </div>

                {error && (
                  <p className="text-red-300 font-semibold text-sm bg-red-500/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <Loader className="w-6 h-6 animate-spin" />
                  ) : (
                    "Login"
                  )}
                </button>

                <div className="text-center space-y-2">
                  <button
                    onClick={handleForgotPassword}
                    className="text-sm text-white/90 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Forgot Password?
                  </button>
                  <p className="text-sm text-white/80">
                    Don't have an account?{" "}
                    <button
                      onClick={() => navigate("/signup")}
                      className="text-white font-semibold hover:underline"
                    >
                      Sign up
                    </button>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;