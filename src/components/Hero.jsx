import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex  justify-center bg-gradient-to-b from-white to-blue-50 pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Powering Global
              <span className="text-blue-600"> Progress</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Canada's energy sector holds the key to lifting millions out of
              energy poverty. Through sustainable development and responsible
              resource management, we can create a brighter future for
              communities worldwide.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#impact"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Learn More
              </a>
              <a
                href="#action"
                className="inline-flex items-center justify-center px-6 py-3 border border-blue-600 text-base font-medium rounded-md text-blue-600 bg-transparent hover:bg-blue-50 transition-colors"
              >
                Take Action
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Renewable energy infrastructure"
                className="w-full h-full object-cover"
              />
            </div>
            {/* <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-blue-600">940M</div>
                <div className="text-sm text-gray-600 leading-tight">
                  People without
                  <br />
                  access to electricity
                </div>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
