const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-background to-muted/30 border-t border-primary/20 py-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="font-display text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Darshana Bhujade
                </span>
              </h3>
              <p className="text-muted-foreground font-medium">
                Performance Marketer | Growth Strategist
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
                <a 
                  href="#about" 
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block font-medium"
                >
                  About
                </a>
                <a 
                  href="#experience" 
                  className="text-muted-foreground hover:text-secondary transition-colors hover:scale-110 inline-block font-medium"
                >
                  Experience
                </a>
                <a 
                  href="#services" 
                  className="text-muted-foreground hover:text-accent transition-colors hover:scale-110 inline-block font-medium"
                >
                  Services
                </a>
                <a 
                  href="#portfolio" 
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block font-medium"
                >
                  Portfolio
                </a>
                <a 
                  href="#contact" 
                  className="text-muted-foreground hover:text-secondary transition-colors hover:scale-110 inline-block font-medium"
                >
                  Contact
                </a>
              </div>
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              <p className="text-sm text-muted-foreground">
                © 2025 Darshana Bhujade. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
