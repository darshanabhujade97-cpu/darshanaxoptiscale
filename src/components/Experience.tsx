import { Briefcase, Sparkles } from "lucide-react";

const experiences = [
  {
    role: "Senior Consultant – LinkedIn Talent Solutions",
    company: "MarketStar, Bangalore",
    period: "May 2024 – July 2025",
    highlights: [
      "Led B2B lead generation campaigns for LinkedIn's enterprise clients",
      "Optimized conversion funnels resulting in 35% improvement in lead quality",
      "Managed multi-channel campaigns with focus on ROI and pipeline growth"
    ]
  },
  {
    role: "Demand Generation Executive",
    company: "KnowledgeHut",
    period: "Sept 2023 – Jan 2024",
    highlights: [
      "Drove demand generation strategies across Meta and Google platforms",
      "Implemented A/B testing frameworks improving CTR by 40%",
      "Collaborated with sales teams to align marketing qualified leads with revenue goals"
    ]
  },
  {
    role: "Digital & Social Marketing Executive",
    company: "Verbinden Communications",
    period: "Oct 2022 – Sept 2023",
    highlights: [
      "Created and managed social media campaigns for 10+ clients",
      "Developed content strategies resulting in 200% increase in engagement",
      "Executed performance marketing campaigns with consistent CPC reduction"
    ]
  },
  {
    role: "Social Media Strategist | Growth Marketer",
    company: "Freelance",
    period: "Apr 2022 – Oct 2022",
    highlights: [
      "Consulted for startups on growth marketing and paid advertising",
      "Designed full-funnel strategies from awareness to conversion",
      "Achieved average ROAS of 4:1 across client campaigns"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-muted/20" />
      <div className="absolute top-40 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 backdrop-blur-sm rounded-full border border-secondary/20 mb-4">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm font-semibold text-secondary uppercase tracking-wide">Experience</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              My Professional{" "}
              <span className="bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building success stories through data-driven marketing strategies
            </p>
          </div>

          <div className="relative">
            {/* Timeline line with glow */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent shadow-glow" />
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/20 via-secondary/20 to-accent/20 blur-sm" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={index} 
                  className="relative pl-8 md:pl-20 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot with glow */}
                  <div className="absolute left-0 md:left-6 w-5 h-5 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-background shadow-glow animate-pulse" />
                  
                  <div className="group bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-soft border border-primary/20 hover:border-primary/40 hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Briefcase className="h-6 w-6 text-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-xl lg:text-2xl font-bold text-foreground mb-2">
                          {exp.role}
                        </h3>
                        <p className="text-secondary font-semibold mb-1">{exp.company}</p>
                        <p className="text-sm text-muted-foreground">{exp.period}</p>
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mt-6">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start text-foreground/80">
                          <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
