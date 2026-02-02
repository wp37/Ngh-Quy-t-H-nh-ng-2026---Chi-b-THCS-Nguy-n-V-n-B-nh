
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import Timeline from './components/Timeline';
import Tasks from './components/Tasks';
import News from './components/News';
import PartyBuilding from './components/PartyBuilding';
import Documents from './components/Documents';
import Feedback from './components/Feedback';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const reveal = () => {
      const reveals = document.querySelectorAll(".reveal");
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add("active");
        }
      }
    };

    window.addEventListener("scroll", reveal);
    reveal();

    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-party-yellow selection:text-red-900">
      <Header />
      <main className="flex-grow pt-16">
        <Hero />
        <Pillars />
        <Timeline />
        <Tasks />
        <News />
        <PartyBuilding />
        <Documents />
        <Feedback />
      </main>
      <Footer />
    </div>
  );
};

export default App;
