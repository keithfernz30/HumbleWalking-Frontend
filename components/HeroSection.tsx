import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 lg:pt-24 lg:pb-16 gradient-minimal">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Content */}
          <div className="max-w-2xl space-y-8">
            {/* Main Headline */}
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
              Your Gateway to{" "}
              <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text ">
                Global Education
              </span>
            </h1>

            {/* Subheadline */}
            <h2 className="font-subheading text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 animate-fade-in [animation-delay:0.2s]">
              Expert guidance for studying abroad in top universities worldwide
            </h2>

            {/* Description */}
            <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed animate-fade-in [animation-delay:0.4s]">
              From university selection to visa processing, we provide
              comprehensive support to make your dream of studying abroad a
              reality. Join thousands of students who have successfully secured
              admissions in prestigious institutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in [animation-delay:0.5s]">
              <Button
                size="lg"
                className="font-body text-lg px-8 py-4 gradient-blue text-primary-foreground"
              >
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="font-body text-lg px-8 py-4"
                asChild
              >
                <Link to="/success-stories">
                <Play className="mr-2 w-5 h-5" />
                Watch Success Stories
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="animate-fade-in [animation-delay:0.6s] space-y-6">
              <p className="font-body text-sm text-muted-foreground">
                Trusted by students for admissions to top universities
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:space-x-6">
                <div className="px-4 py-2 bg-background/60 backdrop-blur-sm rounded-lg border border-border text-sm text-foreground font-medium">
                  Harvard
                </div>
                <div className="px-4 py-2 bg-background/60 backdrop-blur-sm rounded-lg border border-border text-sm text-foreground font-medium">
                  MIT
                </div>
                <div className="px-4 py-2 bg-background/60 backdrop-blur-sm rounded-lg border border-border text-sm text-foreground font-medium">
                  Oxford
                </div>
                <div className="px-4 py-2 bg-background/60 backdrop-blur-sm rounded-lg border border-border text-sm text-foreground font-medium">
                  Stanford
                </div>
              </div>
            </div>
          </div>

          {/* Graduation Image */}
          <div className="relative animate-fade-in [animation-delay:0.8s]">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border border-border max-w-full">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Students graduating - celebrating their educational achievement"
                className="w-full h-full object-cover "
              />
              <div className="absolute inset-0 gradient-subtle opacity-10"></div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full gradient-blue opacity-60 hidden sm:block"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 rounded-full gradient-slate opacity-60 hidden sm:block"></div>
            <div className="absolute top-1/2 -right-6 w-6 h-6 rounded-full gradient-purple opacity-60 hidden sm:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
