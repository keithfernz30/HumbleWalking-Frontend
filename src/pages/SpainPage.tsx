import HeroSection from "../components/countries/spain/Herosection"
import CardSection from "../components/countries/spain/CardSection"
import Footer from "../components/Footer"
import Header from "../components/Header"
import OwlScrollIndicator from "../components/OwlScrollIndicator";
import WhatsAppSticky from "../components/whatsapp_icon";
const SpainPage = () => {
  return (
    <div>
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      <HeroSection />
      <CardSection />
      <Footer />
    </div>
  )
}

export default SpainPage
