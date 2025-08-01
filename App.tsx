import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceSchedule } from './components/ServiceSchedule';
import { LiveStream } from './components/LiveStream';
import { MinistryHighlights } from './components/MinistryHighlights';
import { About } from './components/About';
import { Articles } from './components/Articles';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <ServiceSchedule />
        <LiveStream />
        <MinistryHighlights />
        <About />
        <Articles />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}