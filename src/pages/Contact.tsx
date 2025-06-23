import Header from "../components/Header";
import Footer from "../components/Footer";
// import CallbackForm from "../components/CallbackForm";
// import Globe from "../components/Globe";
import WhatsAppSticky from "../components/whatsapp_icon";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <WhatsAppSticky />
      <div className="pt-0 pb-16 text-gray-900 dark:text-gray-100"></div>
      {/* Thin separator line */}
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            {/* <Globe /> */}
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-8 mb-6">
              Contact <span className="text-primary">Us</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Get in touch with our expert counselors
            </p>
          </div>

          <div className="max-w-2xl mx-auto">{/* <CallbackForm /> */}</div>

          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Email Us
              </h3>
              <p className="font-body text-muted-foreground">
                info@humblewalking.com
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Call Us
              </h3>
              <p className="font-body text-muted-foreground">
                +1 (555) 123-4567
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-subheading text-xl font-semibold mb-4">
                Visit Us
              </h3>
              <p className="font-body text-muted-foreground">
                123 Education Street
                <br />
                Study City, SC 12345
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
