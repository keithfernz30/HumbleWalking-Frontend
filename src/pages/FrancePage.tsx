import HeroSection from "../components/countries/france/HeroSection";
import CardSection from "../components/countries/france/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const FrancePage = () => {
  return (
    <div>
      <Header />
      <WhatsAppSticky />
      {/* Thin separator line */}
      <HeroSection />
      <CardSection />
      <Footer />
    </div>
  );
};

export default FrancePage;
