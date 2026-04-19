export default function Homepage() {
  return (
    <>
      <section
        id="hero"
        className="code-section relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* <!-- Emotional Food Background --> */}
        <div className="absolute inset-0">
          {/* <!-- Full Bleed Food Image --> */}
          <div className="absolute inset-0">
            <img
              src="https://assets.ls-assets.com/provider/istock/1135490286.jpg?w=1920"
              alt="Delicious burger and mojito cocktail"
              className="w-full h-full object-cover"
            />

            {/* <!-- Cinematic Overlays --> */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/90 via-transparent to-transparent"></div>

            {/* <!-- Warm Light Rays --> */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,107,53,0.15)_0%,transparent_60%),radial-gradient(ellipse_at_70%_60%,rgba(253,184,19,0.1)_0%,transparent_50%)]"></div>

            {/* <!-- Animated Ambient Glow --> */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl animate-glowPulse"></div>
            <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#FDB813]/10 rounded-full blur-3xl  animate-glowPulse [animation-delay: 2s]"></div>

            {/* <!-- Floating Food Particles (Steam Effect) --> */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-white/40 rounded-full animate-ping [animation-duration: 3s]"></div>
              <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-white/30 rounded-full animate-ping [animation-duration: 4s] [animation-delay: 0.5s]"></div>
              <div className="absolute bottom-2/5 right-1/3 w-1 h-1 bg-[#FF6B35]/40 rounded-full animate-ping [animation-duration: 3.5s] [animation-delay: 1s]"></div>
              <div className="absolute bottom-1/3 right-1/4 w-0.5 h-0.5 bg-white/50 rounded-full animate-ping [animation-duration: 2.5s] [animation-delay: 1.5s]"></div>
            </div>
          </div>

          {/* <!-- Subtle Vignette --> */}
          <div className="absolute inset-0 shadow-[ inset 0 0 200px 50px rgba(0,0,0,0.5)]"></div>
        </div>

        {/* <!-- Content --> */}
        <div className="relative z-10 max-w-7xl ml-[10%] mx-auto px-4 sm:px-6 lg:px-8 pt-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* <!-- Left Content --> */}
            <div className=" lg:text-left">
              {/* <!-- Badge --> */}
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/20 backdrop-blur-sm border border-[#FF6B35]/30 rounded-full px-5 py-2 mb-8 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
                </span>
                <span className="text-[#FF6B35] text-sm font-semibold tracking-wide">
                  OPEN 24/7 • ROBE, ETHIOPIA
                </span>
              </div>

              {/* <!-- Headline with Glow Effect --> */}
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white mb-6 leading-[0.95] tracking-tight">
                <span className="block">TASTE THE</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] via-[#FDB813] to-[#FF6B35] drop-shadow-[0_0_30px_rgba(255,107,53,0.5)]">
                  FLAVOR
                </span>
                <span className="block text-white/90">LIKE NEVER</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#34D399]">
                  BEFORE
                </span>
              </h1>

              {/* <!-- Subheadline --> */}
              <p className="text-lg sm:text-xl text-white/70 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Juicy Burgers • Crafted Cocktails • 24/7 Good Vibes in Robe
              </p>

              {/* <!-- CTA Buttons --> */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 text-sm">
                <a
                  href="/menu"
                  className="group relative bg-gradient-to-r from-[#FF6B35] to-[#FDB813] hover:from-[#FDB813] hover:to-[#FF6B35] text-[#1A1A2E] font-black text-lg max-lg:text-sm px-10 py-4 rounded-xl transition-all duration-500 hover:shadow-2xl hover:shadow-[#FF6B35]/50 hover:-translate-y-1 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <i
                      className="fa-solid fa-bag-shopping"
                      aria-hidden="true"
                    ></i>
                    ORDER TAKEAWAY
                    <i
                      className="fa-solid fa-arrow-right transform group-hover:translate-x-2 transition-transform"
                      aria-hidden="true"
                    ></i>
                  </span>
                  {/* <!-- Shimmer Effect --> */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
                </a>
                <a
                  href="/location"
                  className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold max-lg:text-sm text-lg px-10 py-4 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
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

              {/* <!-- Stats --> */}
              <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="text-4xl sm:text-5xl font-black text-white mb-1">
                    24/7
                  </div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">
                    Always Open
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-4xl sm:text-5xl font-black text-[#FDB813] mb-1">
                    50+
                  </div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">
                    Menu Items
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-4xl sm:text-5xl font-black text-[#10B981] mb-1">
                    4.9
                  </div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">
                    Rating
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Right Side - Beautiful Food Hero Image --> */}
            <div className="relative hidden lg:block">
              {/* <!-- Glow Behind Image --> */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/40 via-[#FDB813]/30 to-[#10B981]/20 blur-3xl scale-110 animate-pulse"></div>

              {/* <!-- Main Food Image Container --> */}
              <div className="relative transform hover:scale-105 transition-transform duration-700">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
                  {/* <!-- Gradient Frame --> */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35] via-[#FDB813] to-[#10B981] p-1">
                    <div className="relative bg-[#1A1A2E] rounded-[22px] overflow-hidden">
                      {/* <!-- Food Image --> */}
                      <img
                        src="https://assets.ls-assets.com/uploads/b55f1e9f-021a-4047-ad01-9372cb4f5856/b7979f28-627e-4c36-9768-817acc091ed7.jpg?w=1000"
                        alt="Delicious burgers, mojitos and great vibes"
                        className="w-full object-cover min-h-[500px]"
                      />

                      {/* <!-- Overlay Gradient --> */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/80 via-transparent to-transparent"></div>

                      {/* <!-- Floating Badges --> */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-[#FF6B35] to-[#FDB813] text-white font-black text-sm px-4 py-2 rounded-full shadow-xl animate-bounce [animation-duration: 2s]">
                        🔥 HOT &amp; FRESH
                      </div>

                      <div className="absolute bottom-4 left-4 bg-[#10B981] text-white font-bold text-sm px-4 py-2 rounded-full shadow-xl">
                        <i
                          className="fa-solid fa-star text-yellow-300 mr-1"
                          aria-hidden="true"
                        ></i>{" "}
                        4.9 RATING
                      </div>
                    </div>
                  </div>
                </div>

                {/* <!-- Decorative Floating Elements --> */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#10B981] rounded-full opacity-30 blur-sm animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#FF6B35] rounded-full opacity-20 blur-sm animate-pulse [animation-delay: 0.5s]"></div>
                <div className="absolute top-1/2 -right-6 w-8 h-8 bg-[#FDB813] rotate-45 animate-bounce opacity-60 [animation-duration: 2.5s]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Scroll Indicator --> */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#about"
            className="text-white/40 hover:text-white transition-colors flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <i
              className="fa-solid fa-chevron-down text-xl"
              aria-hidden="true"
            ></i>
          </a>
        </div>
      </section>
    </>
  );
}
