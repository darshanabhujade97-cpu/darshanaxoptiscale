import { TrendingUp, Users, DollarSign, FileText, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";

const projects = [
  {
    name: "Baby Live Advice",
    category: "Google Ads Optimization",
    description: "Comprehensive Google Ads campaign optimization focusing on conversion rate improvement and cost efficiency.",
    pdfUrl: "/case-studies/baby-live-advice.pdf", // Upload your PDF to public folder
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
    pdfUrl: "/case-studies/lawson-legal-services.pdf", // Upload your PDF to public folder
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
    pdfUrl: "/case-studies/technodigital.pdf", // Upload your PDF to public folder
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
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 backdrop-blur-sm rounded-full border border-secondary/20 mb-4">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary uppercase tracking-wide">Portfolio</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Results That{" "}
            <span className="bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real campaigns, real results — case studies showcasing data-driven success
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-card/80 backdrop-blur-sm rounded-3xl shadow-soft border border-primary/20 hover:border-primary/40 overflow-hidden hover:shadow-glow transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-8 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-start justify-between mb-6">
                  <div>
                    <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-primary/30 to-secondary/30 text-foreground rounded-full text-xs font-bold uppercase tracking-wide mb-3 border border-primary/30">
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
                <div className="relative grid grid-cols-3 gap-6 mb-8 py-8 border-y border-primary/20">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center group/metric">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-3 group-hover/metric:scale-110 transition-transform">
                        <metric.icon className="h-6 w-6 text-foreground" />
                      </div>
                      <p className="text-3xl font-bold text-foreground mb-1">{metric.value}</p>
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="relative space-y-3 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start group/highlight">
                      <span className="inline-block w-2 h-2 bg-gradient-to-br from-primary to-secondary rounded-full mt-1.5 mr-3 flex-shrink-0 group-hover/highlight:scale-125 transition-transform" />
                      <span className="text-foreground/80">{highlight}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  onClick={() => setSelectedProject(project)}
                  className="relative bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-foreground font-semibold transition-all hover:scale-105"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Full Case Study
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* PDF Viewer Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-6xl h-[90vh] p-0 gap-0">
            <DialogHeader className="px-6 py-4 border-b border-border">
              <DialogTitle className="text-2xl font-display flex items-center justify-between">
                <span>{selectedProject?.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedProject(null)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogTitle>
            </DialogHeader>
            <div className="flex-1 w-full h-full overflow-hidden">
              {selectedProject && (
                <iframe
                  src={selectedProject.pdfUrl}
                  className="w-full h-full border-0"
                  title={`${selectedProject.name} Case Study`}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Portfolio;
