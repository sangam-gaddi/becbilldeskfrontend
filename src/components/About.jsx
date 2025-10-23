import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useState } from "react";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const [formData, setFormData] = useState({
    usn: "",
    password: "",
  });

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

    // Animate the login form to fade out as the image zooms
    clipAnimation.to(
      ".login-form-container",
      {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
      },
      0 // Start at the same time as the zoom animation
    );
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", formData);
    // Add your login logic here
  };

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Welcome to BecBillDESK
        </p>

        <AnimatedTitle
          title="l<b>o</b>gin the world's <br /> largest shared p<b>a</b>yment"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>please, remember the email registered with your usn</p>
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
                <div className="form-group">
                  <input
                    type="text"
                    id="usn"
                    name="usn"
                    value={formData.usn}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl text-white text-lg placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all shadow-lg"
                    placeholder="USN"
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-xl text-white text-lg placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all shadow-lg"
                    placeholder="Password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl text-lg"
                >
                  Login
                </button>

                <div className="text-center">
                  <a 
                    href="#" 
                    className="text-sm text-white/90 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Forgot Password?
                  </a>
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