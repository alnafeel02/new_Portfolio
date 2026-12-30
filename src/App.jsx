import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CodeWindow from './components/CodeWindow';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';

function App() {
  useTheme();

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <CodeWindow />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
