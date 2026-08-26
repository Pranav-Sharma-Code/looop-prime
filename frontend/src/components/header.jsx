import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import LOGO_URL from "../assets/favicon.png";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative transition-colors duration-200 ${
      isActive
        ? "text-[#C8102E] font-semibold"
        : "text-[#151922] hover:text-[#C8102E]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="h-30 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={LOGO_URL}
              alt="Looop Prime System"
              className="w-25 h-25 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9">

            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <Link
              to="/contact"
              className="bg-[#C8102E] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#A80D26] transition"
            >
              Contact Us
            </Link>

          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#151922]"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-5">

            <nav className="flex flex-col gap-5">

              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}
                className={navLinkClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/services"
                onClick={() => setIsOpen(false)}
                className={navLinkClass}
              >
                Services
              </NavLink>

              <NavLink
                to="/about"
                onClick={() => setIsOpen(false)}
                className={navLinkClass}
              >
                About
              </NavLink>

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-[#C8102E] text-white text-center py-3 rounded-md font-medium"
              >
                Contact Us
              </Link>

            </nav>

          </div>
        )}

      </div>
    </header>
  );
}

export default Header;