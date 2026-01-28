import { useState, useRef, useEffect } from "react";
import { Calendar, Users, Trophy, Zap, ExternalLink, Clock, MapPin, Star, X, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Layout from "@/components/layout/Layout";

const featuredEvent = {
  title: "Equinox 2.0",
  subtitle: "Generative AI Symposium",
  description:
    "The ultimate AI innovation event featuring workshops, competitions, networking sessions, and expert talks on the future of artificial intelligence.",
  date: "22nd September 2025",
  location: "MPSTME Campus",
  expectedParticipants: "150+",
  status: "completed",
  features: [
    "Hands-on AI Workshops",
    "Competition Tracks",
    "Industry Expert Sessions",
    "Networking Opportunities",
    "Innovation Showcase",
  ],
  domains: [
    {
      name: "Visual Storytelling",
      icon: Trophy,
      description: "Create compelling visual narratives using AI tools",
    },
    {
      name: "Brand Creation & Advertisement",
      icon: Zap,
      description: "Build innovative brands with AI-powered marketing",
    },
    {
      name: "Expressive Humor",
      icon: Star,
      description: "Explore AI in comedy and entertainment content",
    },
  ],
  winners: [
    { position: "1st Place", team: "Team Ideologist" },
    { position: "2nd Place", team: "Team PowerPuff Boys" },
    { position: "3rd Place", team: "Team Decepticons" },
  ],
};

const pastEvents = [
  {
    title: "Memotron 2025",
    subtitle: "Freshers' Induction Event",
    description:
      "An engaging freshers' induction event designed to introduce first-year students to Generative AI, ethical tech practices, and Microsoft's suite of tools while aligning with MPSTME's vision of holistic, future-ready education.",
    date: "25th - 26th July 2025",
    participants: "200+",
    status: "completed",
    highlights: [
      "Introduction to Generative AI Tools",
      "Ethics of AI & Deepfakes Awareness",
      "Microsoft Technologies Exposure",
      "MPSTME Vision Understanding",
      "MSC Initiatives Showcase",
    ],
    winners: [],
  },
  {
    title: "Equinox 1.0",
    subtitle: "Tech Innovation Summit",
    description:
      "Our flagship inaugural event that brought together tech enthusiasts for workshops, competitions, and networking.",
    date: "2024",
    participants: "100+",
    status: "completed",
    highlights: [
      "First major MSC event",
      "Multiple competition tracks",
      "Industry professional talks",
      "Student project showcases",
    ],
    winners: [],
  },
];

const upcomingEvents = [
  {
    title: "AI Workshop Series",
    description: "Weekly workshops on various AI topics and tools",
    date: "Ongoing",
    type: "Workshop",
  },
  {
    title: "Tech Talk: Industry Insights",
    description: "Guest speakers from leading tech companies",
    date: "Monthly",
    type: "Seminar",
  },
  {
    title: "Hackathon Planning",
    description: "Collaborative sessions for upcoming hackathon events",
    date: "TBA",
    type: "Planning",
  },
];

// Gallery data
const galleryImages = [
  {
    id: 1,
    title: "Equinox 1.0 Opening Ceremony",
    category: "Events",
    event: "Equinox 1.0",
    description: "The grand opening of our flagship tech innovation summit",
    date: "2024",
    participants: "350+",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Workshop Session - AI Fundamentals",
    category: "Workshops",
    event: "AI Workshop Series",
    description: "Students learning about artificial intelligence and machine learning",
    date: "2024",
    participants: "50+",
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Team Collaboration",
    category: "Hackathons",
    event: "MSC Hackathon",
    description: "Teams working together to solve real-world problems",
    date: "2024",
    participants: "80+",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Guest Speaker Session",
    category: "Talks",
    event: "Industry Insights",
    description: "Industry professionals sharing their expertise with students",
    date: "2024",
    participants: "100+",
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Networking Session",
    category: "Events",
    event: "MSC Meetup",
    description: "Students and professionals networking and sharing ideas",
    date: "2024",
    participants: "120+",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Award Ceremony",
    category: "Events",
    event: "Equinox 1.0",
    description: "Celebrating the winners of our competition tracks",
    date: "2024",
    participants: "350+",
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop",
  },
  {
    id: 7,
    title: "Coding Workshop",
    category: "Workshops",
    event: "Programming Bootcamp",
    description: "Hands-on coding session with latest technologies",
    date: "2024",
    participants: "40+",
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "Team Building Activity",
    category: "Community",
    event: "MSC Social",
    description: "Fun activities to strengthen our community bonds",
    date: "2024",
    participants: "60+",
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop",
  },
];

const categories = ["All", "Events", "Workshops", "Hackathons", "Talks", "Community"];

export default function Events() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const startAutoScroll = () => {
      scrollIntervalRef.current = setInterval(() => {
        if (carouselRef.current && !isHovering) {
          const scrollContainer = carouselRef.current.querySelector('[role="region"] > div > div') as HTMLElement;
          if (scrollContainer) {
            // Smooth pixel-based scrolling
            const currentTransform = scrollContainer.style.transform;
            const translateMatch = currentTransform.match(/translateX\((-?\d+)px\)/);
            const currentTranslate = translateMatch ? parseInt(translateMatch[1]) : 0;
            
            scrollContainer.style.transition = 'transform 0.05s linear';
            scrollContainer.style.transform = `translateX(${currentTranslate - 1}px)`;
          }
        }
      }, 35);
    };

    if (!isHovering) {
      startAutoScroll();
    }

    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };
  }, [isHovering]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Events & <span className="gradient-text">Initiatives</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              Discover our impactful events that bridge technology and innovation, creating opportunities for learning and growth.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Event - Equinox 2.0 */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Event
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Our flagship event - the future of AI innovation.
            </p>
          </div>
          
          <Card className="bg-gradient-card border-card-border card-hover mx-auto max-w-4xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl text-foreground">{featuredEvent.title}</CardTitle>
                  <CardDescription className="text-xl text-primary font-semibold mt-2">
                    {featuredEvent.subtitle}
                  </CardDescription>
                </div>
                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                  Completed
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground-muted text-lg mb-6">{featuredEvent.description}</p>

              <div className="grid gap-4 md:grid-cols-3 mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-foreground-muted">{featuredEvent.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="text-foreground-muted">{featuredEvent.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-foreground-muted">{featuredEvent.expectedParticipants} Attended</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-foreground mb-4">Event Features</h4>
                <div className="grid gap-2 md:grid-cols-2">
                  {featuredEvent.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="text-foreground-muted text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-foreground mb-4">Competition Domains</h4>
                <div className="grid gap-4 md:grid-cols-3">
                  {featuredEvent.domains.map((domain, index) => (
                    <Card key={index} className="bg-secondary/50 border-card-border">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <domain.icon className="h-5 w-5 text-primary" />
                          <CardTitle className="text-sm text-foreground">{domain.name}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-xs text-foreground-muted">{domain.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-foreground mb-4">Competition Winners</h4>
                <div className="space-y-3">
                  {featuredEvent.winners.map((winner, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Trophy className="h-5 w-5 text-primary" />
                      <span className="text-foreground font-medium">{winner.position} - {winner.team}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Past Events
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Celebrating our successful events and their impact on our community.
            </p>
          </div>

          {pastEvents.map((event, index) => (
            <Card key={index} className="bg-gradient-card border-card-border card-hover mx-auto max-w-4xl mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
                    <CardDescription className="text-lg text-primary font-semibold mt-2">
                      {event.subtitle}
                    </CardDescription>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={event.status === "completed" ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-blue-500/20 text-blue-400 border-blue-500/30"}
                  >
                    {event.status === "completed" ? "Completed" : "Upcoming"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground-muted mb-6">{event.description}</p>
                
                <div className="grid gap-4 md:grid-cols-2 mb-8">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="text-foreground-muted">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-foreground-muted">{event.participants} Attendees</span>
                  </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">Event Highlights</h4>
                    <div className="space-y-2">
                      {event.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-primary" />
                          <span className="text-foreground-muted text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Upcoming Events
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Stay tuned for more exciting events and opportunities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="bg-gradient-card border-card-border card-hover animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-foreground">{event.title}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm mb-4">{event.description}</p>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-foreground-muted text-sm">{event.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Event <span className="gradient-text">Gallery</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Explore highlights from our events, workshops, and community activities.
            </p>
          </div>

          {/* Gallery Carousel */}
          <div 
            ref={carouselRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="w-full"
          >
            <Carousel 
              className="w-full"
              opts={{
                loop: true,
                align: "start",
              }}
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {galleryImages.map((image) => (
                  <CarouselItem key={image.id} className="pl-2 md:pl-4 basis-full sm:basis-full lg:basis-1/2 xl:basis-1/2">
                    <Card 
                      className="bg-gradient-card border-card-border card-hover cursor-pointer group overflow-hidden h-full"
                      onClick={() => setSelectedImage(image)}
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={image.src}
                          alt={image.title}
                          className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute top-2 left-2">
                          <Badge variant="outline" className="bg-black/50 text-white border-white/20 text-xs">
                            {image.category}
                          </Badge>
                        </div>
                        <div className="absolute bottom-2 left-2 right-2">
                          <h3 className="text-white font-semibold text-sm line-clamp-1">{image.title}</h3>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between text-sm text-foreground-muted">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{image.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{image.participants}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-w-4xl max-h-[90vh] overflow-auto">
            <Button
              variant="outline"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-black/50 border-white/20 text-white hover:bg-black/70"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-4 w-4" />
            </Button>
            <Card className="bg-gradient-card border-card-border">
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full max-h-[60vh] object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                    {selectedImage.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{selectedImage.title}</h3>
                <p className="text-foreground-muted mb-4">{selectedImage.description}</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-foreground-muted text-sm">{selectedImage.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-foreground-muted text-sm">{selectedImage.participants} Participants</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-foreground-muted text-sm">{selectedImage.event}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Don't Miss Our Events
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Stay updated with the latest events and be part of the innovation journey.
            </p>
            <div className="mt-10 flex items-center justify-center gap-6">
              <Button variant="hero" size="lg" asChild>
                <a href="https://www.instagram.com/msc_mpstme/">Join Our Community</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}