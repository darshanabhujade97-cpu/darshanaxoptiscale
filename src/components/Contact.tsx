import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Instagram, Facebook, Sparkles, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Initialize EmailJS with public key
      emailjs.init("QQIS44hah2aJVxD8j");
      
      // Send email using EmailJS
      await emailjs.send(
        "service_ftjv7el", // Service ID
        "template_93b6z5l", // Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "darshanabujade26@gmail.com"
        }
      );
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      
      // Reset form
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send email:", error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email or phone.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-background" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 backdrop-blur-sm rounded-full border border-accent/20 mb-4">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-accent uppercase tracking-wide">Get in Touch</span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Let's Discuss Your{" "}
              <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
                Project
              </span>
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
                    className="flex items-center gap-4 p-5 bg-card/80 backdrop-blur-sm rounded-2xl border border-primary/20 hover:border-primary/40 hover:shadow-glow transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all">
                      <Mail className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-semibold text-foreground">darshanabujade26@gmail.com</p>
                    </div>
                  </a>

                  <a 
                    href="tel:+917338474615"
                    className="flex items-center gap-4 p-5 bg-card/80 backdrop-blur-sm rounded-2xl border border-secondary/20 hover:border-secondary/40 hover:shadow-glow transition-all group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all">
                      <Phone className="h-6 w-6 text-foreground" />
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
                    className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center hover:scale-110 hover:rotate-3 hover:shadow-glow transition-all"
                  >
                    <Instagram className="h-6 w-6 text-foreground" />
                  </a>
                  <a 
                    href="https://facebook.com/darshana.x.optiscale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center hover:scale-110 hover:rotate-3 hover:shadow-glow transition-all"
                  >
                    <Facebook className="h-6 w-6 text-foreground" />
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
                  className="h-14 bg-card/80 backdrop-blur-sm border-primary/20 focus:border-primary/40 rounded-xl transition-all"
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
                  className="h-14 bg-card/80 backdrop-blur-sm border-primary/20 focus:border-primary/40 rounded-xl transition-all"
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
                  className="bg-card/80 backdrop-blur-sm border-primary/20 focus:border-primary/40 rounded-xl resize-none transition-all"
                />
              </div>
              <Button 
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="group w-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-foreground font-semibold transition-all hover:scale-105 h-14 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center">
                  {isSubmitting ? (
                    <>
                      Sending...
                      <Loader2 className="ml-2 h-5 w-5 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
