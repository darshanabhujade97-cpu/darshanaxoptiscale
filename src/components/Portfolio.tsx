import { TrendingUp, Users, DollarSign, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    name: "Baby Live Advice",
    category: "Google Ads Optimization",
    description: "Comprehensive Google Ads campaign optimization focusing on conversion rate improvement and cost efficiency.",
    metrics: [
      { label: "Conversions", value: "215+", icon: TrendingUp },
      { label: "CTR", value: "5.40%", icon: Users },
      { label: "CPC", value: "$8.98", icon: DollarSign }
    ],
    highlights: [
      "Improved conversion rate by 65%",
      "Reduced cost per conversion by 32%",
      "Enhanced quality score to 8/10"
    ]
  },
  {
    name: "Lawson Legal Services",
    category: "Google Ads Optimization",
    description: "Strategic campaign restructuring and optimization to maximize lead quality while minimizing wasted ad spend.",
    metrics: [
      { label: "CTR", value: "7.36%", icon: TrendingUp },
      { label: "Quality Score", value: "100%", icon: Users },
      { label: "Waste Reduction", value: "45%", icon: DollarSign }
    ],
    highlights: [
      "Achieved perfect optimization score",
      "Implemented negative keyword strategy",
      "Improved lead quality by 58%"
    ]
  },
  {
    name: "TechnoDigital",
    category: "Google Ads Audit & Optimization",
    description: "Complete account audit and optimization resulting in significant improvement in lead volume and quality.",
    metrics: [
      { label: "Impressions", value: "49.2K", icon: TrendingUp },
      { label: "Conversions", value: "202", icon: Users },
      { label: "CPC", value: "₹212.68", icon: DollarSign }
    ],
    highlights: [
      "Restructured campaign architecture",
      "Implemented advanced targeting",
      "Reduced CPA by 40%"
    ]
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">Portfolio</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Results That Speak for Themselves
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real campaigns, real results — case studies showcasing data-driven success
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl shadow-soft border border-border overflow-hidden hover:shadow-elegant transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="inline-block px-4 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold uppercase tracking-wide mb-3">
                      {project.category}
                    </span>
                    <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-3">
                      {project.name}
                    </h3>
                    <p className="text-foreground/80 leading-relaxed max-w-2xl">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-6 mb-8 py-8 border-y border-border">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <metric.icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-3xl font-bold text-foreground mb-1">{metric.value}</p>
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="space-y-3 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      <span className="text-foreground/80">{highlight}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline"
                  className="border-2 border-primary text-foreground font-semibold hover:bg-primary/10"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Full Case Study
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
