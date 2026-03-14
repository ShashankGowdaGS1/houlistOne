import { FiMapPin, FiHome, FiTag, FiArrowRight } from "react-icons/fi";

const PropertySearch = () => {
  return (
    <div className="mt-8">

      {/* Tabs */}
      <div className="flex gap-4 mb-2">
        <button className="bg-primary-light text-white px-6 py-3 rounded-md font-medium">
          Sell
        </button>

        <button className="bg-secondary text-white px-6 py-3 rounded-md font-medium">
          Buy
        </button>
      </div>

      {/* Search Box */}
      <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden">

        {/* Location */}
        <div className="flex flex-col gap-2 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-200 flex-1">
          
          <div className="flex items-center gap-2 text-gray-800 font-semibold">
            <FiMapPin className="text-primary" />
            Location
          </div>

          <input
            type="text"
            placeholder="Grad Ave, Los Angeles"
            className="outline-none text-sm text-gray-500 border-b border-gray-200 pb-1"
          />

        </div>


        {/* Property Type */}
        <div className="flex flex-col gap-2 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-200 flex-1">
          
          <div className="flex items-center gap-2 text-gray-800 font-semibold">
            <FiHome className="text-secondary" />
            Property Type
          </div>

          <input
            type="text"
            placeholder="Grad Ave, Los Angeles"
            className="outline-none text-sm text-gray-500 border-b border-gray-200 pb-1"
          />

        </div>


        {/* Price */}
        <div className="flex flex-col gap-2 px-6 py-4 flex-1">
          
          <div className="flex items-center gap-2 text-gray-800 font-semibold">
            <FiTag className="text-primary-light" />
            Price
          </div>

          <input
            type="text"
            placeholder="$1200 - $1400"
            className="outline-none text-sm text-gray-500 border-b border-gray-200 pb-1"
          />

        </div>


        {/* Search Button */}
        <button className="bg-secondary text-white px-8 flex items-center justify-center">
          <FiArrowRight size={22} />
        </button>

      </div>

    </div>
  );
};

export default PropertySearch;