import Header from '../components/Header';
import Footer from '../components/Footer';
// import Services from '../components/Services';
// import Globe from '../components/Globe';

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            {/* <Globe /> */}
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-8 mb-6">
              Our{' '}
              <span className="text-primary">Services</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive support for your study abroad journey
            </p>
          </div>
        </div>
        {/* <Services /> */}
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
