import { Target, TrendingUp, Zap, Users, Database, BarChart3, Globe, Mail, Settings, Lightbulb, MessageSquare, Users2, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Core Expertise",
    icon: Target,
    skills: [
      "Meta Ads Strategy",
      "Google Ads Management",
      "Performance Marketing",
      "Lead Generation",
      "Funnel Strategy",
      "Campaign Optimization"
    ]
  },
  {
    title: "Marketing & Growth",
    icon: TrendingUp,
    skills: [
      "LinkedIn Marketing",
      "Content Strategy",
      "Email Marketing",
      "A/B Testing",
      "Conversion Rate Optimization",
      "Growth Hacking"
    ]
  },
  {
    title: "Technical Tools",
    icon: Settings,
    skills: [
      "Google Ads Manager",
      "Meta Business Suite",
      "Google Analytics",
      "DV360",
      "Salesforce",
      "HubSpot",
      "Zapier",
      "Data Studio"
    ]
  },
  {
    title: "Soft Skills",
    icon: Lightbulb,
    skills: [
      "Strategic Thinking",
      "Data Analysis",
      "Client Communication",
      "Project Management",
      "Problem-Solving",
      "Team Collaboration"
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 backdrop-blur-sm rounded-full border border-accent/20 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent uppercase tracking-wide">Skills & Expertise</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What I Bring to the{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Table
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive skill set combining technical expertise with strategic thinking
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="group bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-soft border border-primary/20 hover:border-primary/40 animate-fade-in hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <category.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 text-foreground rounded-full text-sm font-medium border border-primary/20 hover:border-primary/40 hover:shadow-soft hover:scale-105 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
