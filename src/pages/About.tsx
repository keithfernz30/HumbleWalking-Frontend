import Header from "../components/Header";
import Footer from "../components/Footer";
// import About from '../components/About';
// import Globe from '../components/Globe';
import WhatsAppSticky from "../components/whatsapp_icon";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <WhatsAppSticky />

      {/* Thin separator line */}
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            {/* <Globe /> */}
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-8 mb-6">
              About <span className="text-primary">Humblewalking</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Your trusted partner in achieving global education dreams
            </p>
          </div>
        </div>
        {/* <About /> */}
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
