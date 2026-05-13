/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import AboutSection from "./components/AboutSection";
import ProblemSection from "./components/ProblemSection";
import SolutionsSection from "./components/SolutionsSection";
import MethodSection from "./components/MethodSection";
import FunnelsSection from "./components/FunnelsSection";
import CasesSection from "./components/CasesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import TechnologySection from "./components/TechnologySection";
import DiagnosisCTA from "./components/DiagnosisCTA";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <AboutSection />
        <ProblemSection />
        <SolutionsSection />
        <MethodSection />
        <FunnelsSection />
        <CasesSection />
        <TestimonialsSection />
        <TechnologySection />
        <DiagnosisCTA />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}

