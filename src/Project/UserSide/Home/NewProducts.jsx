import React, { useEffect, useState } from "react";

function useImageSlider(images, delay = 2000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, delay);
    return () => clearInterval(interval);
  }, [images.length, delay]);

  return images[index];
}

function CustomFeaturedSection() {
  const newImages = [
    "/Images/image5.jpg",
    "/Images/image6.avif",
    "/Images/image7.jpg",
    "/Images/image11.jpeg",
  ];

  const trendingImages = [
    "/Images/image10.jpeg",
    "/Images/image8.jpeg"

  ];

  const currentNewImage = useImageSlider(newImages);
  const currentTrendingImage = useImageSlider(trendingImages);

  return (
    <div className="max-w-[1200px] mx-auto bg-gray-50 p-8 rounded-3xl flex flex-col md:flex-row gap-12 shadow-xl font-sans h-[600px]">
      <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-yellow-100 via-white to-yellow-50 rounded-2xl shadow-md overflow-hidden">
        <div className="p-8 text-center">
          <h1 className="text-4xl font-extrabold text-yellow-500 mb-2 uppercase">
            🆕 New
          </h1>
          <h2 className="text-4xl font-extrabold text-yellow-500 mb-4 uppercase">
            Arrivals
          </h2>
          <p className="text-gray-700 text-base mb-4">
            Trendy looks just dropped. Upgrade your style now.
          </p>
          <button className="px-6 py-2 bg-yellow-500 text-white font-bold uppercase rounded-md shadow-md hover:scale-105 hover:bg-yellow-600 transition-all text-base">
            Shop Now
          </button>
        </div>
        <div className="w-full h-[400px] sm:h-[500px] md:h-[600px]">
          <img
            src={currentNewImage}
            alt="New Arrivals"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-yellow-100 via-white to-yellow-50 rounded-2xl shadow-md overflow-hidden">
        
        <div className="w-full h-[200px] md:h-[300px]">
          <img
            className="w-full h-full object-cover object-center"
            src={currentTrendingImage}
            alt="Trending"
          />
        </div>

        
        <div className="p-8 text-center flex flex-col items-center">
          <h2 className="text-4xl font-extrabold text-yellow-500 mb-4 uppercase">
            🔥 Trending
          </h2>
          <p className="text-gray-700 text-base mb-4">
            Check out what’s hot right now. Our trending picks are loved by
            thousands.
          </p>
          <button className="px-6 py-2 bg-yellow-500 text-white font-bold uppercase rounded-md shadow-md hover:scale-105 hover:bg-yellow-600 transition-all text-base">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomFeaturedSection;
