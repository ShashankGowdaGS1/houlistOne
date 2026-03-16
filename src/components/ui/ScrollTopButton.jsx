import { useState, useEffect } from "react";
import { BsArrowUp } from "react-icons/bs";

export default function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShow(true);
      else setShow(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-40 right-8 z-50 group">

      {/* Pulse Rings */}

      <span className="absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-40 animate-ping"></span>

      <span className="absolute inline-flex h-full w-full rounded-full bg-primary-light opacity-40 animate-ping [animation-delay:0.8s]"></span>

      {/* Button */}

      <button
        onClick={scrollToTop}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-primary-light text-white shadow-lg transition-all duration-300 group-hover:bg-secondary"
      >
        <BsArrowUp className=" size-5 transition-transform duration-500 group-hover:rotate-[360deg]" />
      </button>
    </div>
  );
}