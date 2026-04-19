// import React from "react";

// export default function Header() {
//   return (
//     <>
//       <header id="global-header" className="code-section">
//         <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex items-center justify-between h-20">
//               {/* <!-- Logo --> */}
//               <div className="flex items-center gap-3">
//                 <a href="/" data-logo="">
//                   <img
//                     src="https://assets.ls-assets.com/uploads/b55f1e9f-021a-4047-ad01-9372cb4f5856/a96f035e-757f-4ef2-8110-f697f78e74a3.png?w=768"
//                     alt="Yummy Burger &amp; Mojito"
//                     className="h-12 w-auto"
//                   />
//                 </a>
//                 {/* <!-- TikTok Badge --> */}
//                 <div className="relative group">
//                   {/* <!-- Glow Aura --> */}
//                   <div className="absolute -inset-2 bg-gradient-to-r from-[#00F2EA] via-[#FF0050] to-[#00F2EA] rounded-full blur-lg opacity-0 group-hover:opacity-60 transition-all duration-500"></div>
//                   {/* <!-- Outer Ring --> */}
//                   <div className="absolute -inset-1 rounded-full border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
//                   <a
//                     href="https://www.tiktok.com/@yummyburger"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="relative flex items-center justify-center w-11 h-11 bg-gradient-to-br from-[#00F2EA] via-[#00d2d3] to-[#FF0050] rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 ring-2 ring-white/30"
//                   >
//                     {/* <!-- TikTok Icon SVG --> */}
//                     <svg
//                       className="w-5 h-5 text-white drop-shadow-lg"
//                       fill="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"></path>
//                     </svg>
//                     {/* <!-- Pulse Ring Effect --> */}
//                     <span className="absolute inset-0 rounded-full border border-white/40 scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700"></span>
//                     {/* <!-- Shine Effect --> */}
//                     <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                   </a>
//                   {/* <!-- TikTok Label --> */}
//                   <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
//                     <span className="text-[10px] font-bold text-white bg-[#00F2EA]/90 px-2 py-0.5 rounded-full">
//                       Follow Us
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* <!-- Desktop Navigation --> */}
//               <div className="hidden lg:flex items-center space-x-8">
//                 <a
//                   href="/menu"
//                   className="text-gray-700 hover:text-[#FF6B35] transition-colors duration-300 font-medium"
//                 >
//                   Menu
//                 </a>
//                 <a
//                   href="/gallery"
//                   className="text-gray-700 hover:text-[#FF6B35] transition-colors duration-300 font-medium"
//                 >
//                   Gallery
//                 </a>
//                 <a
//                   href="/about"
//                   className="text-gray-700 hover:text-[#FF6B35] transition-colors duration-300 font-medium"
//                 >
//                   About Us
//                 </a>
//                 <a
//                   href="/location"
//                   className="text-gray-700 hover:text-[#FF6B35] transition-colors duration-300 font-medium"
//                 >
//                   Location &amp; Hours
//                 </a>
// <a
//   href="/menu"
//   className="bg-[#FF6B35] hover:bg-[#E85A25] text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B35]/30 hover:-translate-y-0.5"
// >
//   View Menu
// </a>
//               </div>

//               {/* <!-- Mobile Menu Button --> */}
//               <button
//                 data-landingsite-mobile-menu-toggle=""
//                 className="lg:hidden text-gray-700 p-2 hover:text-[#FF6B35] transition-colors"
//               >
//                 <i className="fa-solid fa-bars text-2xl" aria-hidden="true"></i>
//               </button>
//             </div>
//           </div>

//           {/* <!-- Mobile Menu --> */}
//           <div
//             data-landingsite-mobile-menu=""
//             className="hidden lg:hidden bg-white border-t border-gray-100"
//           >
//             <div className="px-4 py-6 space-y-4">
//               <a
//                 href="/menu"
//                 className="block text-gray-700 hover:text-[#FF6B35] transition-colors py-2 text-lg font-medium"
//               >
//                 Menu
//               </a>
//               <a
//                 href="/gallery"
//                 className="block text-gray-700 hover:text-[#FF6B35] transition-colors py-2 text-lg font-medium"
//               >
//                 Gallery
//               </a>
//               <a
//                 href="/about"
//                 className="block text-gray-700 hover:text-[#FF6B35] transition-colors py-2 text-lg font-medium"
//               >
//                 About Us
//               </a>
//               <a
//                 href="/location"
//                 className="block text-gray-700 hover:text-[#FF6B35] transition-colors py-2 text-lg font-medium"
//               >
//                 Location &amp; Hours
//               </a>
//               <a
//                 href="/menu"
//                 className="block bg-[#FF6B35] hover:bg-[#E85A25] text-white font-semibold px-6 py-3 rounded-xl text-center mt-4"
//               >
//                 View Menu
//               </a>
//             </div>
//           </div>
//         </nav>
//       </header>
//     </>
//   );
// }

import React, { useState } from "react";
import {
  Utensils,
  Menu,
  UtensilsCrossed,
  ChefHat,
  Hamburger,
} from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header id="global-header" className="code-section">
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <a href="/">
                  <img
                    src="https://assets.ls-assets.com/uploads/b55f1e9f-021a-4047-ad01-9372cb4f5856/a96f035e-757f-4ef2-8110-f697f78e74a3.png?w=768"
                    alt="Yummy Burger & Mojito"
                    className="h-12 w-auto"
                  />
                </a>
              </div>
              <a
                href="#menu"
                className="lg:hidden bg-[#FF6B35] hover:bg-[#E85A25] text-white font-semibold px-2 py-2 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B35]/30 hover:-translate-y-0.5 flex items-center justify-center"
              >
                <ChefHat className="w-5 h-5" color="white" />
              </a>

              {/* Desktop Nav */}
              <div className="hidden lg:flex items-center space-x-8">
                <a href="/menu" className="text-gray-700 hover:text-[#FF6B35]">
                  Menu
                </a>
                <a
                  href="/gallery"
                  className="text-gray-700 hover:text-[#FF6B35]"
                >
                  Gallery
                </a>
                <a href="/about" className="text-gray-700 hover:text-[#FF6B35]">
                  About
                </a>
                <a
                  href="/location"
                  className="text-gray-700 hover:text-[#FF6B35]"
                >
                  Location
                </a>
                <a
                  href="/menu"
                  className="bg-[#E85A25] hover:bg-[#d4704c]  font-semibold px-2 py-2 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B35]/30 hover:-translate-y-0.5 flex items-center justify-center"
                >
                  <ChefHat className="w-5 h-5" color="white" />
                </a>
              </div>

              {/* Hamburger */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden text-gray-700 p-2"
              >
                <i
                  className={`fa-solid ${
                    isOpen ? "fa-xmark" : "fa-bars"
                  } text-2xl`}
                ></i>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden bg-white border-t border-gray-100 transition-all duration-300 ${
              isOpen ? "block" : "hidden"
            }`}
          >
            <div className="px-4 py-6 space-y-4">
              <a href="/menu" className="block text-gray-700">
                Menu
              </a>
              <a href="/gallery" className="block text-gray-700">
                Gallery
              </a>
              <a href="/about" className="block text-gray-700">
                About
              </a>
              <a href="/location" className="block text-gray-700">
                Location
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
