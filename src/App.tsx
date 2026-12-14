import { useState } from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';
import ScrollRail from './components/ScrollRail';
import { useSectionKeys } from './hooks/useSectionKeys';
import { useSecretPhrase } from './hooks/useSecretPhrase';
import { useSeen } from './hooks/useSeen';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState('');

  const hire = () => {
    document.getElementById('contact')?.scrollIntoView();
    setToast('sudo: permission granted. Say hello below.');
  };

  useSectionKeys(!paletteOpen, () => setPaletteOpen(true));
  useSecretPhrase('sudo hire suyash', hire);
  useSeen('.section[data-path]');

  return (
    <>
      <Background />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <ScrollRail />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onHire={hire} onToast={setToast} />
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
