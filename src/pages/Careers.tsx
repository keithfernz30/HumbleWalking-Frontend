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
=======
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-800 dark:via-purple-800 dark:to-indigo-800 text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-black/20"></div>
                     <div className="absolute inset-0 opacity-30" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}></div>
          
          <div className="relative container mx-auto px-4 py-20 lg:py-32">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
                <BriefcaseIcon />
                <span className="font-semibold">We're Hiring!</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Join Our <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Mission</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
                Help us transform international education and empower students worldwide to achieve their dreams
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  View Open Positions
                </button>
                <button 
                  onClick={() => window.open(whatsappLink, '_blank')}
                  className="px-8 py-4 border-2 border-white/30 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center justify-center gap-2"
                >
                  <SendIcon />
                  Send Resume
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Work With Us Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Why Choose <span className="text-blue-600 dark:text-blue-400">Humblewalking?</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Join a team that's passionate about making quality education accessible to students worldwide
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUpIcon />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Growth Opportunities</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Advance your career with continuous learning, skill development, and leadership opportunities in a fast-growing company.
                  </p>
                </div>

                <div className="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <ClockIcon />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Work-Life Balance</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Enjoy flexible working hours, remote work options, and a culture that values your personal time and well-being.
                  </p>
                </div>

                <div className="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <GiftIcon />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Premium Benefits</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Comprehensive health insurance, learning budget, equity participation, and performance bonuses.
                  </p>
                </div>

                <div className="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <StarIcon />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Meaningful Impact</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Make a real difference in thousands of students' lives by helping them achieve their educational dreams globally.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section id="positions" className="py-20 bg-white dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Open <span className="text-blue-600 dark:text-blue-400">Positions</span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Discover exciting career opportunities and join our mission to revolutionize international education
                </p>
              </div>

              <div className="grid gap-8">
                {/* Software Engineer Position */}
                <div className="group bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-xl">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <CodeIcon />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Software Engineer - Full Stack</h3>
                          <p className="text-blue-600 dark:text-blue-400 font-semibold">Engineering • Remote • Full-time</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                        Build cutting-edge education technology solutions that connect students with universities worldwide. 
                        Work with modern technologies and contribute to a platform that changes lives.
                      </p>
                      
                      <div className="flex flex-wrap gap-3 mb-6">
                        <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">React</span>
                        <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">Node.js</span>
                        <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">TypeScript</span>
                        <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium">AWS</span>
                        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium">Remote</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button 
                        onClick={() => window.open('https://www.linkedin.com/in/yash-shah-47a835307/', '_blank')}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-105"
                      >
                        Learn More
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Education Counselor Position */}
                <div className="group bg-gradient-to-r from-gray-50 to-amber-50 dark:from-gray-900 dark:to-amber-900/20 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-500 transition-all duration-300 hover:shadow-xl">
  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
    <div className="flex-1">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center">
          <AcademicCapIcon />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education Counselor</h3>
          <p className="text-amber-600 dark:text-amber-400 font-semibold">Counseling • Hybrid • Full-time</p>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
        Guide students through their international education journey with expert advice and personalized support.
        Help shape futures and make dreams come true through strategic counseling.
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
        <span className="px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 rounded-full text-sm font-medium">Student Counseling</span>
        <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">International Education</span>
        <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">Communication</span>
        <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium">Mentoring</span>
      </div>
    </div>

    <div className="flex flex-col sm:flex-row gap-3">
      <button
        onClick={() => window.open('https://www.linkedin.com/in/yash-shah-47a835307/', '_blank')}
        className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-105"
      >
        Learn More
        <ArrowRightIcon />
      </button>
    </div>
  </div>
</div>


                {/* Marketing Manager Position */}
                <div className="group bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 hover:shadow-xl">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <ChartBarIcon />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Marketing Manager</h3>
                          <p className="text-purple-600 dark:text-purple-400 font-semibold">Marketing • Remote • Full-time</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                        Drive growth and brand awareness in the international education market. Lead campaigns that connect 
                        students with life-changing opportunities and build our global presence.
                      </p>
                      
                      <div className="flex flex-wrap gap-3 mb-6">
                        <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">Digital Marketing</span>
                        <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">Growth Strategy</span>
                        <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">Brand Management</span>
                        <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium">Analytics</span>
                        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium">Remote</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button 
                        onClick={() => window.open('https://www.linkedin.com/in/yash-shah-47a835307/', '_blank')}
                        className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-105"
                      >
                        Learn More
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-800 dark:via-purple-800 dark:to-indigo-800 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Don't See the Perfect Role?
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed">
                We're always looking for passionate individuals who want to make a difference in education. 
                Send us your resume and let's explore how you can contribute to our mission.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.open(whatsappLink, '_blank')}
                  className="group px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
                >
                  <SendIcon />
                  Send Your Resume
                  <ArrowRightIcon />
                </button>
                <button 
                  onClick={() => document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 border-2 border-white/30 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  View All Positions
                </button>
              </div>
              
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80">
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <span>Quick Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <StarIcon />
                  <span>Equal Opportunity Employer</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUpIcon />
                  <span>Career Growth</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}
