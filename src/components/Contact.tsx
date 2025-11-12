import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Instagram, Facebook } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link
    const mailtoLink = `mailto:darshanabujade26@gmail.com?subject=Project Inquiry from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    
    window.location.href = mailtoLink;
    
    toast({
      title: "Opening email client...",
      description: "Your message will be sent via your default email application.",
    });
    
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">Get in Touch</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Let's Discuss Your Project
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to take your advertising campaigns to the next level? Let's talk about how I can help your business grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 animate-fade-in-left">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <a 
                    href="mailto:darshanabujade26@gmail.com"
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-soft transition-all group"
                  >
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-semibold text-foreground">darshanabujade26@gmail.com</p>
                    </div>
                  </a>

                  <a 
                    href="tel:+917338474615"
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-soft transition-all group"
                  >
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone</p>
                      <p className="font-semibold text-foreground">+91 7338474615</p>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">
                  Follow Me
                </h3>
                <div className="flex gap-4">
                  <a 
                    href="https://instagram.com/darshana.x.optiscale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                  >
                    <Instagram className="h-6 w-6 text-primary" />
                  </a>
                  <a 
                    href="https://facebook.com/darshana.x.optiscale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center hover:bg-secondary/30 transition-colors"
                  >
                    <Facebook className="h-6 w-6 text-secondary" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-right">
              <div>
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12 bg-card border-border"
                />
              </div>
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-12 bg-card border-border"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-card border-border resize-none"
                />
              </div>
              <Button 
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-foreground font-semibold shadow-elegant hover:shadow-lg transition-all"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
