import Header from "../components/Header";
import Footer from "../components/Footer";
import Services from "../components/Services";
import Globe from "../components/Globe1";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">{<Globe />}</div>
        </div>
        {<Services />}
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
