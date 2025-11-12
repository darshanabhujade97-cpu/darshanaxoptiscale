import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative overflow-hidden bg-background">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-40 left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="space-y-4">
              <p className="text-muted-foreground font-medium tracking-wide uppercase text-sm">
                Performance Marketer
              </p>
              <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight">
                Hello, I'm{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Darshana Bhujade
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground font-medium">
                Meta & Google Ads Specialist | Growth Strategist
              </p>
            </div>
            
            <p className="text-lg text-foreground/80 leading-relaxed max-w-xl">
              I help businesses generate quality leads and scale their revenue through 
              data-backed advertising strategies. Turning insights into action — making 
              every click count.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-foreground font-semibold px-8 shadow-elegant transition-all hover:shadow-lg hover:scale-105"
              >
                Let's Work Together
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-primary text-foreground font-semibold px-8 hover:bg-primary/10"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <p className="text-3xl font-bold text-foreground">200+</p>
                <p className="text-sm text-muted-foreground">Conversions</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-foreground">5%+</p>
                <p className="text-sm text-muted-foreground">Avg CTR</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">Optimization</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in-right">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant">
              <img 
                src={heroImage} 
                alt="Darshana Bhujade - Performance Marketer"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-soft border border-border animate-scale-in">
              <p className="text-sm text-muted-foreground mb-1">Certified by</p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-primary/20 text-foreground rounded-full text-xs font-semibold">Meta</span>
                <span className="px-3 py-1 bg-secondary/20 text-foreground rounded-full text-xs font-semibold">Google</span>
                <span className="px-3 py-1 bg-accent/20 text-foreground rounded-full text-xs font-semibold">LinkedIn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
