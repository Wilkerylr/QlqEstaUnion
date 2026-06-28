import AlertBanner from './components/AlertBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisionSection from './components/VisionSection';
import SuppliesSection from './components/SuppliesSection';
import CentersSection from './components/CentersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

/**
 * Componente principal de la landing page QLQ esta unión.
 * Ensambla todas las secciones en orden.
 */
function App() {
  return (
    <>
      <AlertBanner />
      <Navbar />
      <main>
        <Hero />
        <VisionSection />
        <SuppliesSection />
        <CentersSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;