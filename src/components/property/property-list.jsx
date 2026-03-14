import { useState } from "react";

import p1 from "../../assets/images/gallery/pro-01.jpg";
import p2 from "../../assets/images/gallery/pro-02.jpg";
import p3 from "../../assets/images/gallery/pro-03.jpg";
import p4 from "../../assets/images/gallery/pro-04.jpg";
import p5 from "../../assets/images/gallery/pro-05.jpg";
import p6 from "../../assets/images/gallery/pro-06.jpg";
import p7 from "../../assets/images/gallery/pro-07.jpg";
import p8 from "../../assets/images/gallery/pro-08.jpg";
import p9 from "../../assets/images/gallery/pro-09.jpg";
import p10 from "../../assets/images/gallery/pro-10.jpg";
import p11 from "../../assets/images/gallery/pro-11.jpg";
import p12 from "../../assets/images/gallery/pro-12.jpg";
import p13 from "../../assets/images/gallery/pro-13.jpg";
import p14 from "../../assets/images/gallery/pro-14.jpg";
import p15 from "../../assets/images/gallery/pro-15.jpg";
import p16 from "../../assets/images/gallery/pro-16.jpg";

const properties = [
  { id: 1, image: p1, title: "Modern Family Villa", location: "Bangalore", price: "₹2.3 Cr", pdf:"/layouts/layout1.pdf"},
  { id: 2, image: p2, title: "Luxury Apartment", location: "Whitefield", price: "₹1.4 Cr", pdf:"/layouts/layout2.pdf"},
  { id: 3, image: p3, title: "Premium Residency", location: "Electronic City", price: "₹1.8 Cr", pdf:"/layouts/layout3.pdf"},
  { id: 4, image: p4, title: "Skyline Towers", location: "Hebbal", price: "₹2.8 Cr", pdf:"/layouts/layout4.pdf"},
  { id: 5, image: p5, title: "Green Valley Homes", location: "Yelahanka", price: "₹95 Lakh", pdf:"/layouts/layout5.pdf"},
  { id: 6, image: p6, title: "Lake View Villa", location: "Indiranagar", price: "₹3.1 Cr", pdf:"/layouts/layout6.pdf"},
  { id: 7, image: p7, title: "Urban Townhouse", location: "Marathahalli", price: "₹1.9 Cr", pdf:"/layouts/layout7.pdf"},
  { id: 8, image: p8, title: "City Apartments", location: "JP Nagar", price: "₹1.2 Cr", pdf:"/layouts/layout8.pdf"},
  { id: 9, image: p9, title: "Luxury Penthouse", location: "Sarjapur", price: "₹2.9 Cr", pdf:"/layouts/layout9.pdf"},
  { id: 10, image: p10, title: "Garden Villa", location: "Mysore Road", price: "₹1.7 Cr", pdf:"/layouts/layout10.pdf"},
  { id: 11, image: p11, title: "Elite Residency", location: "BTM Layout", price: "₹1.5 Cr", pdf:"/layouts/layout11.pdf"},
  { id: 12, image: p12, title: "Sunset Apartments", location: "Bellandur", price: "₹1.1 Cr", pdf:"/layouts/layout12.pdf"},
  { id: 13, image: p13, title: "Royal Heights", location: "HSR Layout", price: "₹2.2 Cr", pdf:"/layouts/layout13.pdf"},
  { id: 14, image: p14, title: "Green Meadows", location: "Kanakapura Road", price: "₹1.6 Cr", pdf:"/layouts/layout14.pdf"},
  { id: 15, image: p15, title: "Palm Grove Villas", location: "KR Puram", price: "₹2.4 Cr", pdf:"/layouts/layout15.pdf"},
  { id: 16, image: p16, title: "Urban Nest", location: "Bannerghatta Road", price: "₹1.3 Cr", pdf:"/layouts/layout16.pdf"},
];

const cardsPerPage = 6;

export default function PropertyList() {

  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentProperties = properties.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(properties.length / cardsPerPage);

  const downloadLayout = (pdf) => {
    const link = document.createElement("a");
    link.href = pdf;
    link.download = "property-layout.pdf";
    link.click();
  };

  const openForm = (property) => {
    setSelectedProperty(property);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Appointment request submitted successfully!");

    setShowForm(false);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-12">
          <p className="uppercase tracking-[0.45em] text-sm mb-4" style={{ color: "var(--color-primary)" }}>
            Property Listings
          </p>

          <h2 className="text-5xl font-bold" style={{ color: "var(--color-primary)" }}>
            Explore Available <span className="font-light text-secondary">Properties</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {currentProperties.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>

              <img src={p.image} alt={p.title} className="w-full h-[260px] object-cover"/>

              <div className="flex gap-4 p-6">

                <button
                  onClick={() => downloadLayout(p.pdf)}
                  className="flex-1 py-3 rounded-xl text-white font-medium"
                  style={{ background: "var(--color-primary)" }}
                >
                  Download Layout
                </button>

                <button
                  onClick={() => openForm(p)}
                  className="flex-1 py-3 rounded-xl border font-medium"
                  style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
                >
                  Book Appointment
                </button>

              </div>

              <div className="px-6 pb-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-gray-500">{p.location}</p>
                <p className="font-bold text-lg mt-1" style={{ color: "var(--color-primary)" }}>
                  {p.price}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* PAGINATION */}
        <div className="flex justify-center mt-12 gap-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded ${currentPage === i + 1 ? "text-white" : "border"}`}
              style={currentPage === i + 1 ? { background: "var(--color-primary)" } : {}}
            >
              {i + 1}
            </button>
          ))}
        </div>

      </section>

      {/* APPOINTMENT FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-xl w-[420px] animate-fadeIn">

            <h2 className="text-xl font-semibold mb-4">
              Book Appointment
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Property: {selectedProperty?.title}
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>

              <input type="text" placeholder="Full Name" required className="w-full border p-3 rounded"/>

              <input type="email" placeholder="Email Address" required className="w-full border p-3 rounded"/>

              <input type="tel" placeholder="Phone Number" required className="w-full border p-3 rounded"/>

              <input type="date" required className="w-full border p-3 rounded"/>

              <textarea rows="3" placeholder="Message" className="w-full border p-3 rounded"></textarea>

              <div className="flex gap-3 pt-2">

                <button
                  type="submit"
                  className="flex-1 py-3 rounded text-white"
                  style={{ background: "var(--color-secondary)" }}
                >
                  Submit
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 border rounded"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}