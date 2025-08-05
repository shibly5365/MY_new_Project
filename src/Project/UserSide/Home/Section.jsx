import React, { useEffect, useState } from 'react';
import {Link} from "react-router-dom"

function Section() {
  const Images=[
    "/Images/images.webp",
    "/Images/fashion.webp",
    "/Images/image4.jpg"
  ];
    const [currentImages ,setCurrentImages]=useState(0)

    useEffect(()=>{
      const ImageIntervel=setInterval(()=>{
        setCurrentImages((prive)=>(prive+1)% Images.length)
      },2000);
      return ()=>clearInterval(ImageIntervel)
    },[])
  return (
    <section
      className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${Images[currentImages]})` }}
    >
      <div className="bg-opacity-50 p-10 rounded-lg text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Fashion & Clothing</h1>
        <Link to={"/productpage"}>
        <button className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition duration-300">
         SEE MORE
        </button>
        </Link>
      </div>
    </section>
  );
}

export default Section;
