import React, { useEffect, useState } from "react";
import './style.css';
import { FaRocket, FaRocketchat } from "react-icons/fa";
import { FaHillRockslide } from "react-icons/fa6";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const threshold = window.innerHeight * .3;

      setIsVisible(scrollTop > threshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {isVisible && (
        <button className="scrolltop" onClick={scrollToTop}>
          <FaRocket className="scrollicon" />
        </button>
      )}
    </>
  );
}

export default ScrollToTop;