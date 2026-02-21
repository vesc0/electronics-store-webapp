import { FaFacebookF, FaInstagram, FaTwitter, FaGithub, FaYoutube, FaTiktok } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-8 border-t dark:border-gray-700">
      <div className="container text-center mx-auto px-4">
        <div className="flex flex-wrap justify-between">
          {/* Logo and Description */}
          <div className="w-full md:w-1/4 mb-8 md:mb-0">
            <div className="flex justify-center space-x-2">
              <span className="text-xl font-bold px-4">ELECTRONICS STORE</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 p-4">
              Explore cutting-edge devices and unbeatable deals. Shop the latest gadgets now.
            </p>
            <div className="flex justify-center space-x-4 mt-4 px-3">
              {/* Social icons */}
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <FaX className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <FaTiktok className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="w-full md:w-3/4 flex flex-wrap justify-between px-4">
            <div className="w-1/2 md:w-1/4">
              <h5 className="font-bold mb-3">Store</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Products</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Orders</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Delivery</a></li>
              </ul>
            </div>
            <div className="w-1/2 md:w-1/4">
              <h5 className="font-bold mb-3">Support</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Submit a ticket</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Guides</a></li>
              </ul>
            </div>
            <div className="w-1/2 md:w-1/4">
              <h5 className="font-bold mb-3">Company</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Jobs</a></li>
              </ul>
            </div>
            <div className="w-1/2 md:w-1/4">
              <h5 className="font-bold mb-3">Legal</h5>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of service</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy policy</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">License</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <hr className="my-4 border-gray-300 dark:border-gray-700 ml-8 mr-8 mt-10" />
        <div className="text-center text-gray-600 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Electronics Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
