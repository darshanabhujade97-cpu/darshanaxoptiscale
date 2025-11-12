import { Button } from "@/components/ui/button";
import { Facebook, Search, FileSearch } from "lucide-react";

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
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">Services</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How I Can Help Your Business
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized services designed to drive quality leads and maximize your advertising ROI
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-2xl shadow-soft border border-border hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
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
                variant="outline"
                className="w-full border-2 border-primary text-foreground font-semibold hover:bg-primary/10"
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
