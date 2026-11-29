import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DisclaimerBar from "@/components/DisclaimerBar";
import { LanguageProvider } from "@/lib/LanguageContext";

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <DisclaimerBar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </div>
    </LanguageProvider>
  );
}