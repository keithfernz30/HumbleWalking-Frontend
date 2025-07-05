import HeroSection from "../components/countries/NewZealand/HeroSection";
import CardSection from "../components/countries/NewZealand/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";
const NewZealandPage = () => {
  return (
    <div className="bg-white">
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      <div className="w-full h-px bg-gray-200" />
      <HeroSection />
      <CardSection />
      <Footer />
    </div>
  );
};

export default NewZealandPage;
