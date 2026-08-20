import About from "./components/About";
import Hero from "./components/Hero";
import Missions from "./components/Missions";
import Problem from "./components/Problem";
import Sectors from "./components/Sectors";
import WhyUs from "./components/WhyUs";
import LeadForm from "./components/LeadForm";
import Footer from "./components/Footer";
import Process from "./components/Process";

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-hidden">
      {/* Hero — plein écran, inchangé */}
      <Hero />
       
      <div className="bg-[#e5e9eb] px-6 pb-6 pt-12 space-y-4 md:px-12 md:pt-16 md:space-y-5 lg:px-20">

        {/* Missions */}
        <div id="section-missions" className="scroll-mt-24 rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Missions />
        </div>

        {/* WhyUs */}
        <div id="section-why-us" className="scroll-mt-24 rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <WhyUs />
        </div>

        {/* SECTEURS */}
        <div id="section-secteurs" className="scroll-mt-24 rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Sectors />
        </div>

        {/* Process */}
        <div id="section-process" className="scroll-mt-24 rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Process />
        </div>
      
        {/* LeadForm — Le Lead Magnet / Formulaire de Conversion */}
        <div id="lead-magnet" className="scroll-mt-24 rounded-[2rem] overflow-hidden shadow-sm">
          <LeadForm />
        </div>

        {/* About */}
        <div id="about" className="scroll-mt-24 rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <About />
        </div>

      </div>
      <Footer />
    </main>
  );
}