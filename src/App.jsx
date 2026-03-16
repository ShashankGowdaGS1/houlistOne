import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Preloader from "./components/ui/Preloader";
import PreloaderOne from "./components/ui/PreloaderOne";

import ScrollToTop from "./components/ui/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Property from "./pages/Property";
import ConsultationPopup from "./components/ui/ConsultationPopup";
import ScrollTopButton from "./components/ui/ScrollTopButton";
import WhatsappButton from "./components/ui/WhatsappButton";
import Chatbot from "./components/ui/Chatbot";

function App() {
  return (
    <>
      {/* <Preloader /> */}

      <PreloaderOne />

      <ConsultationPopup />

      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/property" element={<Property />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <WhatsappButton />

      <ScrollTopButton />

      <Chatbot />

      <Footer />
    </>
  );
}

export default App;