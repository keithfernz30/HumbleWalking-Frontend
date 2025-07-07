import HeroSection from "../components/countries/NewZealand/HeroSection";
import CardSection from "../components/countries/NewZealand/CardSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

const NewZealandPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      <main className="flex-grow">
        <HeroSection />
        <CardSection />
      </main>
      <Footer />
    </div>
  );
};

export default NewZealandPage;
