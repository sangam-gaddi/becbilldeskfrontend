import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { useNavigate, useLocation } from "react-router-dom";

import Button from "./Button";

const navItems = [
  { name: "Payment Methods", id: "features" },
  { name: "Fee Structure", id: "fee-structure" },
  { name: "Forgot Password", id: "forgot-password" },
  { name: "Login", id: "about" },
  { name: "Contact", id: "contact" },
];

const Navbar = ({ onFeeStructureClick }) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [lastScrollY, setLastScrollY] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      navContainerRef.current.classList.remove("floating-nav");
    } else {
      navContainerRef.current.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  const handleNavClick = (item) => {
    if (item.name === "Fee Structure") {
      onFeeStructureClick();
    } else if (item.name === "Forgot Password") {
      navigate("/forgot-password");
    } else if (item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isHomePage = location.pathname === "/";

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          {/* Notification Button (only on homepage) */}
          <div className="flex items-center gap-7">
            {isHomePage && (
              <Button
                id="notification-button"
                title="Notifications"
                rightIcon={<TiLocationArrow />}
                containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
                onClick={() => {
                  const storySection = document.getElementById('story');
                  if (storySection) {
                    storySection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              />
            )}
          </div>

          {/* Navigation Links and Buttons */}
          <div className="flex h-full items-center gap-7">
            {isHomePage && (
              <div className="hidden md:flex items-center">
                {navItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleNavClick(item)}
                    className="nav-hover-btn"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}

            {isHomePage && (
              <button
                onClick={() => navigate("/signup")}
                className="hidden md:flex items-center justify-center gap-1 bg-yellow-300 px-4 py-2 rounded-lg text-black font-general text-xs uppercase hover:bg-yellow-400 transition-colors"
              >
                <span>Sign Up</span>
                <TiLocationArrow />
              </button>
            )}

            <button
              onClick={toggleAudioIndicator}
              className="flex items-center space-x-0.5"
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                loop
              />
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", {
                    active: isIndicatorActive,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
