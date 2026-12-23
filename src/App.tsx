import { useEffect, useState } from 'react';
import { ArrowLeft, MessageSquareText } from 'lucide-react';
import { AboutWhySection } from './components/AboutWhySection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { DocumentModal } from './components/DocumentModal';
import { Footer } from './components/Footer';
import { GlobalReachSection } from './components/GlobalReachSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeDirectorySection } from './components/HomeDirectorySection';
import { InquirySection, type InquiryPreset } from './components/InquirySection';
import { PageBanner, SubpageFooterStrip } from './components/PageBanner';
import { ProductPortfolio } from './components/ProductPortfolio';
import { SupplyChainSection } from './components/SupplyChainSection';
import { TechnicalExplorer } from './components/TechnicalExplorer';
import { PAGE_HASH_MAP, parsePageFromHash, type PageId } from './types/navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home'
  );
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parsePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    const targetHash = PAGE_HASH_MAP[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (preset?: InquiryPreset) => {
    setInquiryPreset(preset ? { ...preset } : { tab: 'quote' });
    navigateTo('quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111A16]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenQuote={handleOpenQuote}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onNavigate={navigateTo}
              onOpenQuote={handleOpenQuote}
              onViewProfileSheet={() => setProfileModalOpen(true)}
            />
            <HomeDirectorySection
              onNavigate={navigateTo}
              onOpenQuote={handleOpenQuote}
            />
            <AboutWhySection />
          </>
        )}

        {currentPage === 'products' && (
          <>
            <PageBanner
              pageLabel="Products"
              kicker="Product Portfolio & Raw Materials"
              title="Products & Raw Material Feedstocks"
              summary="Explore coconut shell, coal, and wood-based activated carbon across GAC, PAC, EAC pellets, acid-washed, and impregnated custom specifications."
              highlightMetrics={[
                { value: '3', label: 'Physical Forms' },
                { value: '3', label: 'Carbon Feedstocks' },
                { value: '4×8–325', label: 'US Mesh Range' },
              ]}
              onNavigate={navigateTo}
            />
            <ProductPortfolio onOpenQuote={handleOpenQuote} />
            <SubpageFooterStrip
              nextPage={{ id: 'specifications', label: 'Specifications' }}
              onNavigate={navigateTo}
              onOpenQuote={() => handleOpenQuote({ tab: 'quote' })}
            />
          </>
        )}

        {currentPage === 'specifications' && (
          <>
            <PageBanner
              pageLabel="Specifications"
              kicker="Technical Data Sheets & ASTM Standards"
              title="Specifications & Laboratory Matrix"
              summary="Compare all 7 EFC 8×30 ASTM data sheets side-by-side, filter 24 brochure grades, convert US Mesh to millimeters, and inspect 20 QC test methods."
              highlightMetrics={[
                { value: '7', label: 'ASTM TDS Sheets' },
                { value: '24', label: 'Brochure Grades' },
                { value: '20', label: 'In-House QC Tests' },
              ]}
              onNavigate={navigateTo}
            />
            <TechnicalExplorer onOpenQuote={handleOpenQuote} />
            <SubpageFooterStrip
              prevPage={{ id: 'products', label: 'Products' }}
              nextPage={{ id: 'applications', label: 'Applications' }}
              onNavigate={navigateTo}
              onOpenQuote={() => handleOpenQuote({ tab: 'quote' })}
            />
          </>
        )}

        {currentPage === 'applications' && (
          <>
            <PageBanner
              pageLabel="Applications"
              kicker="Industrial Adsorption Sectors"
              title="Applications Across Water, Air, Gold & Energy"
              summary="Matched microporous and mesoporous activated carbon grades engineered for municipal water, gas purification, CIL/CIP gold extraction, and EDLC Super Carbon."
              highlightMetrics={[
                { value: '5', label: 'Core Sectors' },
                { value: '13', label: 'Phase Matrix Uses' },
                { value: '2000+ IV', label: 'Super Carbon Peak' },
              ]}
              onNavigate={navigateTo}
            />
            <ApplicationsSection onOpenQuote={handleOpenQuote} />
            <SubpageFooterStrip
              prevPage={{ id: 'specifications', label: 'Specifications' }}
              nextPage={{ id: 'supply-chain', label: 'Supply Chain' }}
              onNavigate={navigateTo}
              onOpenQuote={() => handleOpenQuote({ tab: 'quote' })}
            />
          </>
        )}

        {currentPage === 'supply-chain' && (
          <>
            <PageBanner
              pageLabel="Supply Chain"
              kicker="Manufacturing, QA & Export Packaging"
              title="End-to-End Indian Supply Chain"
              summary="From coconut shell carbonization and rotary-kiln steam activation to batch ASTM verification, private-label packaging, and ISPM 15 export palletization."
              highlightMetrics={[
                { value: '8', label: 'Supply Chain Stages' },
                { value: '9', label: 'Export Services' },
                { value: 'ISPM 15', label: 'Export Palletized' },
              ]}
              onNavigate={navigateTo}
            />
            <SupplyChainSection />
            <SubpageFooterStrip
              prevPage={{ id: 'applications', label: 'Applications' }}
              nextPage={{ id: 'global-reach', label: 'Global Reach' }}
              onNavigate={navigateTo}
              onOpenQuote={() => handleOpenQuote({ tab: 'quote' })}
            />
          </>
        )}

        {currentPage === 'global-reach' && (
          <>
            <PageBanner
              pageLabel="Global Reach"
              kicker="International FOB & CIF Corridors"
              title="Global Export Network Across 30 Countries"
              summary="Explore active container shipping lanes from India to Europe, the Americas, Middle East, Africa, and Asia-Pacific with direct CIF quotation pre-fill."
              highlightMetrics={[
                { value: '30', label: 'Export Countries' },
                { value: '5', label: 'Global Regions' },
                { value: 'FOB / CIF', label: 'Incoterms' },
              ]}
              onNavigate={navigateTo}
            />
            <GlobalReachSection onOpenQuote={handleOpenQuote} />
            <SubpageFooterStrip
              prevPage={{ id: 'supply-chain', label: 'Supply Chain' }}
              nextPage={{ id: 'quote', label: 'Request Quote' }}
              onNavigate={navigateTo}
              onOpenQuote={() => handleOpenQuote({ tab: 'quote' })}
            />
          </>
        )}

        {currentPage === 'quote' && (
          <>
            <PageBanner
              pageLabel="Request Quote"
              kicker="Square Route Export Desk"
              title="Request Quotation, Sample, or Technical Review"
              summary="Submit your activated carbon parameters, packaging preferences, and destination port to receive transparent FOB/CIF pricing and ASTM COA documentation."
              onNavigate={navigateTo}
            />
            <InquirySection preset={inquiryPreset} />
            <SubpageFooterStrip
              prevPage={{ id: 'global-reach', label: 'Global Reach' }}
              onNavigate={navigateTo}
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenQuote={handleOpenQuote}
        onViewProfileSheet={() => setProfileModalOpen(true)}
      />

      {currentPage !== 'home' ? (
        <button
          type="button"
          onClick={() => navigateTo('home')}
          aria-label="Back to Home"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B261F] hover:bg-[#DFB664] hover:text-[#061713] border border-[#DFB664]/45 rounded-full shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          Back to Home
        </button>
      ) : (
        <button
          type="button"
          onClick={() => handleOpenQuote({ tab: 'quote' })}
          aria-label="Quick Request Quote"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0E5A42] hover:bg-[#093E2D] text-white shadow-xl shadow-[#0E5A42]/35 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
        >
          <MessageSquareText className="w-5 h-5" />
        </button>
      )}

      <DocumentModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
