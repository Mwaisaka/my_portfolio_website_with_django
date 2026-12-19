import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import SoftDev from "../../../public/Images/SoftDev.jpg";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  // const [isPortfolioOpen, setPortfolioOpen] = useState(false);

  // Function to close the mobile menu when a link is clicked
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    // setPortfolioOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `block py-2 px-3 transition-colors duration-200
    ${isActive ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}
    lg:px-0`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm rounded-lg">
      <nav className="w-full px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between ">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={closeMobileMenu}>
            <img
              src={SoftDev}
              alt="Logo"
              className="h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 object-contain"
            />
          </Link>

          {/* Right section */}
          <div className="flex items-center gap-3 lg:order-3">
            {/* Hire me button */}
            <Link
              to="/about/"
              onClick={closeMobileMenu} // Close menu on button click
              className="text-white bg-orange-500 hover:bg-orange-600
              font-medium rounded-lg text-sm px-3 sm:px-5 py-2
              transition-colors duration-200"
            >
              Hire Me
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center
              p-2 text-gray-600 rounded-lg lg:hidden
              hover:bg-gray-100 focus:outline-none
              focus:ring-2 focus:ring-orange-300"
              aria-controls="main-navigation"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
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
                  className="w-6 h-6"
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
          <div
            className={`${
              isMobileMenuOpen ? "block rounded-lg hover:bg-gray-100/50" : "hidden"
            } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              <li>
                <NavLink
                  to="/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  About
                </NavLink>
              </li>

              {/* Portfolio Dropdown */}
              {/* <li className="relative">
                <button
                  type="button"
                  onClick={() => setPortfolioOpen(!isPortfolioOpen)}
                  className="flex items-center justify-between
                  w-full py-2 px-3 text-gray-700
                  hover:text-orange-500 lg:px-0"
                  aria-expanded={isPortfolioOpen}
                >
                  Portfolio
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform
                    ${isPortfolioOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>
                {isPortfolioOpen && (
                  <ul
                    className="lg:absolute lg:left-0 lg:top-full
                    lg:mt-2 lg:w-44 bg-white
                    lg:shadow-lg lg:rounded-lg
                    border border-gray-100 z-50"
                  >
                    <li>
                      <NavLink
                        to="/portfolio/"
                        onClick={closeMobileMenu} // Close menu on link click
                        className="block px-4 py-2 text-sm
                        text-gray-700 hover:bg-orange-50
                        hover:text-orange-500"
                      >
                        Portfolio
                      </NavLink>
                      <NavLink
                        to="/gallery/"
                        onClick={closeMobileMenu} // Close menu on link click
                        className="block px-4 py-2 text-sm
                        text-gray-700 hover:bg-orange-50
                        hover:text-orange-500"
                      >
                        Gallery
                      </NavLink>
                    </li>
                  </ul>
                )}
              </li> */}

              <li>
                <NavLink
                  to="/testimonials/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  Testimonials
                </NavLink>
              </li>
              {/* <li>
                <NavLink
                  to="/weather/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  Weather
                </NavLink>
              </li> */}
              <li>
                <NavLink
                  to="/contact/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin-login/"
                  className={navLinkClass}
                  onClick={closeMobileMenu} // Close menu on link click
                >
                  Site Admin
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
