import React from "react";

export default function VisitUs() {
  return (
    <>
      <section
        id="visit"
        className="code-section py-24 lg:py-32 relative overflow-hidden translate-y-8 transition-all duration-700 ease-out"
      >
        {/* <!-- Bold Animated Background --> */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#0F0F23]">
          {/* <!-- Animated Gradient Orbs --> */}
          <div className="absolute inset-0 overflow-hidden">
            {/* <!-- Large Pulsing Orbs --> */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#FF6B35] to-[#FF8F5C] rounded-full blur-3xl opacity-40  animate-floatCta1"></div>
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#FDB813] to-[#FFD93D] rounded-full blur-3xl opacity-30  animate-floatCta2 "></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#10B981]/20 to-transparent rounded-full blur-3xl animate-floatCta3"></div>

            {/* <!-- Floating Particles --> */}
            <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-[#FF6B35] rounded-full animate-ping [animation-duration: 2s]"></div>
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#FDB813] rounded-full animate-ping [animation-duration: 2.5s] [animation-delay: 0.3s]"></div>
            <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-white rounded-full animate-ping [animation-duration: 3s] animation-delay: 0.6s"></div>
            <div className="absolute top-1/2 right-1/6 w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping [animation-duration: 2s] [animation-delay: 1s]"></div>
            <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-[#FF6B35] rounded-full animate-ping [animation-duration: 2.5s] [animation-delay: 1.5s]"></div>
          </div>

          {/* <!-- Grid Pattern --> */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:60px_60px]"></div>

          {/* <!-- Glowing Edges --> */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B35] via-[#FDB813] to-[#10B981]"></div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#10B981] via-[#FF6B35] to-[#FDB813]"></div>
        </div>

        {/* <!-- Content --> */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* <!-- Badge --> */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
            </span>
            <span className="text-white/90 text-sm font-semibold">
              VISIT US TODAY
            </span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            READY TO TASTE THE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-[#FDB813]">
              DIFFERENCE?
            </span>
          </h2>

          <p className="text-xl lg:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your perfect burger and mojito are waiting.{" "}
            <br className="hidden sm:block" />
            <span className="text-[#FDB813] font-semibold">
              Visit us 24/7 in Robe
            </span>{" "}
            or call to order!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="/menu"
              className="group relative bg-gradient-to-r from-[#FF6B35] to-[#FDB813] hover:from-[#FDB813] hover:to-[#FF6B35] text-[#1A1A2E] font-black text-lg px-12 py-5 rounded-xl transition-all duration-500 hover:shadow-2xl hover:shadow-[#FF6B35]/50 hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <i className="fa-solid fa-burger" aria-hidden="true"></i>
                VIEW MENU
                <i
                  className="fa-solid fa-arrow-right transform group-hover:translate-x-2 transition-transform"
                  aria-hidden="true"
                ></i>
              </span>
              {/* <!-- Shimmer --> */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
            </a>
            <a
              href="/location"
              className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
            >
              <span className="flex items-center gap-2">
                <i
                  className="fa-solid fa-location-dot text-[#FF6B35]"
                  aria-hidden="true"
                ></i>
                VISIT US
              </span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 text-white/60">
            <div className="flex items-center gap-2">
              <i
                className="fa-solid fa-clock text-[#10B981]"
                aria-hidden="true"
              ></i>
              <span className="text-sm">Open 24/7</span>
            </div>
            <div className="w-1 h-1 bg-white/30 rounded-full"></div>
            <div className="flex items-center gap-2">
              <i
                className="fa-solid fa-bag-shopping text-[#FF6B35]"
                aria-hidden="true"
              ></i>
              <span className="text-sm">Quick Takeaway</span>
            </div>
            <div className="w-1 h-1 bg-white/30 rounded-full"></div>
            <div className="flex items-center gap-2">
              <i
                className="fa-solid fa-phone text-[#FDB813]"
                aria-hidden="true"
              ></i>
              <span className="text-sm">Call to Order</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
