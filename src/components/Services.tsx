import { Button } from "@/components/ui/button";
import { Facebook, Search, FileSearch, Sparkles } from "lucide-react";

const services = [
  {
    icon: Facebook,
    title: "Meta Ads Management",
    description: "Comprehensive Facebook and Instagram advertising strategies focused on lead generation, brand awareness, retargeting, and conversion optimization. Data-driven campaigns that deliver measurable ROI.",
    features: [
      "Campaign Strategy & Setup",
      "Audience Research & Targeting",
      "Creative Testing & Optimization",
      "Conversion Tracking & Analytics"
    ]
  },
  {
    icon: Search,
    title: "Google Ads Management",
    description: "Full-service Google Ads management including search, display, and performance max campaigns. Expert optimization for maximum visibility and cost-effective lead generation.",
    features: [
      "Keyword Research & Strategy",
      "PPC Campaign Management",
      "Quality Score Optimization",
      "Bid Strategy & Budget Planning"
    ]
  },
  {
    icon: FileSearch,
    title: "Ad Audits & Optimization",
    description: "Comprehensive analysis of your existing campaigns to identify opportunities for improvement. Detailed recommendations for budget allocation, targeting, and creative optimization.",
    features: [
      "Account Health Assessment",
      "Performance Gap Analysis",
      "Actionable Recommendations",
      "Implementation Roadmap"
    ]
  }
];

const Services = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-muted/20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">Services</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How I Can Help Your{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Business
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized services designed to drive quality leads and maximize your advertising ROI
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-soft border border-primary/20 hover:border-primary/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-3 animate-fade-in relative overflow-hidden"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-soft">
                <service.icon className="h-8 w-8 text-foreground" />
              </div>
              
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                {service.title}
              </h3>
              
              <p className="text-foreground/80 leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-foreground/80">
                    <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={scrollToContact}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-foreground font-semibold transition-all hover:scale-105"
              >
                Get a Free Audit
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
