import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/favicon.png";

function Footer() {
  return (
    <footer className="bg-[#151922] text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>

            <img
              src={logo}
              alt="Looop Prime System"
              className="w-28 bg-white rounded-full p-1"
            />

            <p className="mt-6 text-gray-400 leading-7 max-w-md">
              Smart solutions, seamless systems and technology that helps
              businesses move forward.
            </p>

          </div>


          {/* Links */}
          <div>

            <h3 className="font-semibold text-lg">
              Company
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link
                to="/"
                className="text-gray-400 hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/services"
                className="text-gray-400 hover:text-white transition"
              >
                Services
              </Link>

              <Link
                to="/about"
                className="text-gray-400 hover:text-white transition"
              >
                About
              </Link>

            </div>

          </div>


          {/* Contact */}
          <div>

            <h3 className="font-semibold text-lg">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-3 text-gray-400">

              <p>
                looopprimesystem@gmail.com 
              </p>

              <p>
                +91 9115354191, +91 8796184896
              </p>

              <p>
                India
              </p>

            </div>

          </div>

        </div>


        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Looop Prime System. All rights reserved.
          </p>

          <p>
            Designed with purpose.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;