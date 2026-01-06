const Contact = () => {
  return (
    <div className="bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-linear-to-br from-purple-500 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-linear-to-tr from-pink-500 to-transparent rounded-full blur-3xl"></div>
      </div>

      <section className="relative z-10 container px-5 mx-auto">
        <div className="text-center w-full mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-gray-300 text-lg">
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>

        <div className="lg:w-1/2 md:w-2/3 mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
            <div className="flex flex-wrap -m-2">
              <div className="p-2 w-full md:w-1/2">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className="leading-7 text-sm text-gray-300 font-medium"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full bg-white/5 rounded-lg border border-white/10 focus:border-purple-500 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/50 text-base outline-none text-white py-3 px-4 leading-8 transition-all duration-200"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="p-2 w-full md:w-1/2">
                <div className="relative">
                  <label
                    htmlFor="email"
                    className="leading-7 text-sm text-gray-300 font-medium"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full bg-white/5 rounded-lg border border-white/10 focus:border-purple-500 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/50 text-base outline-none text-white py-3 px-4 leading-8 transition-all duration-200"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="p-2 w-full">
                <div className="relative">
                  <label
                    htmlFor="message"
                    className="leading-7 text-sm text-gray-300 font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="w-full bg-white/5 rounded-lg border border-white/10 focus:border-purple-500 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/50 h-32 text-base outline-none text-white py-3 px-4 resize-none leading-6 transition-all duration-200"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
              </div>

              <div className="p-2 w-full">
                <button className="w-full md:w-auto flex mx-auto text-white bg-linear-to-r from-purple-600 to-pink-600 border-0 py-3 px-10 focus:outline-none hover:shadow-2xl hover:shadow-purple-500/50 rounded-lg text-lg font-semibold transform hover:scale-105 transition-all duration-300">
                  Send Message
                </button>
              </div>

              <div className="p-2 w-full pt-8 mt-8 border-t border-white/10 text-center">
                <a className="text-purple-400 hover:text-purple-300 transition-colors text-lg font-medium">
                  example@email.com
                </a>
                <p className="leading-normal my-5 text-gray-300">
                  49 Smith St.
                  <br />
                  Saint Cloud, MN 56301
                </p>

                <span className="inline-flex gap-4 mt-4">
                  <a className="text-gray-400 hover:text-white transition-all transform hover:scale-110 cursor-pointer">
                    <svg
                      fill="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                    </svg>
                  </a>
                  <a className="text-gray-400 hover:text-white transition-all transform hover:scale-110 cursor-pointer">
                    <svg
                      fill="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                    </svg>
                  </a>
                  <a className="text-gray-400 hover:text-white transition-all transform hover:scale-110 cursor-pointer">
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                    >
                      <rect
                        width="20"
                        height="20"
                        x="2"
                        y="2"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                    </svg>
                  </a>
                  <a className="text-gray-400 hover:text-white transition-all transform hover:scale-110 cursor-pointer">
                    <svg
                      fill="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                    </svg>
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
