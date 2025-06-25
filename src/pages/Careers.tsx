import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppSticky from "../components/whatsapp_icon";
export default function Careers() {
  return (
    <>
      <Header />
      <WhatsAppSticky />
      {/* Thin separator line */}
      <main className="min-h-screen pt-20 pb-10 lg:pt-24 lg:pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                Join Our Team
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Help us make quality international education accessible to
                students worldwide. Build the future of education with us.
              </p>
            </div>

            {/* Content Sections */}
            <div className="space-y-12">
              <section>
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
              </section>

              <section>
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
              </section>

              <section className="text-center">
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
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
