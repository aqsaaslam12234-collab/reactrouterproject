const Header = () => {
  return (
    <header className="bg-linear-to-r from-purple-900 via-purple-600 to-indigo-600 shadow-2xl">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <a className="flex title-font font-medium items-center text-white mb-4 md:mb-0 cursor-pointer group">
          <div className="w-12 h-12 bg-linear-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-400/50 group-hover:scale-110 transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              className="w-7 h-7 text-white"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <span className="ml-3 text-2xl font-bold tracking-wide bg-linear-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Digital Hub
          </span>
        </a>

        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center gap-8">
          <a className="text-purple-100 hover:text-white cursor-pointer transition-all duration-300 font-medium relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-pink-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </a>
          <a className="text-purple-100 hover:text-white cursor-pointer transition-all duration-300 font-medium relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-pink-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </a>
          <a className="text-purple-100 hover:text-white cursor-pointer transition-all duration-300 font-medium relative group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-pink-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </a>
          <a className="text-purple-100 hover:text-white cursor-pointer transition-all duration-300 font-medium relative group">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-pink-400 to-purple-400 group-hover:w-full transition-all duration-300 rounded-full"></span>
          </a>
        </nav>

        <button className="inline-flex items-center bg-linear-to-r from-pink-500 to-purple-500 text-white border-0 py-3 px-7 focus:outline-none hover:from-pink-600 hover:to-purple-600 rounded-full font-bold shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 mt-4 md:mt-0">
          Get Started
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            className="w-4 h-4 ml-2"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
