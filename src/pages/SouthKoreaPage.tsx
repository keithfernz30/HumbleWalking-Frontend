import HeroSection from "../components/countries/south korea/HeroSection";
import CardSection from "../components/countries/south korea/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const SouthKoreaPage = () => {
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

export default SouthKoreaPage;
