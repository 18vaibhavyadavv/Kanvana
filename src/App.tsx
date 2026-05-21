import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FloatingLeaves from './components/FloatingLeaves';
import Footer from './components/Footer';

// Lazy load below-fold sections for performance
const MissionSection = lazy(() => import('./components/MissionSection'));
const WhyTreesSection = lazy(() => import('./components/WhyTreesSection'));
const CompareSection = lazy(() => import('./components/CompareSection'));
const CommunityBanner = lazy(() => import('./components/CommunityBanner'));
const GreenHeroesSection = lazy(() => import('./components/GreenHeroesSection'));
const SupportSection = lazy(() => import('./components/SupportSection'));
const FutureVisionSection = lazy(() => import('./components/FutureVisionSection'));
const JoinUsSection = lazy(() => import('./components/JoinUsSection'));
const FAQSection = lazy(() => import('./components/FAQSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

function SectionLoader() {
  return (
    <div className="min-h-64 flex items-center justify-center">
      <div className="flex items-center gap-3 text-green-400">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a1f0e] overflow-x-hidden">
      {/* Floating Leaves */}
      <FloatingLeaves />

      {/* Navigation */}
      <Navbar />

      {/* Hero - Always loaded immediately */}
      <HeroSection />

      {/* Lazy-loaded sections */}
      <Suspense fallback={<SectionLoader />}>
        <MissionSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <WhyTreesSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <CompareSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <CommunityBanner />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <GreenHeroesSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <SupportSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <FutureVisionSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <JoinUsSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <FAQSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ContactSection />
      </Suspense>

      {/* Footer */}
      <Footer />
    </div>
  );
}
