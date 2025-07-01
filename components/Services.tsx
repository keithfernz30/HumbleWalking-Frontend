import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { GraduationCap, FileText, CreditCard, Plane } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "University Selection",
      description:
        "Get personalized recommendations based on your profile and goals.",
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Application Support",
      description: "Complete assistance with applications and documentation.",
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Scholarship Guidance",
      description: "Find and apply for scholarships and financial aid.",
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Visa Assistance",
      description: "Navigate the visa process with expert guidance.",
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Services
            <span className="bg-gradient-to-r from-brand-teal to-brand-green bg-clip-text text-transparent"></span>
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive support for your study abroad journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="text-primary mb-4">{service.icon}</div>
                <CardTitle className="font-subheading text-xl">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="font-body text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
