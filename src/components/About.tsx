import { GraduationCap, Award, Heart, Sparkles } from "lucide-react";
const About = () => {
  return <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">About Me</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Turning Data Into{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Growth
              </span>
            </h2>
          </div>

          <div className="space-y-12">
            {/* Bio */}
            <div className="animate-fade-in space-y-6 bg-card/50 backdrop-blur-sm p-8 rounded-3xl border border-primary/10">
              <p className="text-lg text-foreground/80 leading-relaxed">
                I'm Darshana Bhujade, a certified performance marketer specializing in Meta and Google Ads. I help businesses generate quality leads and scale their revenue through data-backed advertising strategies. Darshana Bhujade,a certified performance marketer specializing in Meta and Google Ads. I help businesses generate quality leads and scale their revenue through data-backed advertising strategies. <span className="font-bold text-foreground bg-gradient-to-r from-primary/20 to-secondary/20 px-2 py-1 rounded">Darshana Bhujade</span> — a certified performance 
                marketer specializing in Meta and Google Ads. I help businesses generate quality leads and scale their 
                revenue through data-backed advertising strategies.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                My passion lies in optimizing campaigns, reducing cost-per-lead, and crafting high-performing ad creatives that drive real business growth. I love turning insights into action, making every click count.
              </p>
            </div>

            {/* Education & Certifications */}
            <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              <div className="group bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-soft border border-primary/20 hover:border-primary/40 space-y-4 hover:-translate-y-2 transition-all duration-300 hover:shadow-glow">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Education</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Bachelor's Degree in Mathematics</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Full Stack Digital Marketing Program — NIIT, Gurugram</span>
                  </li>
                </ul>
              </div>

              <div className="group bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-soft border border-secondary/20 hover:border-secondary/40 space-y-4 hover:-translate-y-2 transition-all duration-300 hover:shadow-glow">
                <div className="w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Award className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Certifications</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Performance Marketing — WSCube Tech</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Growth Marketing — Growth School</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>Specialized: Meta, Google & LinkedIn</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Philosophy */}
            <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-8 rounded-3xl border border-primary/30 animate-fade-in overflow-hidden group hover:shadow-glow transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Heart className="h-6 w-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">My Philosophy</h3>
                  <p className="text-foreground/80 leading-relaxed">
                    "Performance marketing isn't just about numbers — it's about understanding the story behind 
                    every click, every conversion, and using that insight to build campaigns that truly resonate 
                    with the right audience at the right time."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;