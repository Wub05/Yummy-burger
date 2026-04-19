import React from "react";

export default function WhyUs() {
  return (
    <>
      <section
        id="why-us"
        className="code-section py-24 lg:py-32 bg-white relative overflow-hidden translate-y-8 transition-all duration-700 ease-out"
      >
        {/* <!-- Background Decorations --> */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#FF6B35]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#10B981]/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/20 rounded-full px-4 py-2 mb-6">
              <i
                className="fa-solid fa-star text-[#10B981]"
                aria-hidden="true"
              ></i>
              <span className="text-[#10B981] text-sm font-medium">Why Us</span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              Why <span className="text-[#FF6B35]">Choose</span> Us
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're not just a burger joint—we're an experience that keeps you
              coming back
            </p>
          </div>

          {/* <!-- Features Grid --> */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* <!-- Feature 1 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#10B981]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#0EA970] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#10B981]/20">
                <i
                  className="fa-solid fa-burger text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Fresh &amp; Delicious
              </h3>
              <p className="text-gray-600">
                Made-to-order every time with premium, locally-sourced
                ingredients.
              </p>
            </div>

            {/* <!-- Feature 2 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#FF6B35]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B35] to-[#FDB813] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FF6B35]/20">
                <i
                  className="fa-solid fa-martini-glass text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Signature Cocktails
              </h3>
              <p className="text-gray-600">
                Expertly mixed mojitos and cocktails that hit the spot.
              </p>
            </div>

            {/* <!-- Feature 3 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#FDB813]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FDB813] to-[#FF6B35] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FDB813]/20">
                <i
                  className="fa-regular fa-clock text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Open 24 Hours
              </h3>
              <p className="text-gray-600">
                Craving at 3 AM? We're always open for you.
              </p>
            </div>

            {/* <!-- Feature 4 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#10B981]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#0EA970] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#10B981]/20">
                <i
                  className="fa-solid fa-car text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Free Parking
              </h3>
              <p className="text-gray-600">
                Convenient parking right outside. No hassle.
              </p>
            </div>

            {/* <!-- Feature 5 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#FF6B35]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B35] to-[#FDB813] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FF6B35]/20">
                <i
                  className="fa-solid fa-wheelchair text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Fully Accessible
              </h3>
              <p className="text-gray-600">
                Wheelchair-friendly with easy access throughout.
              </p>
            </div>

            {/* <!-- Feature 6 --> */}
            <div className="group relative bg-gradient-to-br from-[#F8FAFC] to-white rounded-2xl p-8 border border-gray-100 hover:border-[#FDB813]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FDB813] to-[#FF6B35] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FDB813]/20">
                <i
                  className="fa-solid fa-users text-white text-2xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">
                Perfect for Groups
              </h3>
              <p className="text-gray-600">
                Spacious seating for friends, students, and celebrations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
