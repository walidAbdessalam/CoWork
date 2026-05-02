import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Spaces from './components/Spaces';
import Facilities from './components/Facilities';
import ProcessSteps from './components/ProcessSteps';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#F9FAFB] min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <Spaces />
        <Facilities />
        <ProcessSteps />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
