import { useState, useEffect } from 'react';
import ConsentScreen from './components/ConsentScreen';
import HeroScreen from './components/HeroScreen';

function App() {
  const [currentSection, setCurrentSection] = useState(1);

  const nextSection = () => {
    setCurrentSection(prev => prev + 1);
  };

  useEffect(() => {
    // Add CRT flicker effect to the whole app
    document.body.classList.add('crt-flicker');
    return () => document.body.classList.remove('crt-flicker');
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {currentSection === 1 && <HeroScreen onNext={nextSection} />}
      {currentSection === 2 && <ConsentScreen onNext={nextSection} />}
    </div>
  );
}

export default App;

