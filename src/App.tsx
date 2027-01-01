import {useState} from 'react';
import {Phone} from 'lucide-react';
import {CalendlyWidget} from './components/CalendlyWidget';
import {CallSummaryCardSection} from './components/CallSummaryCardSection';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {LegalPage, type LegalDocType} from './components/LegalPage';
import {LiveDemosSection} from './components/LiveDemosSection';
import {Navbar} from './components/Navbar';
import {PricingSection} from './components/PricingSection';
import {ServicesSection} from './components/ServicesSection';
import {TargetSectorsSection} from './components/TargetSectorsSection';
import {WorkflowSection} from './components/WorkflowSection';
import type {ServiceInterest} from './config/siteConfig';

export default function App() {
  const [selectedService, setSelectedService] =
    useState<ServiceInterest>('Pack completo');
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(null);

  const scrollToSection = (id: string) => {
    if (activeLegalDoc !== null) {
      setActiveLegalDoc(null);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({behavior: 'smooth'});
      }, 40);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleRequestService = (service: ServiceInterest) => {
    setSelectedService(service);
    scrollToSection('contacto');
  };

  const openLegalDoc = (doc: LegalDocType) => {
    setActiveLegalDoc(doc);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Navbar
        onNavigateContact={() => scrollToSection('contacto')}
        onNavigateHome={() => {
          setActiveLegalDoc(null);
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onNavigateAnchor={scrollToSection}
      />

      <main>
        {activeLegalDoc ? (
          <LegalPage
            docType={activeLegalDoc}
            onBack={() => {
              setActiveLegalDoc(null);
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        ) : (
          <>
            <HeroSection
              onScrollToWhatsAppDemo={() => scrollToSection('demo-whatsapp')}
            />

            <ServicesSection
              onSelectDemo={() => scrollToSection('demos')}
              onRequestService={handleRequestService}
            />

            <TargetSectorsSection />

            <LiveDemosSection />

            <CallSummaryCardSection />

            <WorkflowSection />

            <PricingSection onSelectPlan={handleRequestService} />

            <FaqSection />

            <CalendlyWidget />

            <ContactSection
              selectedService={selectedService}
              onOpenPrivacy={() => openLegalDoc('privacy')}
            />
          </>
        )}
      </main>

      <Footer
        onOpenPrivacy={() => openLegalDoc('privacy')}
        onOpenLegal={() => openLegalDoc('legal')}
        onNavigateAnchor={scrollToSection}
      />

      {!activeLegalDoc && (
        <button
          type="button"
          onClick={() => scrollToSection('demo-voz-claudia')}
          className="fixed right-4 bottom-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md whitespace-nowrap transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:right-6 sm:bottom-6 cursor-pointer"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Hablar con Claudia</span>
        </button>
      )}
    </div>
  );
}
