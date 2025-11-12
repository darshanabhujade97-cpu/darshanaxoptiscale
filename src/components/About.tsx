import { GraduationCap, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">About Me</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Turning Data Into Growth
            </h2>
          </div>

          <div className="space-y-12">
            {/* Bio */}
            <div className="animate-fade-in space-y-6">
              <p className="text-lg text-foreground/80 leading-relaxed">
                I'm <span className="font-semibold text-foreground">Darshana Bhujade</span> — a certified performance 
                marketer specializing in Meta and Google Ads. I help businesses generate quality leads and scale their 
                revenue through data-backed advertising strategies.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                My passion lies in optimizing campaigns, reducing cost-per-lead, and crafting high-performing ad 
                creatives that drive real business growth. I love turning insights into action — making every click count.
              </p>
            </div>

            {/* Education & Certifications */}
            <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              <div className="bg-card p-8 rounded-2xl shadow-soft border border-border space-y-4">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                  <GraduationCap className="h-7 w-7 text-primary" />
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

              <div className="bg-card p-8 rounded-2xl shadow-soft border border-border space-y-4">
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-4">
                  <Award className="h-7 w-7 text-secondary" />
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
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl border border-primary/20 animate-fade-in">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-primary" />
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
    </section>
  );
};

export default About;
