import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import propertyImg from "../../assets/images/resource/consultation-01.jpg";

export default function ConsultationPopup({ forceOpen = false, onClose }) {

  const [open, setOpen] = useState(false);

  // Auto popup on first visit
  useEffect(() => {
    const shown = sessionStorage.getItem("consultationShown");

    if (!shown) {
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem("consultationShown", "true");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  // Allow chatbot to trigger popup
  useEffect(() => {
    if (forceOpen) setOpen(true);
  }, [forceOpen]);

  const closePopup = () => {
    setOpen(false);
    if (onClose) onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999] p-4">

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-white rounded-2xl overflow-hidden shadow-xl grid md:grid-cols-2 max-w-4xl w-full relative min-h-[460px]"
      >

        {/* Close Button */}
        <button
          onClick={closePopup}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 text-xl"
        >
          ✕
        </button>

        {/* Image Section */}
        <div className="hidden md:block h-full">
          <img
            src={propertyImg}
            alt="Consultation"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Form Section */}
        <div className="p-9 flex flex-col justify-center">

          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Book Free Consultation
          </h2>

          <p className="text-gray-500 mb-6">
            Speak with our property experts and find your perfect home.
          </p>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Full Name *"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            />

            <input
              type="tel"
              placeholder="Phone Number *"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            />

            <input
              type="email"
              placeholder="Email Address (Optional)"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            />

            <div>
              <label className="text-sm text-gray-500 mb-1 block">
                Preferred Consultation Date
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
              />
            </div>

            <textarea
              rows="3"
              placeholder="Your message or property interest..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
            />

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary/90 transition"
            >
              Book Consultation
            </button>

          </form>

        </div>

      </motion.div>

    </div>
  );
}