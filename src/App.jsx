import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Footer from './components/Footer';


function App() {
  return (
    <div className="relative w-full overflow-x-hidden">
    
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <Footer />
    </div>
  );
}

export default App;
