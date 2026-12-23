import { useState } from 'react';
import { AboutWhySection } from './components/AboutWhySection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { DocumentModal } from './components/DocumentModal';
import { Footer } from './components/Footer';
import { GlobalReachSection } from './components/GlobalReachSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection, type InquiryPreset } from './components/InquirySection';
import { ProductPortfolio } from './components/ProductPortfolio';
import { SupplyChainSection } from './components/SupplyChainSection';
import { TechnicalExplorer } from './components/TechnicalExplorer';

export default function App() {
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const handleOpenQuote = (preset?: InquiryPreset) => {
    setInquiryPreset(preset ? { ...preset } : { tab: 'quote' });
    const target = document.getElementById('inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#111A16]">
      <Header onOpenQuote={handleOpenQuote} />

      <main className="flex-1">
        <HeroSection
          onOpenQuote={handleOpenQuote}
          onViewProfileSheet={() => setProfileModalOpen(true)}
        />
        <AboutWhySection />
        <ProductPortfolio onOpenQuote={handleOpenQuote} />
        <TechnicalExplorer onOpenQuote={handleOpenQuote} />
        <ApplicationsSection onOpenQuote={handleOpenQuote} />
        <SupplyChainSection />
        <GlobalReachSection />
        <InquirySection preset={inquiryPreset} />
      </main>

      <Footer onViewProfileSheet={() => setProfileModalOpen(true)} />

      <DocumentModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
