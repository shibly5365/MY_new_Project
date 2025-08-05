import React, { useEffect, useState } from "react";
import Navbar from "../Home/Navbar";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 14;
  const [isPaused, setIsPaused] = useState(false);

  const navigate=useNavigate()

  useEffect(() => {
    axios
      .get("http://localhost:3001/Product")
      .then((response) => {
        const grouped = {};
        response.data.forEach((product) => {
          if (!grouped[product.category]) {
            grouped[product.category] = [];
          }
          grouped[product.category].push(product);
        });
        const mixed = interleaveAll(Object.values(grouped));
        setProducts(mixed);
      })
      .catch((error) => console.log("Error Loading Proudcts".error));
  }, []);

  const interleaveAll = (arrays) => {
    const result = [];
    let i = 0;
    while (arrays.some((arr) => arr.length > i)) {
      for (let arr of arrays) {
        if (arr[i]) result.push(arr[i]);
      }
      i++;
    }
    return result;
  };

  const totalPages = Math.ceil(products.length / productsPerPage);

  useEffect(() => {
    if (isPaused) return;

    const intervalId = setInterval(() => {
      setCurrentPage((prevPage) =>
        prevPage === totalPages ? 1 : prevPage + 1
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, [isPaused, totalPages]);

  function changePage(newPage) {
    if (newPage < 1 || newPage > totalPages) return;

    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });

    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 4000);
  }

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 min-h-screen py-12 px-6">
        <h1 className="text-4xl font-bold text-center mb-12">All Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {currentProducts.length > 0 ? (
            currentProducts.map((product) => (
              <div
                key={product.id}
                className="bg- bg-white  rounded-lg shadow p-2 hover:shadow-lg transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover rounded "
                />
                <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
                <p className="text-gray-600 mt-1">{product.description}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-indigo-600 font-bold">
                    ${product.price}
                  </span> 
                 <button className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition" onClick={()=>navigate("/showproducts")}>
                    View Details
                  </button>
                  
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No products found.</p>
          )}
        </div>

        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-6 py-2 rounded text-white font-semibold ${
              currentPage === 1
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            Prev
          </button>

          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-6 py-2 rounded text-white font-semibold ${
              currentPage === totalPages
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductsPage;
