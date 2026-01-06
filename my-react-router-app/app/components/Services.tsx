const Services = () => {
  return (
    <div className="bg-linear-to-br from-slate-50 to-gray-100 py-4  ">
      
      <h1 className="text-center mb-16 text-5xl md:text-6xl font-bold bg-linear-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mt-2">
        Features
      </h1>
      <section className="container px-5 mx-auto flex flex-wrap">
        <div className="lg:w-1/2 w-full mb-10 lg:mb-0 rounded-2xl overflow-hidden">
          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-pink-600/20 group-hover:opacity-0 transition-opacity duration-500"></div>
            <img
              alt="feature"
              className="object-cover object-center h-full w-full transform group-hover:scale-110 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=460&h=500&fit=crop"
            />
          </div>
        </div>

        <div className="flex flex-col flex-wrap lg:py-6 -mb-10 lg:w-1/2 lg:pl-12 lg:text-left text-center">
          <div className="flex flex-col mb-10 lg:items-start items-center group">
            <div className="w-16 h-16 inline-flex items-center justify-center rounded-2xl bg-linear-to-br from-purple-500 to-pink-500 text-white mb-5 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-8 h-8"
                viewBox="0 0 24 24"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div className="grow">
              <h2 className="text-gray-900 text-2xl font-bold mb-3">
                Shooting Stars
              </h2>
              <p className="leading-relaxed text-gray-600 text-base">
                Transform your vision into reality with our innovative solutions
                that deliver exceptional results and drive growth.
              </p>
              <a className="mt-4 text-purple-600 font-semibold inline-flex items-center cursor-pointer group-hover:gap-2 transition-all">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col mb-10 lg:items-start items-center group">
            <div className="w-16 h-16 inline-flex items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-cyan-500 text-white mb-5 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-8 h-8"
                viewBox="0 0 24 24"
              >
                <circle cx="6" cy="6" r="3"></circle>
                <circle cx="6" cy="18" r="3"></circle>
                <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
              </svg>
            </div>
            <div className="grow">
              <h2 className="text-gray-900 text-2xl font-bold mb-3">
                The Catalyzer
              </h2>
              <p className="leading-relaxed text-gray-600 text-base">
                Accelerate your success with cutting-edge strategies designed to
                maximize efficiency and impact in your business.
              </p>
              <a className="mt-4 text-blue-600 font-semibold inline-flex items-center cursor-pointer group-hover:gap-2 transition-all">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col mb-10 lg:items-start items-center group">
            <div className="w-16 h-16 inline-flex items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-red-500 text-white mb-5 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-8 h-8"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="grow">
              <h2 className="text-gray-900 text-2xl font-bold mb-3">Neptune</h2>
              <p className="leading-relaxed text-gray-600 text-base">
                Dive deep into powerful analytics and insights that empower you
                to make data-driven decisions for sustainable growth.
              </p>
              <a className="mt-4 text-orange-600 font-semibold inline-flex items-center cursor-pointer group-hover:gap-2 transition-all">
                Learn More
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
