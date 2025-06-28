import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ContactPage from "./pages/ContactPage";
import Tools from "./pages/Tools";
import Careers from "./pages/Careers";
import SuccessStories from "./pages/SuccessStories";
import NotFound from "./pages/NotFound";
import FrancePage from "./pages/FrancePage";
import JapanPage from "./pages/JapanPage";
import SpainPage from "./pages/SpainPage";
import SwedenPage from "./pages/SwedenPage";
import UKPage from "./pages/UKPage";
import IrelandPage from "./pages/IrelandPage";
import SouthKoreaPage from "./pages/SouthKoreaPage";
import NetherlandsPage from "./pages/NetherlandsPage";
import NewZealandPage from "./pages/NewZealandPage";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/france" element={<FrancePage />} />

          <Route path="/spain" element={<SpainPage />} />

          <Route path="/sweden" element={<SwedenPage />} />
          <Route path="/uk" element={<UKPage />} />
          <Route path="/ireland" element={<IrelandPage />} />

          <Route path="/japan" element={<JapanPage />} />
          <Route path="/south-korea" element={<SouthKoreaPage />} />
          <Route path="/netherlands" element={<NetherlandsPage />} />
          <Route path="/newzealand" element={<NewZealandPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
