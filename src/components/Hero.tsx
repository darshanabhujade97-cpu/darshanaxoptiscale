import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Sparkles, TrendingUp, Award } from "lucide-react";
import heroImage from "@/assets/profile-picture.jpg";
const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="min-h-screen relative overflow-hidden">
      {/* Gradient Background with Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10" />
      <div className="absolute inset-0 opacity-30" style={{
      background: 'var(--gradient-mesh)'
    }} />
      
      {/* Animated Decorative Blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-primary/30 to-secondary/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-br from-secondary/30 to-accent/20 rounded-full blur-3xl animate-blob" style={{
      animationDelay: '2s'
    }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl animate-blob" style={{
      animationDelay: '4s'
    }} />
      
      {/* Floating Shapes */}
      <div className="absolute top-40 left-20 w-4 h-4 bg-primary/40 rounded-full animate-float-slow" />
      <div className="absolute top-60 right-40 w-6 h-6 bg-secondary/40 rounded-full animate-float" style={{
      animationDelay: '1s'
    }} />
      <div className="absolute bottom-60 right-20 w-5 h-5 bg-accent/40 rounded-full animate-float-slow" style={{
      animationDelay: '2s'
    }} />
      <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-float" style={{
      animationDelay: '3s'
    }} />
      
      <div className="container relative z-10 mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10 animate-fade-in-left">
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-full border border-primary/30 animate-shimmer" style={{
              backgroundSize: '200% 100%'
            }}>
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-foreground font-semibold text-sm tracking-wide">
                  Performance Marketing Expert
                </span>
              </div>
              
              <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1]">
                Hello, I'm{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer" style={{
                  backgroundSize: '200% 100%'
                }}>
                    Darshana Bhujade
                  </span>
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
                </span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 text-lg lg:text-xl text-muted-foreground font-medium">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Meta & Google Ads
                </span>
                <span className="text-border">•</span>
                <span className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-secondary" />
                  Growth Strategist
                </span>
              </div>
            </div>
            
            <p className="text-lg lg:text-xl text-foreground/70 leading-relaxed max-w-xl">
              I help businesses generate quality leads and scale their revenue through data-backed advertising strategies. Turning insights into action, making every click count. data-backed advertising strategies. Turning insights into action, making every click count. 
              <span className="text-foreground font-semibold"> data-backed advertising strategies</span>. 
              Turning insights into action — making every click count.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={scrollToContact} className="group relative bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-foreground font-semibold px-8 py-6 text-base transition-all hover:scale-105 overflow-hidden">
                <span className="relative z-10 flex items-center">
                  Let's Work Together
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact} className="border-2 border-primary/40 bg-card/50 backdrop-blur-sm text-foreground font-semibold px-8 py-6 text-base hover:bg-primary/10 hover:border-primary transition-all hover:scale-105">
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="group bg-card/50 backdrop-blur-sm p-5 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all hover:-translate-y-1 hover:shadow-soft">
                <p className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">200+</p>
                <p className="text-xs lg:text-sm text-muted-foreground mt-1 font-medium">Conversions</p>
              </div>
              <div className="group bg-card/50 backdrop-blur-sm p-5 rounded-2xl border border-secondary/20 hover:border-secondary/40 transition-all hover:-translate-y-1 hover:shadow-soft" style={{
              animationDelay: '0.1s'
            }}>
                <p className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-secondary to-accent bg-clip-text text-transparent">5%+</p>
                <p className="text-xs lg:text-sm text-muted-foreground mt-1 font-medium">Avg CTR</p>
              </div>
              <div className="group bg-card/50 backdrop-blur-sm p-5 rounded-2xl border border-accent/20 hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-soft" style={{
              animationDelay: '0.2s'
            }}>
                <p className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-accent to-primary bg-clip-text text-transparent">100%</p>
                <p className="text-xs lg:text-sm text-muted-foreground mt-1 font-medium">Optimization</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in-right">
            {/* Decorative Elements Behind Image */}
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-gradient-to-br from-primary/40 to-transparent rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-80 h-80 bg-gradient-to-tr from-secondary/40 to-transparent rounded-full blur-2xl" />
            
            {/* Main Image Container */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-elegant hover:shadow-glow transition-all duration-500 group">
                {/* Glass morphism overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                
                <img src={heroImage} alt="Darshana Bhujade - Performance Marketer" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
              </div>
              
              {/* Floating Certification Badge */}
              <div className="absolute -bottom-8 -left-8 bg-card/90 backdrop-blur-md p-6 rounded-2xl shadow-glow border border-primary/30 animate-scale-in hover:scale-105 transition-transform">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-primary" />
                  <p className="text-sm font-semibold text-foreground">Certified Expert</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-primary/30 to-primary/20 text-foreground rounded-full text-xs font-bold border border-primary/30">Meta</span>
                  <span className="px-3 py-1.5 bg-gradient-to-r from-secondary/30 to-secondary/20 text-foreground rounded-full text-xs font-bold border border-secondary/30">Google</span>
                  <span className="px-3 py-1.5 bg-gradient-to-r from-accent/30 to-accent/20 text-foreground rounded-full text-xs font-bold border border-accent/30">LinkedIn</span>
                </div>
              </div>
              
              {/* Floating Mini Stats */}
              <div className="absolute -top-8 -right-8 bg-card/90 backdrop-blur-md p-4 rounded-2xl shadow-soft border border-secondary/30 animate-scale-in hover:scale-105 transition-transform" style={{
              animationDelay: '0.2s'
            }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">4:1</p>
                    <p className="text-xs text-muted-foreground">Avg ROAS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;