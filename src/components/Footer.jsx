import { useState, useEffect } from 'react';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Define social links OUTSIDE of JSX
  const socialLinks = [
    {
      name: "X (Twitter)",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 ... " />
        </svg>
      ),
      color: "hover:text-sky-400",
      link: "https://x.com/DeveloperAyan09",
    },
    {
      name: "Email",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: "hover:text-neon-blue",
      link: "mailto:ayanhussain09786@gmail.com",
    },
    {
      name: "GitHub",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 ..." clipRule="evenodd" />
        </svg>
      ),
      color: "hover:text-gray-300",
      link: "https://github.com/DeveloperAyan09",
    },
    {
      name: "LinkedIn",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328..." />
        </svg>
      ),
      color: "hover:text-blue-400",
      link: "https://www.linkedin.com/in/ayan4hussain/",
    },
  ];

  return (
    <footer id="contact" className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-accent to-dark-secondary"></div>

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple opacity-5 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Feel free to reach out for collaborations, opportunities, or just a friendly chat!
          </p>

          <div className="flex justify-center gap-6 mb-12">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-4 glass-effect rounded-xl ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-xl`}
                aria-label={social.name}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-7 h-7 flex items-center justify-center ">
                    {social.icon}
                  </div>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs text-gray-400 whitespace-nowrap">{social.name}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                <p className="flex items-center gap-2">
                  © 2025 Ayan Hussain. Built with
                  <span className="text-red-500 animate-pulse">❤️</span>
                  using React & TailwindCSS.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Powered by</span>
                <span className="text-gradient font-semibold">Innovation</span>
              </div>
            </div>
          </div>
        </div>

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-fade-in group"
            aria-label="Scroll to top"
          >
            <svg
              className="w-6 h-6 text-white group-hover:animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}
      </div>
    </footer>
  );
};

export default Footer;
