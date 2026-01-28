import { ArrowRight, Calendar, Users, Zap, ExternalLink, ChevronRight, Trophy, Lightbulb, Code, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/layout/Layout";
import mscLogo from "@/assets/msc-logo.jpeg";

const featuredEvents = [
  {
    title: "Equinox 2.0",
    subtitle: "Generative AI Symposium",
    description: "Join us for the ultimate AI innovation event with workshops, competitions, and networking.",
    date: "Completed",
    participants: "150+ Expected",
    status: "Past Event",
    href: "/events",
  },
  {
    title: "Equinox 1.0",
    subtitle: "Tech Innovation Summit",
    description: "Our flagship event that brought together 350+ tech enthusiasts.",
    date: "Completed",
    participants: "100+ Attendees",
    status: "Past Event",
    href: "/events",
  },
];

const achievements = [
  {
    icon: Users,
    title: "150+ Attendees",
    description: "Record participation in events",
  },
  {
    icon: Trophy,
    title: "20+ Sponsors",
    description: "Supporting our events and initiatives",
  },
  {
    icon: Lightbulb,
    title: "Innovation Hub",
    description: "Fostering creativity and tech skills",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="hero-glow">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-8 flex justify-center">
                <img 
                  className="h-24 w-auto rounded-2xl shadow-glow" 
                  src={mscLogo} 
                  alt="Microsoft Student Club MPSTME" 
                />
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Microsoft Student Club
                <span className="block gradient-text">MPSTME</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-foreground-muted sm:text-xl max-w-2xl mx-auto">
                Innovating Today, Empowering Tomorrow. Join a vibrant community of tech enthusiasts passionate about learning, building, and leading the future.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="hero" size="xl" className="w-full sm:w-auto" asChild>
                  <Link to="/contact">
                    Join the Club
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="xl" className="w-full sm:w-auto" asChild>
                  <Link to="/events">
                    See Events
                    <Calendar className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="glass" size="xl" className="w-full sm:w-auto" asChild>
                  <Link to="/about">
                    Learn More
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About MSC, MPSTME
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              The Microsoft Students Club at MPSTME is a student-driven community that brings together tech enthusiasts, innovators, and leaders. Established in 2024 through a collaboration between Microsoft and NMIMS, we bridge academic knowledge and industry practices.
            </p>
            <div className="mt-8">
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Events
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Discover our signature events that shape the future of technology and innovation.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            {featuredEvents.map((event, index) => (
              <Card key={event.title} className="card-hover bg-gradient-card border-card-border animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-foreground">{event.title}</CardTitle>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.status === 'Upcoming' 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  <CardDescription className="text-msc-blue font-medium">
                    {event.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted mb-4">{event.description}</p>
                  <div className="flex justify-between text-sm text-foreground-muted mb-4">
                    <span>{event.date}</span>
                    <span>{event.participants}</span>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={event.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Achievements
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Celebrating the success and impact of our community initiatives.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement, index) => (
              <div 
                key={achievement.title} 
                className="text-center animate-scale-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <achievement.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{achievement.title}</h3>
                <p className="mt-2 text-sm text-foreground-muted">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
