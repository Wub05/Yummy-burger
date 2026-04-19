import React from "react";

export default function Vibe() {
  return (
    <>
      <section
        id="atmosphere"
        className="code-section py-24 lg:py-32 bg-white relative overflow-hidden translate-y-8 transition-all duration-700 ease-out"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-2 mb-6">
              <i
                className="fa-solid fa-camera text-[#FF6B35]"
                aria-hidden="true"
              ></i>
              <span className="text-[#FF6B35] text-sm font-medium">
                The Vibe
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              Feel the <span className="text-[#10B981]">Atmosphere</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trendy, cozy, and perfect for every mood—discover what makes us
              special
            </p>
          </div>

          {/* <!-- Gallery Grid --> */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2206834241.jpg?w=1200"
                alt="Restaurant ambiance"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2183250511.jpg?w=768"
                alt="Juicy burger"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2189702883.jpg?w=768"
                alt="Refreshing mojito"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2220247334.jpg?w=768"
                alt="Gourmet burger"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2210769546.jpg?w=768"
                alt="Delicious burger"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="col-span-2 relative group overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://assets.ls-assets.com/provider/istock/2161955867.jpg?w=1200"
                alt="Angus cheese burger"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* <!-- Features List --> */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center gap-4 bg-gradient-to-br from-[#F8FAFC] to-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i
                  className="fa-solid fa-couch text-[#10B981] text-xl"
                  aria-hidden="true"
                ></i>
              </div>
              <div>
                <h4 className="text-[#1A1A2E] font-bold">Cozy Seating</h4>
                <p className="text-gray-500 text-sm">
                  Comfortable booths &amp; tables
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gradient-to-br from-[#F8FAFC] to-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#FF6B35]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i
                  className="fa-solid fa-lightbulb text-[#FF6B35] text-xl"
                  aria-hidden="true"
                ></i>
              </div>
              <div>
                <h4 className="text-[#1A1A2E] font-bold">Trendy Interior</h4>
                <p className="text-gray-500 text-sm">Modern, stylish design</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gradient-to-br from-[#F8FAFC] to-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-[#FDB813]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <i
                  className="fa-solid fa-music text-[#FDB813] text-xl"
                  aria-hidden="true"
                ></i>
              </div>
              <div>
                <h4 className="text-[#1A1A2E] font-bold">Great Music</h4>
                <p className="text-gray-500 text-sm">Perfect chill playlist</p>
              </div>
            </div>
          </div>

          {/* <!-- CTA --> */}
          <div className="text-center">
            <a
              href="/gallery"
              className="inline-flex items-center gap-3 bg-[#1A1A2E] hover:bg-[#2A2A3E] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Full Gallery
              <i className="fa-solid fa-images" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
