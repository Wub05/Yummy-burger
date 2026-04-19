import React from "react";

export default function FindUs() {
  return (
    <>
      <section
        id="location"
        className="code-section py-24 lg:py-32 bg-gradient-to-b from-white to-[#F8FAFC] relative translate-y-8 transition-all duration-700 ease-out"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <!-- Section Header --> */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-2 mb-6">
              <i
                className="fa-solid fa-location-dot text-[#FF6B35]"
                aria-hidden="true"
              ></i>
              <span className="text-[#FF6B35] text-sm font-medium">
                Find Us
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] mb-6">
              Visit Us in <span className="text-[#FF6B35]">Robe</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Easy to find, impossible to forget—your next favorite spot awaits
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* <!-- Map --> */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56369946166!2d38.78361989999999!3d7.350270000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17aa55ec1aa64d61%3A0x4a1c4e14e6c09e4e!2sRobe%2C%20Ethiopia!5e0!3m2!1sen!2sus!4v1699000000000!5m2!1sen!2sus"
                width="100%"
                height="400"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              ></iframe>
            </div>

            {/* <!-- Info Cards --> */}
            <div className="space-y-6">
              {/* <!-- Address Card --> */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#FF6B35]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-map-pin text-[#FF6B35] text-2xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-xl mb-2">
                      Our Location
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Main Street, Robe Town Center
                      <br />
                      Robe, Ethiopia
                    </p>
                    <a
                      href="https://maps.google.com/?q=Robe,Ethiopia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#10B981] hover:text-[#0EA970] font-medium transition-colors"
                    >
                      <i
                        className="fa-solid fa-directions"
                        aria-hidden="true"
                      ></i>
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* <!-- Hours Card --> */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#10B981]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-clock text-[#10B981] text-2xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-xl mb-4">
                      Opening Hours
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 bg-[#10B981] rounded-full animate-pulse"></span>
                        <span className="text-[#1A1A2E] font-semibold">
                          Open 24 Hours
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        7 days a week, every day of the year
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-gray-500 text-sm">
                          Monday - Sunday:
                        </span>
                        <span className="text-[#10B981] font-semibold">
                          24/7
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* <!-- Parking Card --> */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#FDB813]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-square-parking text-[#FDB813] text-2xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-xl mb-2">
                      Free Parking
                    </h3>
                    <p className="text-gray-600">
                      Convenient parking available right at our entrance. No
                      parking fees ever!
                    </p>
                  </div>
                </div>
              </div>

              {/* <!-- Contact Card --> */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-[#7C3AED]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i
                      className="fa-solid fa-phone text-[#7C3AED] text-2xl"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-[#1A1A2E] font-bold text-xl mb-2">
                      Contact Us
                    </h3>
                    <div className="space-y-2">
                      <a
                        href="tel:+251900000000"
                        className="block text-[#10B981] hover:text-[#0EA970] transition-colors"
                      >
                        <i
                          className="fa-solid fa-phone mr-2"
                          aria-hidden="true"
                        ></i>
                        +251 900 000 000
                      </a>
                      <a
                        href="mailto:info@yummyburger.com"
                        className="block text-[#10B981] hover:text-[#0EA970] transition-colors"
                      >
                        <i
                          className="fa-solid fa-envelope mr-2"
                          aria-hidden="true"
                        ></i>
                        info@yummyburger.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
