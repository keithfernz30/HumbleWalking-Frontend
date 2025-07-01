import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";
import founderPhoto from "../assets/founder_photo.jpg";

const sectionMotionProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.3 },
  transition: { duration: 0.7 },
};

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <main className="flex-1 container mx-auto px-4 py-12 md:py-16 pt-20">
        {/* Intro */}
        <motion.section {...sectionMotionProps} className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-brand-blue">HumbleWalking</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-2">
            We are passionate about making quality education accessible to students
            worldwide.
          </p>
          <p className="text-base md:text-lg text-muted-foreground">
            Our mission is to guide and support students in their journey to study
            abroad.
          </p>
        </motion.section>

        {/* Mission & Vision */}
        <motion.section {...sectionMotionProps} className="mb-12 grid md:grid-cols-2 gap-8">
          <div className="bg-secondary rounded-xl p-8 shadow space-y-4 flex flex-col items-center text-center">
            <div className="text-4xl">🎯</div>
            <h3 className="text-2xl font-semibold">Our Mission</h3>
            <p className="text-muted-foreground">
              To democratize access to world-class education by providing
              comprehensive guidance and support to students pursuing their academic
              dreams abroad.
            </p>
          </div>
          <div className="bg-secondary rounded-xl p-8 shadow space-y-4 flex flex-col items-center text-center">
            <div className="text-4xl">🌍</div>
            <h3 className="text-2xl font-semibold">Our Vision</h3>
            <p className="text-muted-foreground">
              To become the most trusted partner for students worldwide, bridging the
              gap between aspirations and achievements in international education.
            </p>
          </div>
        </motion.section>

        {/* Values */}
        <motion.section {...sectionMotionProps} className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-lg p-6 shadow flex flex-col items-center text-center">
              <div className="text-3xl mb-2">🎓</div>
              <h4 className="text-xl font-semibold mb-1">Student-Centric</h4>
              <p className="text-muted-foreground">
                Every decision we make is focused on what's best for our students'
                success.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow flex flex-col items-center text-center">
              <div className="text-3xl mb-2">⭐</div>
              <h4 className="text-xl font-semibold mb-1">Excellence</h4>
              <p className="text-muted-foreground">
                We strive for excellence in every service we provide and relationship
                we build.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow flex flex-col items-center text-center">
              <div className="text-3xl mb-2">🧭</div>
              <h4 className="text-xl font-semibold mb-1">Integrity</h4>
              <p className="text-muted-foreground">
                We operate with transparency, honesty, and ethical practices in all our
                dealings.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Meet Our Founder */}
        <motion.section {...sectionMotionProps} className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">
              Meet Our{" "}
              <span className="text-brand-purple">Founder</span>
            </h2>
            <p className="text-muted-foreground">
              Our story, mission and team of over 600+ at HumbleWalking education
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-secondary rounded-xl p-8 shadow">
            <div className="relative w-40 h-40 mb-4 md:mb-0">
              <img
                src={founderPhoto}
                alt="Founder"
                className="rounded-xl object-cover w-full h-full border-4 border-brand-blue"
              />
              <div className="absolute bottom-2 right-2 bg-white rounded-full px-2 py-1 text-lg shadow">
                ❤️
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-1">Yash Shah</h3>
              <p className="text-brand-blue font-medium mb-2">
                Founder & CEO, HumbleWalking
              </p>
              <p className="text-muted-foreground mb-2">
                Yash founded HumbleWalking with a vision to make education accessible
                for every deserving student. Having experienced the challenges of
                studying abroad, he understands the hurdles international students
                face.
              </p>
              <p className="text-muted-foreground mb-4">
                With over 10 years in education counseling and partnerships with top
                universities worldwide, his mission leads the improving student success
                rates, making global dreams accessible, and creating systems of
                service.
              </p>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💼</span>
                  <div>
                    <div className="font-semibold">MBA Harvard</div>
                    <div className="text-xs text-muted-foreground">Top Marks</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎓</span>
                  <div>
                    <div className="font-semibold">10+ Years</div>
                    <div className="text-xs text-muted-foreground">Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section {...sectionMotionProps} className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Experienced Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team consists of experienced education consultants, former admissions
            officers, and successful alumni who understand the complexities of
            international education.
          </p>
        </motion.section>
      </main>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </div>
  );
};

export default AboutPage;