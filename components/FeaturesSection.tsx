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
  <section className="py-16 lg:py-24 bg-muted/30">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Features
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {features.map((feature, idx) => (
          <Card
            key={idx}
            className="p-6 text-center hover:shadow-lg transition-shadow"
          >
            <CardContent className="p-0">
              <h3 className="font-subheading text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-muted-foreground">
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
