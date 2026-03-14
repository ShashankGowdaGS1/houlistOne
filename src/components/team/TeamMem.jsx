import team1 from "../../assets/images/team/team-01.png";
import team2 from "../../assets/images/team/team-02.png";
import team3 from "../../assets/images/team/team-03.png";
import team4 from "../../assets/images/team/team-04.png";
import team5 from "../../assets/images/team/team-05.png";
import team6 from "../../assets/images/team/team-06.png";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";

import { FiMail, FiPhone } from "react-icons/fi";

const team = [
  {
    img: team1,
    name: "Vinnay Duya",
    role: "Ex Advisor",
  },
  {
    img: team2,
    name: "Jane Cooper",
    role: "Broker & Advisor",
  },
  {
    img: team3,
    name: "Jon Kayno",
    role: "CEO & Director",
  },
  {
    img: team4,
    name: "Elanor Pena",
    role: "Ex CEO & Director",
  },
  {
    img: team5,
    name: "Courtney Hary",
    role: "Ex Director",
  },
  {
    img: team6,
    name: "Guy Hawkins",
    role: "Ex Broker",
  },
];

export default function TeamMem() {
  return (
    <section className="py-28 bg-[#f7f7f7]">
      <div className="max-w-[1300px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">
          <p className="tracking-[6px] uppercase text-primary mb-4">
            Expertise Is Here
          </p>

          <h2 className="text-5xl font-bold text-secondary mb-6">
            Our Exclusive <span className="font-light">Agents</span>
          </h2>

          <div className="w-40 h-[6px] bg-orange-400 rounded-full mx-auto"></div>
        </div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">

          {team.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md group overflow-hidden transition-all duration-500 hover:shadow-xl"
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Social icons */}
              <div className="bg-[#f4f4f4] grid grid-cols-5 text-gray-500">

                {[FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter, FaPinterestP].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-center py-3 border cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white"
                    >
                      <Icon />
                    </div>
                  )
                )}

              </div>

              {/* Content */}
              <div className="px-8 py-6 relative">

                <h3 className="text-2xl font-semibold text-primary">
                  {item.name}
                </h3>

                <p className="text-orange-500 mt-1">{item.role}</p>

                {/* Contact Icons */}
                <div className="absolute right-6 top-6 flex gap-3">

                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white cursor-pointer transition-all duration-300 hover:bg-secondary">
                    <FiMail />
                  </div>

                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white cursor-pointer transition-all duration-300 hover:bg-secondary">
                    <FiPhone />
                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}