import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import Story from "../components/Story";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FeeStructureModal from "../components/FeeStructureModal";

import { useAuthStore } from "../store/authStore";

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const { isAuthenticated, user } = useAuthStore();
  const navigate = useNavigate();
  const [showFeeStructure, setShowFeeStructure] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user?.isVerified) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <Navbar onFeeStructureClick={() => setShowFeeStructure(true)} />
      <Hero />
      <About />
      <Features />
      <Story onFeeStructureClick={() => setShowFeeStructure(true)} />
      <Contact />
      <Footer />

      <AnimatePresence>
        {showFeeStructure && (
          <FeeStructureModal
            isOpen={showFeeStructure}
            onClose={() => setShowFeeStructure(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default HomePage;
