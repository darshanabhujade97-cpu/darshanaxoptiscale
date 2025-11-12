const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Darshana Bhujade
              </h3>
              <p className="text-muted-foreground">
                Performance Marketer | Growth Strategist
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="flex gap-6 text-sm text-muted-foreground">
                <a href="#about" className="hover:text-primary transition-colors">About</a>
                <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
                <a href="#services" className="hover:text-primary transition-colors">Services</a>
                <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              </div>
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
