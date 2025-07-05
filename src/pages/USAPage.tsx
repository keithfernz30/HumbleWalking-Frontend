import HeroSection from "../components/countries/usa/HeroSection";
import CardSection from "../components/countries/usa/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

const USAPage = () => {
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

export default USAPage;