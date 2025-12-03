import { useState, useEffect } from 'react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Web Developer',
    'React Expert',
    'Backend Architect',
    'Tech Explorer',
    'Cybersecurity Learner'
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          isDeleting
            ? currentRole.substring(0, typedText.length - 1)
            : currentRole.substring(0, typedText.length + 1)
        );
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-accent animate-gradient-move bg-200%"></div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue opacity-10 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple opacity-10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-pink opacity-10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-fade-in-down">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 rounded-full animate-pulse-ring bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-50 blur-xl"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full overflow-hidden border-4 border-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink p-1 animate-float">
              <div className="w-full h-full rounded-full bg-dark-secondary flex items-center justify-center text-8xl font-bold text-gradient">
                AH
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-xl md:text-2xl text-gray-300">
              <span className="text-4xl animate-bounce">👋</span>
              <span>Hi, I'm</span>
              <span className="text-gradient font-bold text-2xl md:text-3xl">Ayan Hussain</span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Full Stack Developer | <br className="md:hidden" />
              <span className="text-gradient">Cybersecurity Enthusiast</span>
            </h1>

            <div className="h-16 md:h-20 flex items-center justify-center">
              <div className="text-2xl md:text-4xl font-semibold text-neon-blue">
                <span className="inline-block min-w-[300px] md:min-w-[400px] text-left">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>
            </div>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Sage University Indore
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-neon-blue/50"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <a
                href="/Ayan_Hussain_cv.pdf"
                download="Ayan_Hussain_Resume.pdf"
                className="group px-8 py-4 border-2 border-neon-blue rounded-lg font-semibold text-neon-blue hover:bg-neon-blue hover:text-dark-bg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-neon-blue/30"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neon-blue rounded-full flex justify-center p-2">
          <div className="w-1.5 h-3 bg-neon-blue rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
