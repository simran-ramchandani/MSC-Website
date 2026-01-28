import { useState } from "react";
import { Award, Target, Heart, Users, Calendar, ExternalLink, Download, FileText, Book, Code, Video, Star, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/layout/Layout";
import mscLogo from "@/assets/msc-logo.jpeg";

const milestones = [
  {
    year: "2024",
    title: "Club Establishment",
    description: "Microsoft Student Club established through collaboration between Microsoft and NMIMS.",
  },
  {
    year: "2024",
    title: "First Event",
    description: "Successfully organized Equinox 1.0 with 350+ participants and 95% positive feedback.",
  },
  {
    year: "2024",
    title: "Growing Community",
    description: "Building a vibrant community of tech enthusiasts across multiple departments.",
  },
];

const values = [
  {
    icon: Target,
    title: "Innovation",
    description: "We foster creativity and encourage exploring emerging technologies to solve real-world problems.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork and building meaningful connections within our community.",
  },
  {
    icon: Heart,
    title: "Inclusivity",
    description: "We create a welcoming environment where every member can contribute and grow regardless of their background.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest standards in everything we do, from events to learning experiences.",
  },
];

const downloadableResources = [
  {
    title: "Annual Report 2024-25",
    description: "Comprehensive overview of MSC MPSTME activities, achievements, and future plans.",
    type: "PDF",
    size: "2.5 MB",
    icon: FileText,
    downloadUrl: "#",
    featured: true,
  },
  {
    title: "Equinox 2.0 Proposal",
    description: "Detailed proposal for our upcoming Generative AI Symposium event.",
    type: "PDF",
    size: "1.8 MB",
    icon: FileText,
    downloadUrl: "#",
    featured: true,
  },
  {
    title: "Club Constitution",
    description: "Official guidelines and constitution of Microsoft Student Club MPSTME.",
    type: "PDF",
    size: "950 KB",
    icon: Book,
    downloadUrl: "#",
    featured: false,
  },
  {
    title: "Event Guidelines",
    description: "Best practices and guidelines for organizing successful tech events.",
    type: "PDF",
    size: "1.2 MB",
    icon: Users,
    downloadUrl: "#",
    featured: false,
  },
];

const externalResources = [
  {
    title: "Microsoft Learn",
    description: "Official Microsoft learning platform with courses, certifications, and hands-on labs.",
    url: "https://learn.microsoft.com",
    category: "Learning Platform",
    icon: Book,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Azure AI Studio",
    description: "Build, evaluate, and deploy AI solutions with Azure's comprehensive AI platform.",
    url: "https://azure.microsoft.com/en-us/products/ai-studio",
    category: "AI Platform",
    icon: Code,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "GitHub Copilot",
    description: "AI-powered code completion and programming assistant for developers.",
    url: "https://github.com/features/copilot",
    category: "Development Tool",
    icon: Code,
    color: "from-green-500 to-green-600",
  },
  {
    title: "Microsoft Student Hub",
    description: "Resources, benefits, and opportunities for students in technology.",
    url: "https://studenthub.microsoft.com",
    category: "Student Resources",
    icon: Users,
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "Azure for Students",
    description: "Free Azure credits and services for students to build and deploy applications.",
    url: "https://azure.microsoft.com/en-us/free/students",
    category: "Cloud Platform",
    icon: Star,
    color: "from-cyan-500 to-cyan-600",
  },
  {
    title: "Microsoft Reactor",
    description: "Join workshops, meetups, and events in the Microsoft developer community.",
    url: "https://developer.microsoft.com/en-us/reactor",
    category: "Community",
    icon: Video,
    color: "from-pink-500 to-pink-600",
  },
];

const faqs = [
  {
    question: "What is Microsoft Student Club (MSC) MPSTME?",
    answer: "The Microsoft Student Club at MPSTME is a student-driven community established in 2024 through collaboration between Microsoft and NMIMS. We bring together tech enthusiasts, innovators, and leaders to explore emerging technologies, develop real-world skills, and foster personal growth."
  },
  {
    question: "How can I join the Microsoft Student Club?",
    answer: "You can join MSC MPSTME by visiting the Contact page and filling out the membership form or reaching out to us via email at msc.mpstme@outlook.com. We welcome students from all departments and backgrounds who are passionate about technology."
  },
  {
    question: "What events does MSC organize?",
    answer: "We organize a variety of events including workshops, hackathons, tech talks, competitions, and networking sessions. Our flagship event is Equinox, which features competitions, industry expert sessions, and innovation showcases. Check our Events page for the latest schedule."
  },
  {
    question: "Are there membership fees?",
    answer: "Membership in MSC MPSTME is completely free. We believe in making technology education accessible to all students. Some premium workshops or events may have optional fees, but core membership includes access to all major events."
  },
  {
    question: "Can I join a specific department?",
    answer: "Yes, MSC has several departments including Research & Development, Marketing, Public Relations, Operations, Digital Creative, Social Media & Content Writing, and Informals & Creatives. You can express interest in any department during the enrollment process."
  },
  {
    question: "How often are events organized?",
    answer: "We organize events regularly throughout the academic year. This includes monthly workshops, bi-weekly tech talks, and major events like Equinox. Subscribe to our mailing list or follow our social media for the latest announcements."
  },
  {
    question: "Do you provide certificates for attending events?",
    answer: "Yes, we provide certificates of participation for many of our workshops and events. Certificates are typically issued for full attendance and active participation in our programs."
  },
  {
    question: "How can I stay updated with MSC activities?",
    answer: "Follow us on LinkedIn, Instagram, and GitHub for regular updates. You can also subscribe to our mailing list or visit our website regularly. We post announcements about upcoming events, resources, and community highlights."
  },
  {
    question: "Can I propose an event or workshop idea?",
    answer: "Absolutely! We encourage student input and innovation. If you have an idea for an event or workshop, please reach out to us via email at msc.mpstme@outlook.com or contact any member of our organizing committee."
  },
  {
    question: "Where can I find past event photos?",
    answer: "You can find photos and highlights from our past events on our Gallery page. We regularly update this section with memories from our events, workshops, and community activities."
  },
];

export default function About() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center">
              <img 
                className="h-20 w-auto rounded-2xl shadow-glow float" 
                src={mscLogo} 
                alt="Microsoft Student Club MPSTME" 
              />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              About <span className="gradient-text">MSC, MPSTME</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              A student-driven community that brings together tech enthusiasts, innovators, and leaders under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <Card className="bg-gradient-card border-card-border card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-foreground">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground-muted leading-7">
                  To create a vibrant and inclusive community of tech enthusiasts passionate about learning, building, and leading. We envision a platform where students explore emerging technologies, develop real-world skills, and grow into future leaders.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-card-border card-hover">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-foreground">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground-muted leading-7">
                  Our mission is to bridge the gap between classroom learning and industry needs by offering hands-on experiences, mentorship, and leadership opportunities. We empower students to turn ideas into action and technology into impact.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center mb-12">
              Our Story
            </h2>
            <div className="space-y-4">
              <p className="text-foreground-muted leading-8 text-lg">
                The Microsoft Students Club at MPSTME was established in 2024 after a joint collaboration between Microsoft and NMIMS. On 28 September 2024, a Memorandum of Understanding was signed between Microsoft and Mukesh Patel School of Technology Management and Engineering.
              </p>
              <p className="text-foreground-muted leading-8 text-lg">
                The MOU was signed by Dr. Koteswarao Anne, Dean of MPSTME, and Pablo Veramendi, Global Director of the Microsoft Students Program. Mr. Rahul Khandewal, Director at Capgemini, and Mr. Nilesh Shinde, Consultant at Deloitte, were gracefully honored as conveners.
              </p>
              <p className="text-foreground-muted leading-8 text-lg">
                More than just a tech club, MSC is a launchpad for leadership, innovation, and personal growth where students don't just keep up with the future, they help shape it. We foster a culture of curiosity, creativity, and continuous learning.
              </p>
            </div>
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" asChild>
                <a href="https://learn.microsoft.com" target="_blank" rel="noopener noreferrer">
                  Microsoft Learn Student Ambassadors
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              The principles that guide everything we do and shape our community culture.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {values.map((value, index) => (
              <Card 
                key={value.title} 
                className="bg-gradient-card border-card-border card-hover animate-scale-in text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm leading-6">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Journey
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Key milestones in the development of our community.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className="relative flex gap-6 animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 ring-8 ring-background-secondary">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-semibold text-foreground">{milestone.title}</h3>
                    </div>
                    <p className="mt-2 text-foreground-muted">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Find answers to common questions about MSC MPSTME, our events, and how to get involved.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <Card 
                key={index} 
                className="bg-gradient-card border-card-border card-hover animate-fade-in"
                style={{ animationDelay: `${(index % 3) * 0.1}s` }}
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full p-6 flex items-start justify-between gap-4 text-left transition-colors hover:bg-secondary/10"
                >
                  <h3 className="text-lg font-semibold text-foreground leading-6 flex-1">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 mt-1">
                    {openFAQ === index ? (
                      <Minus className="h-5 w-5 text-primary" />
                    ) : (
                      <Plus className="h-5 w-5 text-foreground-muted" />
                    )}
                  </div>
                </button>
                {openFAQ === index && (
                  <CardContent className="pt-0 pb-6 px-6 border-t border-card-border">
                    <p className="text-foreground-muted leading-7">{faq.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}