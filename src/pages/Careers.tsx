import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";

export default function Careers() {
  const whatsappNumber = "8355994104";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi! I'm interested in career opportunities at Humblewalking. I'd like to send my resume and discuss potential positions.`;

  // Icon components as inline SVGs
  const BriefcaseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0H8m8 0v10a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0V4a2 2 0 00-2-2H6a2 2 0 00-2 2v2" />
    </svg>
  );

  const TrendingUpIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const GiftIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  );

  const CodeIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );

  const AcademicCapIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  );

  const ChartBarIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  const ArrowRightIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  const SendIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );

  const StarIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );

  // Place sectionMotionProps at the top
  const sectionMotionProps = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.3 },
    transition: { duration: 0.7 },
  };

  return (
    <>
      <motion.div {...sectionMotionProps}>
        <Header />
      </motion.div>
      <motion.div {...sectionMotionProps}>
        <WhatsAppSticky />
      </motion.div>
      <main className="min-h-screen pt-20 pb-10 lg:pt-24 lg:pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <motion.div {...sectionMotionProps} className="text-center mb-16">
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                Join Our Team
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Help us make quality international education accessible to
                students worldwide. Build the future of education with us.
              </p>
            </motion.div>

            {/* Content Sections */}
            <div className="space-y-12">
              <motion.section {...sectionMotionProps}>
                <h2 className="font-subheading text-2xl md:text-3xl font-semibold text-foreground mb-6">
                  Why Work With Us?
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-subheading text-xl font-semibold text-foreground">
                      Meaningful Impact
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Make a real difference in students' lives by helping them
                      achieve their educational dreams.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-subheading text-xl font-semibold text-foreground">
                      Growth Opportunities
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Develop your skills and advance your career in a
                      fast-growing education technology company.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-subheading text-xl font-semibold text-foreground">
                      Flexible Work Environment
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Enjoy the flexibility of remote work with occasional team
                      meetups and collaborative sessions.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-subheading text-xl font-semibold text-foreground">
                      Competitive Benefits
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Comprehensive health benefits, learning stipends, and
                      equity participation.
                    </p>
                  </div>
                </div>
              </motion.section>

              <motion.section {...sectionMotionProps}>
                <h2 className="font-subheading text-2xl md:text-3xl font-semibold text-foreground mb-6">
                  Open Positions
                </h2>
                <div className="space-y-6">
                  <div className="p-6 border border-border rounded-lg">
                    <h3 className="font-subheading text-xl font-semibold text-foreground mb-2">
                      Software Engineer - Full Stack
                    </h3>
                    <p className="font-body text-muted-foreground mb-4">
                      Join our engineering team to build innovative education
                      technology solutions.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        React
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Node.js
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        TypeScript
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Remote
                      </span>
                    </div>
                    <button className="font-body text-primary hover:underline">
                      Learn More →
                    </button>
                  </div>

                  <div className="p-6 border border-border rounded-lg">
                    <h3 className="font-subheading text-xl font-semibold text-foreground mb-2">
                      Education Counselor
                    </h3>
                    <p className="font-body text-muted-foreground mb-4">
                      Guide students through their international education
                      journey with expert advice.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Counseling
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Education
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Full-time
                      </span>
                    </div>
                    <button className="font-body text-primary hover:underline">
                      Learn More →
                    </button>
                  </div>

                  <div className="p-6 border border-border rounded-lg">
                    <h3 className="font-subheading text-xl font-semibold text-foreground mb-2">
                      Marketing Manager
                    </h3>
                    <p className="font-body text-muted-foreground mb-4">
                      Drive growth and brand awareness in the international
                      education market.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Digital Marketing
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Growth
                      </span>
                      <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
                        Remote
                      </span>
                    </div>
                    <button className="font-body text-primary hover:underline">
                      Learn More →
                    </button>
                  </div>
                </div>
              </motion.section>

              <motion.section {...sectionMotionProps} className="text-center">
                <h2 className="font-subheading text-2xl md:text-3xl font-semibold text-foreground mb-6">
                  Don't See a Perfect Fit?
                </h2>
                <p className="font-body text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  We're always looking for talented individuals who share our
                  passion for education. Send us your resume and let us know how
                  you'd like to contribute.
                </p>
                <button className="font-body px-8 py-4 gradient-blue text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
                  Send Us Your Resume
                </button>
              </motion.section>
            </div>
          </div>
        </div>
      </main>
      <motion.div {...sectionMotionProps}>
        <Footer />
      </motion.div>
    </>
  );
}
