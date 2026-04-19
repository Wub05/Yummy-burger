import React from "react";

export default function OuStory() {
  return (
    <>
      <section
        id="about"
        className="code-section py-24 lg:py-32 bg-white relative overflow-hidden translate-y-8 transition-all duration-700 ease-out"
      >
        {/* <!-- Background Elements --> */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FEF3E2] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* <!-- Image Grid --> */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://assets.ls-assets.com/provider/istock/2206834241.jpg?w=768"
                    alt="Delicious burger"
                    className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <img
                    src="https://assets.ls-assets.com/provider/istock/2183250511.jpg?w=768"
                    alt="Cheeseburger close up"
                    className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <img
                    src="https://assets.ls-assets.com/provider/istock/2189702883.jpg?w=768"
                    alt="Fresh mojito cocktail"
                    className="rounded-2xl shadow-xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <img
                    src="https://assets.ls-assets.com/provider/istock/2210769546.jpg?w=768"
                    alt="Homemade burger"
                    className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* <!-- Floating Card --> */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#FF6B35] to-[#FDB813] text-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold mb-1">5+</div>
                <div className="text-sm font-medium">Years of Flavor</div>
              </div>
            </div>

            {/* <!-- Content --> */}
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-2 mb-6">
                <i
                  className="fa-solid fa-heart text-[#FF6B35]"
                  aria-hidden="true"
                ></i>
                <span className="text-[#FF6B35] text-sm font-medium">
                  Our Story
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#1A1A2E] mb-6 leading-tight">
                Where <span className="text-[#FF6B35]">Great Tastes</span> Meet
                Late-Night Vibes
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Born in the heart of Robe, Yummy Burger &amp; Mojito isn't just
                a restaurant—it's where unforgettable nights begin. We craft
                juicy, handcrafted burgers using locally-sourced ingredients and
                mix the most refreshing mojitos in town.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#10B981]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-leaf text-[#10B981] text-xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-lg mb-1">
                      Fresh, Local Ingredients
                    </h3>
                    <p className="text-gray-600">
                      Every patty is made from premium Ethiopian beef, never
                      frozen.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#FF6B35]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-moon text-[#FF6B35] text-xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-lg mb-1">
                      Late-Night Social Hub
                    </h3>
                    <p className="text-gray-600">
                      Open 24/7 for those midnight cravings and unforgettable
                      hangouts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#FDB813]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-fire text-[#FDB813] text-xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-lg mb-1">
                      Crafted with Passion
                    </h3>
                    <p className="text-gray-600">
                      Our secret sauces and recipes make every bite memorable.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="/about"
                className="inline-flex items-center gap-2 text-[#FF6B35] hover:text-[#E85A25] font-semibold transition-colors group"
              >
                Learn More About Us
                <i
                  className="fa-solid fa-arrow-right transform group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                ></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
