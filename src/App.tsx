import { useRef } from 'react';
import { AboutSection } from './components/AboutSection';
import { AiAgentsSection } from './components/AiAgentsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { RecognitionSection } from './components/RecognitionSection';
import { TechStackSection } from './components/TechStackSection';
import { VenturesSection } from './components/VenturesSection';

export default function App() {
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  const focusContactForm = () => {
    window.setTimeout(() => {
      contactNameRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#080e1d] font-sans text-[#f8fafc] antialiased selection:bg-[#06b6d4]/30 selection:text-[#f8fafc]">
      <Header onHireClick={focusContactForm} />
      <main className="pt-20">
        <HeroSection onLetsTalkClick={focusContactForm} />
        <AboutSection />
        <AiAgentsSection />
        <VenturesSection />
        <ExperienceSection />
        <TechStackSection />
        <OpenSourceSection />
        <RecognitionSection />
        <ContactSection nameInputRef={contactNameRef} />
      </main>
      <Footer />
    </div>
  );
}
