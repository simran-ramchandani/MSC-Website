import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, Github, Instagram, Linkedin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";
import emailjs from 'emailjs-com';

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    details: "msc.mpstme@outlook.com",
    href: "mailto:msc.mpstme@outlook.com",
  },
  {
    icon: MapPin,
    title: "Location",
    details: "MPSTME, NMIMS University, Mumbai",
    href: "https://www.google.com/maps/place/Mukesh+Patel+School+of+Technology+Management+%26+Engineering,+Mumbai/@19.1079319,72.8369676,17z/data=!4m15!1m8!3m7!1s0x3be7c9b888ae67fd:0xe0b9538d623ac5d2!2sMukesh+Patel+School+of+Technology+Management+%26+Engineering,+Mumbai!8m2!3d19.1079172!4d72.8371219!10e5!16s%2Fm%2F011l5z37!3m5!1s0x3be7c9b888ae67fd:0xe0b9538d623ac5d2!8m2!3d19.1079172!4d72.8371219!16s%2Fm%2F011l5z37?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/msc-mpstme/posts/?feedView=all",
    icon: Linkedin,
    color: "hover:text-blue-500",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/msc_mpstme/", 
    icon: Instagram,
    color: "hover:text-pink-500",
  },
  {
    name: "GitHub",
    href: "https://github.com/Microsoft-Student-Club-MPSTME",
    icon: Github,
    color: "hover:text-foreground",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init("YOUR_PUBLIC_KEY");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate form data
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        toast({
          title: "Error",
          description: "Please fill out all fields",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      // Send email via EmailJS
      await emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        to_email: "msc.mpstme@outlook.com",
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error sending email:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="mt-4 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              Have questions? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <Card className="bg-gradient-card border-card-border card-hover">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send us a message</CardTitle>
                <CardDescription className="text-foreground-muted">
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background-tertiary border-card-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background-tertiary border-card-border text-foreground"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-foreground">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-background-tertiary border-card-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="min-h-[120px] bg-background-tertiary border-card-border text-foreground"
                    />
                  </div>
                  <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? "Sending..." : "Send Message"}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Contact Information
                </h2>
                <p className="mt-4 text-lg text-foreground-muted">
                  Reach out to us through any of these channels. We're here to help and answer your questions.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="bg-gradient-card border-card-border card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          {item.href !== "#" ? (
                            <a
                              href={item.href}
                              className="text-foreground-muted hover:text-primary transition-colors"
                              target="_blank"
                            >
                              {item.details}
                            </a>
                          ) : (
                            <p className="text-foreground-muted">{item.details}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Links */}
              <Card className="bg-gradient-card border-card-border card-hover">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Follow Us</CardTitle>
                  <CardDescription className="text-foreground-muted">
                    Stay connected with our latest updates and activities.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    {socialLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className={`flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/50 text-foreground-muted transition-colors ${link.color}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">{link.name}</span>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}