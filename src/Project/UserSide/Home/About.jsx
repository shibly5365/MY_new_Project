import React from "react";
import { FaShippingFast, FaUndoAlt, FaHeadset } from "react-icons/fa";

function About() {
  return (
    <section className="bg-white py-16 px-6 md:px-20 lg:px-32">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
        
        {/* Free Shipping */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300">
          <FaShippingFast className="text-4xl text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Free Shipping</h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Premium service, on us. Every purchase includes complimentary shipping,
            ensuring your items arrive swiftly and safely.
          </p>
        </div>

        {/* 100% Money Back */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300">
          <FaUndoAlt className="text-4xl text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">100% Money Back</h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Excellence is our promise. If for any reason you’re not completely in love with your item,
            we offer a full refund within 15 days of delivery. Because confidence in every purchase
            isn’t just a policy—it’s our standard.
          </p>
        </div>

        {/* 24/7 Online Support */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300">
          <FaHeadset className="text-4xl text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Online Support 24/7</h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Exceptional service, anytime you need it. Our dedicated support team is available 24/7 to assist you—
            ensuring a smooth and satisfying shopping experience from start to finish.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
