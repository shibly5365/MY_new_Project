import React, { useState, useEffect } from "react";

function Category() {
  const images = [
    "/Images/newImages.jpeg",
    "/Images/image2.jpg",
    "/Images/image1.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000); 

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 p-6 h-screen">
      <div className="grid grid-rows-2 gap-4">

        <div className="relative bg-blue-100 rounded-lg overflow-hidden flex items-center justify-center h-full cursor-pointer shadow-xl">
          <img
            src={images[currentIndex]}
            alt="Women"
            className="absolute w-full h-full object-cover transition-opacity duration-1000"
          />
          <div className="relative z-10 text-center text-gray-50 p-4  bg-opacity-40 rounded">
            <h4 className="text-sm font-semibold">2024 Party</h4>
            <h1 className="text-2xl font-bold">Women</h1>
            <button className="mt-4 px-4 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
              SEE MORE
            </button>
          </div>
        </div>

        {/* Men Section */}
        <div className="relative bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
          <img
            src="/Images/newEidted.jpg"
            alt="Men"
            className="absolute w-full h-full object-cover"
          />
          <div className="relative z-10 text-center text-white p-4 bg-opacity-40 rounded">
            <h4 className="text-sm font-semibold">2024 Trend</h4>
            <h1 className="text-2xl font-bold">Men</h1>
            <button className="mt-4 px-4 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
              SEE MORE
            </button>
          </div>
        </div>
      </div>

      {/* Collection Section */}
      <div className="relative bg-gray-300 rounded-lg overflow-hidden flex items-center justify-center">
        <img
          src="https://via.placeholder.com/500x600?text=Collection"
          alt="Collection"
          className="absolute w-full h-full object-cover"
        />
        <div className="relative z-10 text-center text-white p-6 bg-black bg-opacity-40 rounded">
          <h4 className="text-sm font-semibold">2024 Party</h4>
          <h1 className="text-3xl font-bold">Collection</h1>
          <p className="text-sm tracking-wide mt-1">TREND ALERT</p>
          <button className="mt-4 px-4 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
            SEE MORE
          </button>
        </div>
      </div>
    </div>
  );
}

export default Category;
