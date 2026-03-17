import MainLayout from './components/layout/MainLayout';
import Hero from './components/cv/Hero';
import Experience from './components/cv/Experience';
import Education from './components/cv/Education';
import Skills from './components/cv/Skills';
import Projects from './components/cv/Projects';

function App() {
  return (
    <MainLayout>
      <div className="space-y-4 print:space-y-0">
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Skills />
      </div>
    </MainLayout>
  );
}

export default App;
