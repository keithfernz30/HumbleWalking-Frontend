import Header from "../components/Header";
import Footer from "../components/Footer";
import SuccessVideos from "../components/Success_vids";
import WhatsAppSticky from "../components/whatsapp_icon";
import OwlScrollIndicator from "../components/OwlScrollIndicator";

export default function SuccessStories() {
  return (
    <>
      <Header />
      <WhatsAppSticky />
      <OwlScrollIndicator />
      {/* Thin separator line */}
      <main className="min-h-screen pt-20">
        <SuccessVideos />
      </main>
      <Footer />
    </>
  );
}
