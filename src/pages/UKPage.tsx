import HeroSection from "../components/countries/uk/HeroSection";
import CardSection from "../components/countries/uk/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const UKPage = () => {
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

export default UKPage;
