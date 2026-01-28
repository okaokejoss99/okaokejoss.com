import React from 'react';
import Header from './components/Header';
import About from './components/About';
import LatestProjects from './components/LatestProjects';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import KeyOfferings from './components/KeyOfferings';
import Footer from './components/Footer';
import Achievements from './components/Achievements'; // Import the new Achievements component
import { Toaster } from 'react-hot-toast'; // Import Toaster
import UnderConstructionBanner from './components/UnderConstructionBanner'; // Import the new component

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-text">
      <Toaster position="bottom-right" reverseOrder={false} /> {/* Add Toaster component */}
      <UnderConstructionBanner /> {/* Add the Under Construction banner */}
      <Header />
      <About />
      <LatestProjects />
      <Skills />
      <Services />
      <Achievements /> {/* Add the Achievements component here */}
      {/* <Portfolio /> */}
      {/* <Blog /> */}
      <Contact />
      <KeyOfferings />
      <Footer />
    </div>
  );
}

export default App;
