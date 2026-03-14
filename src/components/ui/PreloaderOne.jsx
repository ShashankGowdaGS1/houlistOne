import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiX } from "react-icons/fi";

const PreloaderOne = () => {

  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {

    setLoading(true);
    setFade(false);

    const timer = setTimeout(() => {

      setFade(true);

      setTimeout(() => {
        setLoading(false);
      }, 500);

    }, 3500);

    return () => clearTimeout(timer);

  }, [location.pathname]);

  if (!loading) return null;

  const words = "HPP PROPERTIES".split("");

  return (

    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-primary transition-opacity duration-500 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >

      {/* Close button */}
      <button
        onClick={() => setLoading(false)}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-white"
      >
        <FiX size={18} />
      </button>

      <div className="flex flex-col items-center gap-16">

        {/* Loader Ring */}
        <div className="loader-ring"></div>

        {/* Text Animation */}
        <div className="relative flex flex-wrap justify-center text-center
          text-[20px] sm:text-[30px] md:text-[40px] lg:text-[50px]
          tracking-[0.18em] font-secondary px-4 gap-6">

            {/* Layer 1 → Orange outline hollow */}
            <div className="absolute flex gap-2 holo-text">
              {words.map((word, i) => (
                <span key={i}>{word}</span>
              ))}
            </div>

            {/* Layer 2 → Blue rotating letters */}
            <div className="flex gap-2 text-primary-light">
              {words.map((word, i) => (
                <span
                  key={i}
                  className="rotate-in"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {word}
                </span>
              ))}
            </div>

          </div>

      </div>

    </div>

  );

};

export default PreloaderOne;