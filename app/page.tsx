import About from "./components/About";
import Hero from "./components/Hero";
import Missions from "./components/Missions";
import Problem from "./components/Problem";
import ProblemStats from "./components/ProblemStats";
import Proactivity from "./components/Proactivity";
import Sectors from "./components/Sectors";
import Triggers from "./components/Triggers";
import WhyUs from "./components/WhyUs";
import Pricing from "./components/Pricing";
import LeadForm from "./components/LeadForm";
import Footer from "./components/Footer";
import Process from "./components/Process";



export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-x-hidden">
      {/* Hero — plein écran, inchangé */}
      <Hero />

      <ProblemStats />
      <Missions />
      <Triggers />

      {/* Fond #d5e1f3ff + cartes pour les sections suivantes */}
      <div className="bg-blue-100 px-6 pb-6 pt-5 space-y-4 md:px-12 md:pt-6 md:space-y-5 lg:px-20">
        {/* Problem — carte blanche */}
       {/*  <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Problem />
        </div>*/}

        {/* Missions — carte sombre */}
        <div className="rounded-[2rem] overflow-hidden shadow-sm">
          
        </div>

        {/* WhyUs — carte sombre (Dark Inversion) */}
        <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <WhyUs />
        </div>

        {/* SECTEURS — placé sous WhyUs */}
        <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Sectors />
        </div>

        {/* Proactivity — carte blanche */}
       {/* <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Proactivity />
        </div>*/}

        <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Process />
        </div>

        {/* Pricing — carte blanche (Dalle de Cotation) */}
        <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <Pricing />
        </div>

        {/* LeadForm — Le Lead Magnet / Formulaire de Conversion */}
        <div className="rounded-[2rem] overflow-hidden shadow-sm">
          <LeadForm />
        </div>

        {/* About — carte blanche */}
        <div className="rounded-[2rem] overflow-hidden bg-white shadow-sm">
          <About />
        </div>
      </div>
      <Footer />
    </main>
  );
}