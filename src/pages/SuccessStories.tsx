import Header from "../components/Header";
import Footer from "../components/Footer";
import SuccessVideos from "../components/Success_vids";

export default function SuccessStories() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        <SuccessVideos />
      </main>
      <Footer />
    </>
  );
} 