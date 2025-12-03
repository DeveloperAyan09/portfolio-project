const TechStack = () => {
  const frontend = [
    { name: 'HTML5', icon: '🌐', color: 'text-orange-500' },
    { name: 'CSS3', icon: '🎨', color: 'text-blue-500' },
    { name: 'JavaScript', icon: '⚡', color: 'text-yellow-400' },
    { name: 'React', icon: '⚛️', color: 'text-cyan-400' },
    { name: 'Tailwind', icon: '💨', color: 'text-sky-400' },
  ];

  const backend = [
    { name: 'Node.js', icon: '🟢', color: 'text-green-500' },
    { name: 'Express', icon: '🚂', color: 'text-gray-400' },
    { name: 'MongoDB', icon: '🍃', color: 'text-green-600' },
  ];

  return (
    <section id="techstack" className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-secondary to-dark-bg"></div>

      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-neon-purple opacity-5 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The powerful technologies I use to bring ideas to life
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          <div className="glass-effect rounded-2xl p-8 md:p-12 animate-scale-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="text-3xl animate-float">🎨</div>
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="text-gradient">Frontend</span> Development
              </h3>
            </div>

            <div className="relative">
              <div className="absolute inset-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full blur-sm"></div>
              <div className="absolute inset-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-full"></div>

              <div className="relative flex justify-around items-center pt-12">
                {frontend.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="group flex flex-col items-center cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                      <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center glass-effect rounded-full group-hover:scale-125 transition-all duration-500 group-hover:animate-float">
                        <span className={`text-3xl md:text-4xl ${tech.color}`}>{tech.icon}</span>
                      </div>
                    </div>
                    <span className="text-sm md:text-base font-semibold text-gray-400 group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-8 md:p-12 animate-scale-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="text-3xl animate-float" style={{ animationDelay: '1s' }}>⚙️</div>
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="text-gradient">Backend</span> Development
              </h3>
            </div>

            <div className="relative">
              <div className="absolute inset-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-full blur-sm"></div>
              <div className="absolute inset-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-full"></div>

              <div className="relative flex justify-around items-center pt-12">
                {backend.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="group flex flex-col items-center cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${(index + frontend.length) * 0.1}s` }}
                  >
                    <div className="relative mb-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                      <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center glass-effect rounded-full group-hover:scale-125 transition-all duration-500 group-hover:animate-float">
                        <span className={`text-3xl md:text-4xl ${tech.color}`}>{tech.icon}</span>
                      </div>
                    </div>
                    <span className="text-sm md:text-base font-semibold text-gray-400 group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center glass-effect rounded-2xl p-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="text-3xl animate-pulse">🔒</div>
              <h3 className="text-xl md:text-2xl font-bold text-gradient">
                Cybersecurity Enthusiast
              </h3>
            </div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Passionate about web security, ethical hacking, and building secure applications that protect user data and privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
