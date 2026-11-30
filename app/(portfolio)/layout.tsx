import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import TopNavbar from "@/components/layout/TopNavbar";
import Footer from "@/components/layout/Footer";
import BottomDock from "@/components/layout/BottomDock";
import Background from "@/components/sections/Background";
import PageTransition from "@/components/shared/PageTransition";
import InitialLoader from "@/components/shared/InitialLoader";
import SearchBar from "@/components/shared/SearchBar";
import AIAssistant from "@/components/shared/AIAssistant";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import ClientPremiumCursor from "@/components/effects/ClientPremiumCursor";
import { BackgroundStateProvider } from "@/components/providers/BackgroundStateProvider";
import SectionRevealObserver from "@/components/effects/SectionRevealObserver";
import ScrollProgressBar from "@/components/effects/ScrollProgressBar";
import TelemetryBadge from "@/components/ui/TelemetryBadge";

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgressBar />
      <InitialLoader />
      <BackgroundStateProvider>
        <SectionRevealObserver />
        <SmoothScrollProvider>
          <Background />
          <TopNavbar />
          <ClientPremiumCursor />
          <SearchBar />
          <AIAssistant />
          <main className="relative z-10">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
          <TelemetryBadge />
          <BottomDock />
        </SmoothScrollProvider>
      </BackgroundStateProvider>
      <ServiceWorkerRegistration />
    </>
  );
}
