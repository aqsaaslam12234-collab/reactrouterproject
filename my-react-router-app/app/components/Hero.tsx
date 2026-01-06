const Hero = () => {
  return (
    <div className=" min-h-screen">
      <section className="container mx-auto flex px-5 py-20 md:flex-row flex-col items-center">
        
     
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
            <img 
              className="relative object-cover object-center rounded-lg shadow-2xl transform group-hover:scale-105 transition duration-300" 
              alt="hero" 
              src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=720&h=600&fit=crop" 
            />
          </div>
        </div>

        
        <div className="lg:grow md:w-1/2 lg:pl-20 md:pl-10 flex flex-col md:items-start md:text-left items-center text-center">
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Your Digital Experience
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus quo repellat, quasi nihil ad cupiditate vitae eligendi non, rem id sapiente facilis ratione corrupti, omnis vero! Quia voluptatibus ducimus modi. Discover the next generation of innovation. We combine cutting-edge technology with stunning design to create experiences that captivate and inspire.
          </p>
          
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-2xl hover:scale-105 transform transition duration-300">
              Get Started
            </button>
            
            <button className="px-8 py-4 bg-gray-400 text-white font-semibold rounded-lg border border-white/20 hover:bg-gray-300 transition duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;