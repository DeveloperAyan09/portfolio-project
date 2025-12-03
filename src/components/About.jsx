const About = () => {
  const techStack = [
    { name: 'HTML5', icon: '🌐', color: 'from-orange-500 to-red-500' },
    { name: 'CSS3', icon: '🎨', color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', icon: '⚡', color: 'from-yellow-400 to-yellow-600' },
    { name: 'React.js', icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', icon: '🟢', color: 'from-green-500 to-emerald-600' },
    { name: 'Express.js', icon: '🚂', color: 'from-gray-400 to-gray-600' },
    { name: 'MongoDB', icon: '🍃', color: 'from-green-600 to-green-800' },
    { name: 'TailwindCSS', icon: '💨', color: 'from-sky-400 to-blue-500' },
    { name: 'Git', icon: '📦', color: 'from-orange-600 to-red-600' },
    { name: 'GitHub', icon: '🐙', color: 'from-gray-700 to-gray-900' },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-secondary to-dark-bg"></div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-blue opacity-5 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink mx-auto rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          <div className="glass-effect rounded-2xl p-8 md:p-12 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-neon-blue/20 animate-scale-up">
            <div className="flex items-start gap-4 mb-6">
              <div className="text-5xl animate-float">👨‍💻</div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gradient mb-4">Full Stack Developer & Cybersecurity Enthusiast</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  I'm a passionate Full Stack Developer and Cybersecurity Enthusiast who recently completed a{' '}
                  <span className="text-neon-blue font-semibold">Full-Stack Development Course</span> mastering both Frontend and Backend technologies.
                  I love transforming creative ideas into interactive, high-performance web experiences.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="glass-effect rounded-lg p-4 text-center group hover:bg-neon-blue/10 transition-all duration-300">
                <div className="text-3xl font-bold text-neon-blue mb-1">15+</div>
                <div className="text-sm text-gray-400">Projects Built</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center group hover:bg-neon-purple/10 transition-all duration-300">
                <div className="text-3xl font-bold text-neon-purple mb-1">10+</div>
                <div className="text-sm text-gray-400">Tech Skills</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center group hover:bg-neon-pink/10 transition-all duration-300 col-span-2 md:col-span-1">
                <div className="text-3xl font-bold text-neon-pink mb-1">100%</div>
                <div className="text-sm text-gray-400">Dedication</div>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="text-3xl">🎓</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Education</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 group">
                <div className="w-3 h-3 bg-neon-blue rounded-full mt-2 group-hover:animate-pulse"></div>
                <div>
                  <h4 className="text-xl font-semibold text-white group-hover:text-neon-blue transition-colors">Sage University Indore</h4>
                  <p className="text-gray-400">Bachelor's Degree</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-3 h-3 bg-neon-purple rounded-full mt-2 group-hover:animate-pulse"></div>
                <div>
                  <h4 className="text-xl font-semibold text-white group-hover:text-neon-purple transition-colors">Full-Stack Development Course</h4>
                  <p className="text-gray-400">Comprehensive Frontend & Backend Mastery</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
              My <span className="text-gradient">Tech Arsenal</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {techStack.map((tech, index) => (
                <div
                  key={tech.name}
                  className="glass-effect rounded-xl p-6 text-center group hover:scale-110 transition-all duration-300 cursor-pointer animate-scale-up hover:shadow-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`text-5xl mb-3 group-hover:animate-bounce inline-block bg-gradient-to-r ${tech.color} bg-clip-text`}>
                    {tech.icon}
                  </div>
                  <div className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {tech.name}
                  </div>
                  <div className={`h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${tech.color} mx-auto mt-2 rounded-full`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
