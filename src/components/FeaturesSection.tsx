import { Card, CardContent } from "./ui/card";

const features = [
  {
    title: "Personalized Coaching",
    description: "Tailored advice for your unique relationship.",
  },
  {
    title: "Daily Check-ins",
    description: "Stay connected and grow together every day.",
  },
  {
    title: "Growth Plans",
    description: "Actionable steps to deepen your bond.",
  },
];

const Features = () => (
  <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
          Features
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
        {features.map((feature, idx) => (
          <Card
            key={idx}
            className="p-4 sm:p-6 text-center hover:shadow-lg transition-shadow"
          >
            <CardContent className="p-0">
              <h3 className="font-subheading text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-muted-foreground text-sm sm:text-base">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
