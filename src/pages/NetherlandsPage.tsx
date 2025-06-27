import HeroSection from "../components/countries/netherlands/HeroSection";
import CardSection from "../components/countries/netherlands/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";

const NetherlandsPage = () => {
  return (
    <div className="netherlands-page">
      <Header />
      <WhatsAppSticky />
      
  
      <HeroSection /> 
      <CardSection />  
      
      <Footer />
    </div>
  );
};

export default NetherlandsPage;
