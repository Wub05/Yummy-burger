import React from "react";

export default function Menu() {
  return (
    <>
      <section
        id="menu"
        className="code-section py-24 lg:py-32 bg-gradient-to-b from-[#F8FAFC] to-white relative translate-y-8 transition-all duration-700 ease-out"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-2 mb-6">
              <i
                className="fa-solid fa-utensils text-[#FF6B35]"
                aria-hidden="true"
              ></i>
              <span className="text-[#FF6B35] text-sm font-medium">
                Our Menu
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              Taste the <span className="text-[#FF6B35]">Best</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From juicy signature burgers to refreshing mojitos, every item is
              crafted to perfection
            </p>
          </div>

          {/* <!-- Menu Cards --> */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* <!-- Card 1 --> */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <img
                  src="https://assets.ls-assets.com/provider/istock/2208690162.jpg?w=768"
                  alt="Signature Cheeseburger"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-[#FF6B35] text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                  Bestseller
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                  Signature Cheeseburger
                </h3>
                <p className="text-gray-600 mb-4">
                  Double beef patty, aged cheddar, caramelized onions, special
                  sauce
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#FF6B35]">
                    ETB 380
                  </span>
                  <a
                    href="/menu"
                    className="text-[#FF6B35] hover:text-[#E85A25] font-semibold flex items-center gap-1 transition-colors"
                  >
                    See Menu{" "}
                    <i
                      className="fa-solid fa-arrow-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                </div>
              </div>
            </div>

            {/* <!-- Card 2 --> */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <img
                  src="https://assets.ls-assets.com/provider/istock/2189702883.jpg?w=768"
                  alt="Classic Mojito"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-[#10B981] text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                  Popular
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                  Classic Mojito
                </h3>
                <p className="text-gray-600 mb-4">
                  Fresh mint, lime, white rum, sparkling soda, crushed ice
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#FF6B35]">
                    ETB 180
                  </span>
                  <a
                    href="/menu"
                    className="text-[#FF6B35] hover:text-[#E85A25] font-semibold flex items-center gap-1 transition-colors"
                  >
                    See Menu{" "}
                    <i
                      className="fa-solid fa-arrow-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                </div>
              </div>
            </div>

            {/* <!-- Card 3 --> */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <img
                  src="https://assets.ls-assets.com/provider/istock/2189213548.jpg?w=768"
                  alt="Classic Beef Burger"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                  Classic Beef Burger
                </h3>
                <p className="text-gray-600 mb-4">
                  Single beef patty, lettuce, tomato, pickles, house mayo
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#FF6B35]">
                    ETB 280
                  </span>
                  <a
                    href="/menu"
                    className="text-[#FF6B35] hover:text-[#E85A25] font-semibold flex items-center gap-1 transition-colors"
                  >
                    See Menu{" "}
                    <i
                      className="fa-solid fa-arrow-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- CTA --> */}
          <div className="text-center">
            <a
              href="/menu"
              className="inline-flex items-center gap-3 bg-[#1A1A2E] hover:bg-[#2A2A3E] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Full Menu
              <i className="fa-solid fa-book-open" aria-hidden="true"></i>
            </a>
            <p className="text-gray-500 mt-4 text-sm">
              <i
                className="fa-solid fa-bag-shopping text-[#FF6B35] mr-1"
                aria-hidden="true"
              ></i>
              Quick Takeaway • Pick up in 15 mins
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
