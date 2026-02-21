import { FaFacebookF, FaInstagram, FaTwitter, FaGithub, FaYoutube, FaTiktok } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-8 sm:py-10 border-t dark:border-gray-700">
      <div className="container text-center mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          {/* Logo and Description */}
          <div className="w-full md:w-1/4">
            <div className="flex justify-center md:justify-start space-x-2">
              <span className="text-xl font-bold">ELECTRONICS STORE</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm sm:text-base md:text-left">
              Explore cutting-edge devices and unbeatable deals. Shop the latest gadgets now.
            </p>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              {/* Social icons */}
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                <FaX className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                <FaTiktok className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="w-full md:w-3/4 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 text-left">
            <div>
              <h5 className="font-bold mb-3 text-sm sm:text-base">Store</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Orders</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Delivery</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-3 text-sm sm:text-base">Support</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Submit a ticket</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Guides</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-3 text-sm sm:text-base">Company</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Jobs</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-3 text-sm sm:text-base">Legal</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of service</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy policy</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">License</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <hr className="my-6 sm:my-8 border-gray-300 dark:border-gray-700" />
        <div className="text-center text-gray-600 dark:text-gray-400 text-sm sm:text-base">
          &copy; {new Date().getFullYear()} Electronics Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
