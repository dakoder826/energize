const Action = () => {
  return (
    <section
      id="action"
      className="py-24 relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900"
    >
      {/* Reduced particles with optimized animation */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(8)].map(
          (
            _,
            i // Reduced to just 8 particles
          ) => (
            <div
              key={i}
              className="particle absolute rounded-full bg-white"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: "2px", // Fixed size instead of random
                height: "2px",
                animation: `float 15s linear infinite`, // Simplified animation
                opacity: 0.4,
                willChange: "transform",
                transform: `translateY(${Math.random() * 20}px)`, // Initial random position
              }}
            />
          )
        )}
      </div>

      {/* Single optimized gradient layer */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent animate-subtle-drift"
          style={{
            willChange: "transform",
          }}
        ></div>
      </div>

      {/* Reduced floating shapes - only 2 main ones */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-300/20 animate-gentle-float"
          style={{
            top: "20%",
            left: "15%",
            filter: "blur(40px)",
            willChange: "transform",
          }}
        />
        <div
          className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-purple-400/20 to-pink-300/20 animate-gentle-float-delayed"
          style={{
            bottom: "20%",
            right: "15%",
            filter: "blur(40px)",
            willChange: "transform",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-16">
          <h2
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-100"
            style={{ textShadow: "0 0 30px rgba(59, 130, 246, 0.7)" }}
          >
            A Brighter Future Together
          </h2>

          <div className="max-w-4xl mx-auto space-y-12">
            <p
              className="text-2xl text-blue-100/90 leading-relaxed"
              style={{ textShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
            >
              Canada's abundant energy resources and technological expertise
              position us uniquely to help address one of the world's most
              pressing challenges. Through responsible development, sustainable
              solutions, and international cooperation, we can help lift
              millions out of energy poverty while protecting our planet for
              future generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Action;
