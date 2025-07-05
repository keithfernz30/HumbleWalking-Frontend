import HeroSection from "../components/countries/italy/HeroSection";
import CardSection from "../components/countries/italy/CardSection";

import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

const italyPage = () => {
  return (
    <div>
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
        {/* Thin separator line */}
      <HeroSection />
      <CardSection />
      <Footer />
    </div>
  );
};

export default italyPage;
