import React from "react";

export default function Services() {
  return (
    <>
      <section
        id="services"
        className="code-section py-24 lg:py-32 bg-gradient-to-br from-[#FEF3E2] via-white to-[#E6FAF3] relative overflow-hidden translate-y-8 transition-all duration-700 ease-out"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-2 mb-6">
              <i
                className="fa-solid fa-concierge-bell text-[#FF6B35]"
                aria-hidden="true"
              ></i>
              <span className="text-[#FF6B35] text-sm font-medium">
                Our Services
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              How You Can <span className="text-[#10B981]">Enjoy</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Multiple ways to satisfy your cravings—your choice, your
              convenience
            </p>
          </div>

          {/* <!-- Services Grid --> */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* <!-- Service 1: Dine-In --> */}
            <div className="group relative bg-white rounded-3xl p-8 text-center border border-gray-100 hover:border-[#10B981]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#10B981] to-[#0EA970] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#10B981]/20">
                <i
                  className="fa-solid fa-chair text-white text-3xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">
                Dine-In
              </h3>
              <p className="text-gray-600 mb-4">
                Enjoy our cozy atmosphere and friendly service
              </p>
              <div className="text-[#10B981] font-semibold">
                <i className="fa-solid fa-clock mr-1" aria-hidden="true"></i>{" "}
                Open 24/7
              </div>
            </div>

            {/* <!-- Service 2: Takeaway --> */}
            <div className="group relative bg-white rounded-3xl p-8 text-center border border-gray-100 hover:border-[#FF6B35]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#FF6B35] to-[#FDB813] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#FF6B35]/20">
                <i
                  className="fa-solid fa-bag-shopping text-white text-3xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">
                Takeaway
              </h3>
              <p className="text-gray-600 mb-4">
                Quick pickup—grab and go in minutes
              </p>
              <div className="text-[#FF6B35] font-semibold">
                <i className="fa-solid fa-clock mr-1" aria-hidden="true"></i>{" "}
                Ready in 10 mins
              </div>
            </div>

            {/* <!-- Service 3: Group Orders --> */}
            <div className="group relative bg-white rounded-3xl p-8 text-center border border-gray-100 hover:border-[#FDB813]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#FDB813] to-[#FF6B35] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#FDB813]/20">
                <i
                  className="fa-solid fa-people-group text-white text-3xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">
                Group Orders
              </h3>
              <p className="text-gray-600 mb-4">
                Perfect for parties &amp; events
              </p>
              <div className="text-[#FDB813] font-semibold">
                <i className="fa-solid fa-phone mr-1" aria-hidden="true"></i>{" "}
                Call Ahead
              </div>
            </div>

            {/* <!-- Service 4: Phone Orders --> */}
            <div className="group relative bg-white rounded-3xl p-8 text-center border border-gray-100 hover:border-[#10B981]/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#10B981] to-[#0EA970] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#10B981]/20">
                <i
                  className="fa-solid fa-phone text-white text-3xl"
                  aria-hidden="true"
                ></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">
                Phone Orders
              </h3>
              <p className="text-gray-600 mb-4">Call ahead for faster pickup</p>
              <div className="text-[#10B981] font-semibold">
                <i className="fa-solid fa-check mr-1" aria-hidden="true"></i>{" "}
                Quick Service
              </div>
            </div>
          </div>

          {/* <!-- CTA --> */}
          <div className="text-center mt-16">
            <a
              href="/menu"
              className="inline-flex items-center gap-3 bg-[#FF6B35] hover:bg-[#E85A25] text-white font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B35]/40 hover:-translate-y-1"
            >
              <i className="fa-solid fa-burger" aria-hidden="true"></i>
              Explore Menu
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
