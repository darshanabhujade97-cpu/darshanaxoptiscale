import { Target, TrendingUp, Zap, Users, Database, BarChart3, Globe, Mail, Settings, Lightbulb, MessageSquare, Users2 } from "lucide-react";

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
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">Skills & Expertise</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What I Bring to the Table
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive skill set combining technical expertise with strategic thinking
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-2xl shadow-soft border border-border animate-fade-in hover:shadow-elegant transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center">
                  <category.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-4 py-2 bg-primary/10 text-foreground rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors"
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
