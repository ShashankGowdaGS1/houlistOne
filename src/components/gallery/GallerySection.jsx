import { useState } from "react"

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

const galleryItems = [
  { img: p1, title: "Luxury Villa" },
  { img: p2, title: "Modern Apartment" },
  { img: p3, title: "Premium Residency" },
  { img: p4, title: "Skyline Towers" },
  { img: p5, title: "Green Valley Homes" },
  { img: p6, title: "Lake View Villa" },
  { img: p7, title: "Urban Townhouse" },
  { img: p8, title: "City Apartments" },
  { img: p9, title: "Luxury Penthouse" },
  { img: p10, title: "Garden Villa" },
  { img: p11, title: "Elite Residency" },
  { img: p12, title: "Sunset Apartments" },
  { img: p13, title: "Royal Heights" },
  { img: p14, title: "Green Meadows" },
  { img: p15, title: "Palm Grove Villas" },
  { img: p16, title: "Urban Nest" },
];

export default function GallerySection() {

  const [loaded,setLoaded] = useState({})

  const handleLoad = (index)=>{
    setLoaded(prev => ({...prev,[index]:true}))
  }

  return (

    <section className="py-15 bg-muted">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}

        <div className="text-center mb-16">

          <p
            className="uppercase tracking-[0.45em] text-sm mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Property Gallery
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Explore Our <br />
            <span className="font-light text-secondary">
              Featured Spaces
            </span>
          </h2>

          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />

        </div>


        {/* GRID */}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {galleryItems.map((item,i)=> (

            <div
              key={i}
              className="relative rounded-xl overflow-hidden group hover:-translate-y-3 transition-all duration-500"
              style={{ boxShadow:"var(--shadow-card)" }}
            >

              {/* Skeleton Loader */}

              {!loaded[i] && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
              )}

              {/* IMAGE */}

              <img
                src={item.img}
                alt={item.title}
                loading={i < 4 ? "eager" : "lazy"}
                onLoad={()=>handleLoad(i)}
                className={`w-full h-[280px] object-cover transition duration-700 group-hover:scale-110
                ${loaded[i] ? "opacity-100" : "opacity-0"}`}
              />

              {/* OVERLAY */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

              {/* CONTENT */}

              <div className="absolute bottom-5 left-5 right-5 text-white">

                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )

}