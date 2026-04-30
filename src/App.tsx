import { Navigate, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { AgencyAboutPage } from "./pages/AgencyAboutPage";
import { AgencyMarseillePage } from "./pages/AgencyMarseillePage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { GeoPage } from "./pages/GeoPage";
import { GoogleAdsPage } from "./pages/GoogleAdsPage";
import { HomePage } from "./pages/HomePage";
import { LeadsPage } from "./pages/LeadsPage";
import { MetaAdsPage } from "./pages/MetaAdsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { PricingPage } from "./pages/PricingPage";
import { RealisationsPage } from "./pages/RealisationsPage";
import { SeoPage } from "./pages/SeoPage";
import { ServicesPage } from "./pages/ServicesPage";
import { TermsPage } from "./pages/TermsPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/agence" element={<Navigate to="/agence/a-propos" replace />} />
        <Route path="/agence/a-propos" element={<AgencyAboutPage />} />
        <Route path="/agence/marseille" element={<AgencyMarseillePage />} />
        <Route path="/referencement" element={<Navigate to="/referencement/seo" replace />} />
        <Route path="/referencement/seo" element={<SeoPage />} />
        <Route path="/referencement/geo" element={<GeoPage />} />
        <Route path="/referencement/google-ads" element={<GoogleAdsPage />} />
        <Route path="/referencement/meta-ads" element={<MetaAdsPage />} />
        <Route path="/referencement/leads" element={<LeadsPage />} />
        <Route path="/realisations" element={<RealisationsPage />} />
        <Route path="/tarifs" element={<PricingPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/politique-confidentialite" element={<PrivacyPage />} />
        <Route path="/conditions-service" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
