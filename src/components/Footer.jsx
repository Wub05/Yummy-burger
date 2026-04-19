import React from "react";

export default function Footer() {
  return (
    <>
      <footer id="global-footer" className="code-section bg-[#1A1A2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* <!-- Brand Column --> */}
            <div className="lg:col-span-1">
              <a href="/" className="flex items-center gap-3 mb-6" data-logo="">
                <img
                  src="https://assets.ls-assets.com/uploads/b55f1e9f-021a-4047-ad01-9372cb4f5856/a96f035e-757f-4ef2-8110-f697f78e74a3.png?w=768"
                  alt="Yummy Burger &amp; Mojito"
                  className="h-14 w-auto"
                />
              </a>
              <p className="text-gray-400 mb-6">
                Where great tastes meet late-night vibes. Serving Robe, Ethiopia
                since 2019.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#FF6B35] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#FF6B35] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#FF6B35] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  <i className="fa-brands fa-tiktok" aria-hidden="true"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#FF6B35] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                >
                  <i className="fa-brands fa-twitter" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            {/* <!-- Quick Links --> */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="/menu"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/gallery"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* <!-- Services --> */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="/location"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Dine-In
                  </a>
                </li>
                <li>
                  <a
                    href="/menu"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Takeaway
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Group Orders
                  </a>
                </li>
                <li>
                  <a
                    href="/reservations"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Reservations
                  </a>
                </li>
                <li>
                  <a
                    href="/location"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    Get Directions
                  </a>
                </li>
              </ul>
            </div>

            {/* <!-- Contact Info --> */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <i
                    className="fa-solid fa-location-dot text-[#FF6B35] mt-1"
                    aria-hidden="true"
                  ></i>
                  <span className="text-gray-400">
                    Main Street, Robe Town Center
                    <br />
                    Robe, Ethiopia
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <i
                    className="fa-solid fa-phone text-[#FF6B35]"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="tel:+251900000000"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    +251 900 000 000
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i
                    className="fa-solid fa-envelope text-[#FF6B35]"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="mailto:info@yummyburger.com"
                    className="text-gray-400 hover:text-[#FF6B35] transition-colors"
                  >
                    info@yummyburger.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i
                    className="fa-solid fa-clock text-[#10B981]"
                    aria-hidden="true"
                  ></i>
                  <span className="text-[#10B981] font-semibold">
                    Open 24/7
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* <!-- Bottom Bar --> */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 text-sm">
                © 2024 Yummy Burger &amp; Mojito. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <a
                  href="#"
                  className="text-gray-500 hover:text-[#FF6B35] transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-[#FF6B35] transition-colors"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
