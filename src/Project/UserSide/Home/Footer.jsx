// src/components/Footer.jsx
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaPaperPlane } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-8">
        
        <div>
          <h2 className="text-xl font-bold mb-3 text-yellow-400">YourCompany</h2>
          <p className="text-sm text-gray-300">
            We build modern web applications with the latest technologies.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-yellow-400">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400">About</a></li>
            <li><a href="#" className="hover:text-yellow-400">Services</a></li>
            <li><a href="#" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

        {/* New Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
            <li><a href="#" className="hover:text-yellow-400">Help Center</a></li>
            <li><a href="#" className="hover:text-yellow-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">Contact</h3>
          <p className="text-sm">Email: support@yourcompany.com</p>
          <p className="text-sm">Phone: +91 9876543210</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#"><FaFacebook className="hover:text-blue-500" /></a>
            <a href="#"><FaInstagram className="hover:text-pink-500" /></a>
            <a href="#"><FaTwitter className="hover:text-sky-400" /></a>
            <a href="#"><FaLinkedin className="hover:text-blue-300" /></a>
          </div>
        </div>

        {/* Newsletter Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-300">Subscribe</h3>
          <p className="text-sm mb-2 text-gray-400">Get latest updates to your inbox</p>
          <div className="flex items-center bg-white rounded overflow-hidden">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-3 py-2 w-full text-black outline-none"
            />
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black p-3">
              <FaPaperPlane />
            </button>
          </div>
        </div>

      </div>

      <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
        &copy; 2025 YourCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
