import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/layout";
import CommandPalette from "./components/ui/CommandPalette";
import ScrollProgress from "./components/ui/ScrollProgress";
import {
  HeroSection,
  FeaturesSection,
  DownloadSection,
  PricingSection,
  Content,
} from "./components/sections";
import {
  PrivacyPage,
  TermsPage,
  DownloadPage,
  PricingPage,
} from "./components/pages";
import SmoothScroll from "./components/SmoothScroll";
import "./styles/index.css";
import ThemeInitializer from "./components/ThemeInitializer";

const App = () => {
  return (
    <Router>
      <ThemeInitializer />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <CommandPalette />
      <SmoothScroll>
        <Routes>
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="/"
            element={
              <main id="main-content">
                <Header />
                <HeroSection />
                <FeaturesSection />
                <Content />
                <PricingSection />
                <DownloadSection />
                <Footer />
              </main>
            }
          />
        </Routes>
      </SmoothScroll>
    </Router>
  );
};

export default App;
