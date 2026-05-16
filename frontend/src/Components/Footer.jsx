import { Link } from "react-router-dom";
import { Icons } from "../assets/icon";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300"
    id="Footer">
      {/* Main grid */}
      <div className=" mt-5 max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand - Fade in left */}
        <div className="animate-fade-in-left">
          <h2 className="text-3xl font-bold text-white mb-3 hover:text-orange-500 transition-colors duration-300">
            Food <span className="text-orange-500">Dash</span>
          </h2>
          <p className="text-sm mb-4 animate-fade-in-up">
            Delicious food delivered fast to your doorstep.
          </p>
          <div className="flex gap-3">
            <Link
              to="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-blue-600 hover:scale-110 hover:rotate-12 transition-all duration-300"
            >
              <Icons.Facebook className="text-lg" />
            </Link>
            <Link
              to="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-sky-500 hover:scale-110 hover:-rotate-12 transition-all duration-300"
            >
              <Icons.Twitter className="text-lg" />
            </Link>
            <Link
              to="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-pink-600 hover:scale-110 hover:rotate-12 transition-all duration-300"
            >
              <Icons.Instagram className="text-lg" />
            </Link>
          </div>
        </div>

        {/* Quick Links - Fade in up */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <h3 className="text-white font-bold mb-4 relative">
            Quick Links
            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-orange-500 animate-pulse"></span>
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="text-sm hover:text-orange-500 hover:translate-x-2 inline-block transition-all duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/menu"
                className="text-sm hover:text-orange-500 hover:translate-x-2 inline-block transition-all duration-300"
              >
                About us
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-sm hover:text-orange-500 hover:translate-x-2 inline-block transition-all duration-300"
              >
                Delivery
              </Link>
            </li>
            <li>
              <Link
                to="/orders"
                className="text-sm hover:text-orange-500 hover:translate-x-2 inline-block transition-all duration-300"
              >
                Privacy policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact - Fade in up */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h3 className="text-white font-bold mb-4 relative">
            Contact Us
            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-orange-500 animate-pulse"></span>
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3 hover:text-orange-500 transition-all duration-300 cursor-pointer">
              <Icons.Location className="text-orange-500 text-lg" />
              <span>123 Food Street</span>
            </li>
            <li className="flex items-center gap-3 hover:text-orange-500 transition-all duration-300 cursor-pointer">
              <Icons.Phone className="text-orange-500 text-lg" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3 hover:text-orange-500 transition-all duration-300 cursor-pointer">
              <Icons.Email className="text-orange-500 text-lg" />
              <span>support@fooddash.com</span>
            </li>
            <li className="flex items-center gap-3 hover:text-orange-500 transition-all duration-300 cursor-pointer">
              <Icons.Clock className="text-orange-500 text-lg" />
              <span>Mon-Sun: 10AM-11PM</span>
            </li>
          </ul>
        </div>

        {/* Newsletter - Fade in right */}
        <div
          className="animate-fade-in-right"
          style={{ animationDelay: "0.3s" }}
        >
          <h3 className="text-white font-bold mb-4 relative">
            Stay Updated
            <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-orange-500 animate-pulse"></span>
          </h3>
          <p className="text-sm mb-3">Get special offers in your inbox!</p>
          <input
            type="email"
            placeholder="Enter email"
            className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white text-sm mb-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 outline-none transition-all duration-300"
          />
          <button className="w-full py-2 bg-orange-500 text-white rounded font-bold hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all duration-300">
            Subscribe
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t border-gray-800 py-4 px-6 flex flex-col md:flex-row justify-between items-center animate-fade-in-up"
        style={{ animationDelay: "0.4s" }}
      >
        <p className="text-sm">© 2026 Food-Dash. All rights reserved.</p>
        <div className="flex gap-4 text-sm mt-2 md:mt-0">
          <Link
            to="#"
            className="hover:text-orange-500 hover:underline transition-all duration-300"
          >
            Privacy
          </Link>
          <Link
            to="#"
            className="hover:text-orange-500 hover:underline transition-all duration-300"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
