const Projects = () => {
  const projects = [
    {
      title: "Sangeet – Full Stack Music Streaming App",
      description:
        "A modern full-stack music streaming platform featuring authentication, song uploads, playlists, secure media handling, and a smooth UI. Built with Node.js, Express, MongoDB, Cloudinary, JWT Auth, and a React + Tailwind frontend.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
      gradient: "from-blue-500 to-indigo-500",
      icon: "🎵",
      liveLink: "https://vercel.com/ayans-projects-fc5a8d73",
      githubLink: "https://github.com/DeveloperAyan09",
    },

    {
      title: "EduVerse – Online Learning Platform",
      description:
        "A complete learning management system (LMS) featuring course creation, video delivery, dashboards, real-time progress tracking, secure login, and a clean responsive UI. Built with MERN stack and optimized for scalability.",
      tech: ["React", "Node.js", "MongoDB", "Express", "TailwindCSS"],
      gradient: "from-purple-500 to-pink-500",
      icon: "🎓",
      liveLink: "https://eduverse-fullstack.onrender.com/",
      githubLink: "https://github.com/DeveloperAyan09/eduverse",
    },

    {
      title: "TodoX – React Task Manager",
      description:
        "A powerful task management application with CRUD operations, state management using Redux, and real-time updates.",
      tech: ["React", "Redux", "Hooks", "Local Storage"],
      gradient: "from-green-500 to-emerald-500",
      icon: "✅",
      liveLink: "https://todo-redux-fawn-pi.vercel.app/",
      githubLink: "https://github.com/DeveloperAyan09/TODO-REDUX",
    },

    {
      title: "Portfolio 3.0 – Personal Website",
      description:
        "This stunning futuristic portfolio showcasing advanced animations, glassmorphism effects, and modern design patterns.",
      tech: ["React", "TailwindCSS", "Animations", "Responsive"],
      gradient: "from-orange-500 to-red-500",
      icon: "🚀",
      liveLink: "https://portfolio-project-three-topaz.vercel.app/",
      githubLink: "https://github.com/DeveloperAyan09/portfolio-project",
    },
  ];


  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-accent to-dark-bg"></div>

      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-blue opacity-5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neon-pink opacity-5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my latest work showcasing creativity, technical expertise, and passion for building exceptional web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass-effect rounded-2xl p-6 md:p-8 hover:scale-105 transition-all duration-500 cursor-pointer animate-scale-up relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

              <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`text-5xl group-hover:animate-bounce bg-gradient-to-r ${project.gradient} bg-clip-text`}>
                    {project.icon}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.liveLink}
                      className="p-2 rounded-lg bg-dark-bg/50 hover:bg-neon-blue/20 transition-all duration-300 group/btn"
                      title="Live Demo"
                    >
                      <svg className="w-5 h-5 text-gray-400 group-hover/btn:text-neon-blue transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <a
                      href={project.githubLink}
                      className="p-2 rounded-lg bg-dark-bg/50 hover:bg-neon-purple/20 transition-all duration-300 group/btn"
                      title="GitHub Repo"
                    >
                      <svg className="w-5 h-5 text-gray-400 group-hover/btn:text-neon-purple transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.gradient} bg-opacity-10 text-white border border-white/10 group-hover:border-white/30 transition-all`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-block glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 group">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl group-hover:animate-spin">🔗</div>
              <h3 className="text-2xl font-bold text-white">View All Projects</h3>
            </div>
            <p className="text-gray-400 mb-4">Explore more of my work on Vercel</p>
            <a
              href="https://vercel.com/ayans-projects-fc5a8d73"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white hover:shadow-xl hover:shadow-neon-blue/50 transition-all duration-300 group-hover:scale-105"
            >
              <span>Visit My Vercel Projects</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
