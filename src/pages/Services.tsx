import Header from "../components/Header";
import Footer from "../components/Footer";
import Services1 from "../components/Services1";
// import Globe from "../components/Globe1";
import WhatsAppSticky from "../components/whatsapp_icon";
const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <WhatsAppSticky />
      <div className="pt-0 pb-16 text-gray-900 dark:text-gray-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12"></div>
        </div>
        {<Services1 />}
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
