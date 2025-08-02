import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingWrapper from "./components/LoadingWrapper";

// Core Pages
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ContactPage from "./pages/ContactPage";
import Tools from "./pages/Tools";
import Careers from "./pages/Careers";
import SuccessStories from "./pages/SuccessStories";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
// Country Pages
import FrancePage from "./pages/FrancePage";
import JapanPage from "./pages/JapanPage";
import SpainPage from "./pages/SpainPage";
import SwedenPage from "./pages/SwedenPage";
import UKPage from "./pages/UKPage";
import IrelandPage from "./pages/IrelandPage";
import SouthKoreaPage from "./pages/SouthKoreaPage";
import NetherlandsPage from "./pages/NetherlandsPage";
import NewZealandPage from "./pages/NewZealandPage";
import ItalyPage from "./pages/ItalyPage";
import GermanyPage from "./pages/GermanyPage";
import CanadaPage from "./pages/CanadaPage";
import SingaporePage from "./pages/Singapore";
import AustraliaPage from "./pages/AustraliaPage";
import USA from "./pages/USAPage";
// Quiz App Components
import Home from "./components/Home_quiz";
import Quiz from "./components/Quiz";
import StartQuiz from "./components/StartQuiz";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <LoadingWrapper>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/success-stories" element={<SuccessStories />} />

            {/* Country Study Guide Pages */}
            <Route path="/canada" element={<CanadaPage />} />
            <Route path="/france" element={<FrancePage />} />
            <Route path="/germany" element={<GermanyPage />} />
            <Route path="/ireland" element={<IrelandPage />} />
            <Route path="/italy" element={<ItalyPage />} />
            <Route path="/japan" element={<JapanPage />} />
            <Route path="/netherlands" element={<NetherlandsPage />} />
            <Route path="/newzealand" element={<NewZealandPage />} />
            <Route path="/south-korea" element={<SouthKoreaPage />} />
            <Route path="/spain" element={<SpainPage />} />
            <Route path="/sweden" element={<SwedenPage />} />
            <Route path="/uk" element={<UKPage />} />
            <Route path="/singapore" element={<SingaporePage />} />
            <Route path="/australia" element={<AustraliaPage />} />
            <Route path="/usa" element={<USA />} />

            {/* Quiz App Routes */} 
            <Route path="/home" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/startquiz" element={<StartQuiz />} />

            {/* Fallback 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LoadingWrapper>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
