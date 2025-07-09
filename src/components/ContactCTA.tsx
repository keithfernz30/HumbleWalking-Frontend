import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ContactCTA = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-r from-primary to-primary/90">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 sm:mb-6">
            Ready to Start Your{" "}
            <span className="text-accent">Study Abroad Journey?</span>
          </h2>
          <p className="font-body text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-6 sm:mb-8 leading-relaxed">
            Take the first step towards your dream education. Our expert
            counselors are here to guide you through every step of the process.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">

            <Link to="/contact" className="group">
            <Button
              size="lg"
              variant="secondary"
              className="font-semibold group w-full sm:w-auto"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold w-full sm:w-auto"
            >
              Download Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
