import { Link } from "react-router-dom";
import { ArrowRight, Package, Truck, Clock, Shield, MapPin, Star, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const features = [
  {
    icon: Clock,
    title: "Same-Day Delivery",
    description: "Get your packages delivered within hours, not days. Express options available.",
  },
  {
    icon: Shield,
    title: "100% Secure",
    description: "All shipments are insured. Real-time tracking and secure handling guaranteed.",
  },
  {
    icon: MapPin,
    title: "Hyperlocal Coverage",
    description: "Serving major cities with extensive coverage for all your delivery needs.",
  },
  {
    icon: Star,
    title: "Trusted by Thousands",
    description: "Over 50,000+ successful deliveries with a 4.9★ customer satisfaction rating.",
  },
];

const services = [
  {
    id: "package",
    icon: Package,
    title: "Package Delivery",
    description: "Documents, parcels, electronics — we handle it all with care",
    cta: "Send a Package",
    path: "/book/package",
    features: ["Up to 25kg", "Express: 60-90 mins", "Insured shipping"],
  },
  {
    id: "vehicle",
    icon: Truck,
    title: "Express Vehicle",
    description: "From bikes to trucks — choose the right vehicle for your load",
    cta: "Book a Vehicle",
    path: "/book/vehicle",
    features: ["Bikes to Trucks", "Loading helpers", "Heavy cargo"],
  },
];

const stats = [
  { value: "50K+", label: "Deliveries" },
  { value: "4.9★", label: "Rating" },
  { value: "15+", label: "Cities" },
  { value: "24/7", label: "Support" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/95 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Zap className="w-4 h-4 text-accent" />
              <span>Hyperlocal Delivery • Same-Day Shipping</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 animate-slide-up">
              Deliver Anything,{" "}
              <span className="text-accent">Anywhere</span>
              <br />
              <span className="text-primary-foreground/80">In Record Time</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/70 mb-8 max-w-2xl mx-auto animate-fade-in">
              India's fastest hyperlocal logistics platform. From small packages to heavy cargo —
              we pick up and deliver with speed, security, and care.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
              <Button variant="hero" size="xl" asChild>
                <Link to="/book/package">
                  <Package className="w-5 h-5" />
                  Send a Package
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="ctaOutline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/book/vehicle">
                  <Truck className="w-5 h-5" />
                  Book a Vehicle
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 pt-8 border-t border-primary-foreground/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-accent">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/60 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Choose Your <span className="text-accent">Service</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Whether it's a document or a truckload, we've got you covered with reliable delivery solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="group p-6 md:p-8 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Icon className="w-7 h-7 text-accent group-hover:text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="cta" className="w-full" asChild>
                    <Link to={service.path}>
                      {service.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Why <span className="text-accent">Let's Shyp</span>?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Built for speed, security, and simplicity. Here's what makes us different.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 bg-card rounded-xl border border-border text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold font-heading mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Ready to Ship?
          </h2>
          <p className="text-accent-foreground/80 max-w-xl mx-auto mb-8">
            Get started in under 2 minutes. No signup required for your first delivery.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="default"
              size="xl"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <Link to="/book/package">
                Start Shipping Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
