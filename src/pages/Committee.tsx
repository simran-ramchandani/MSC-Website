import { useState } from "react";
import { ChevronDown, ChevronRight, Users, Crown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Layout from "@/components/layout/Layout";

const supercore = [
  {
    position: "President",
    name: "Preet Shah",
    description: "Leading the vision and strategic direction of MSC MPSTME.",
    icon: Crown,
  },
  {
    position: "Vice President", 
    name: "TBA",
    description: "Supporting club operations and member engagement.",
    icon: Star,
  },
  {
    position: "Secretary",
    name: "TBA", 
    description: "Managing communications and documentation.",
    icon: Users,
  },
  {
    position: "Joint Secretary",
    name: "TBA",
    description: "Assisting in administrative functions and coordination.",
    icon: Users,
  },
];

const departments = [
  {
    name: "Research & Development",
    description: "Driving innovation through cutting-edge research and technology exploration.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-blue-500 to-blue-600",
  },
  {
    name: "Marketing",
    description: "Building brand awareness and promoting MSC initiatives across the campus.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-green-500 to-green-600",
  },
  {
    name: "Public Relations",
    description: "Managing external communications and building industry connections.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-purple-500 to-purple-600",
  },
  {
    name: "Operations",
    description: "Ensuring smooth execution of events and day-to-day club activities.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-orange-500 to-orange-600",
  },
  {
    name: "Digital Creative",
    description: "Creating visual content and managing digital assets for the club.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-pink-500 to-pink-600",
  },
  {
    name: "SMCW (Social Media & Content Writing)",
    description: "Managing social media presence and creating engaging content.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-cyan-500 to-cyan-600",
  },
  {
    name: "I&C (Informals & Creatives)",
    description: "Organizing informal events and creative activities for community building.",
    heads: ["Head - TBA"],
    subheads: ["Subhead - TBA"],
    executives: ["Executive positions open"],
    color: "from-indigo-500 to-indigo-600",
  },
];

export default function Committee() {
  const [openDepartments, setOpenDepartments] = useState<string[]>([]);

  const toggleDepartment = (departmentName: string) => {
    setOpenDepartments(prev => 
      prev.includes(departmentName)
        ? prev.filter(name => name !== departmentName)
        : [...prev, departmentName]
    );
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Committee <span className="gradient-text">Structure</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              Meet the passionate team behind MSC's success and explore our diverse departments driving innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Supercore Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Supercore Team
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              The leadership team guiding MSC MPSTME's vision and operations.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {supercore.map((member, index) => (
              <Card 
                key={member.position} 
                className="bg-gradient-card border-card-border card-hover animate-scale-in text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <member.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{member.position}</CardTitle>
                  <CardDescription className="text-primary font-semibold">
                    {member.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm leading-6">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Departments
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Explore our specialized departments, each contributing unique expertise to our community.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-4xl space-y-6">
            {departments.map((department, index) => (
              <Card 
                key={department.name} 
                className="bg-gradient-card border-card-border card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Collapsible
                  open={openDepartments.includes(department.name)}
                  onOpenChange={() => toggleDepartment(department.name)}
                >
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-secondary/10 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`h-4 w-4 rounded-full bg-gradient-to-r ${department.color}`} />
                          <div className="text-left">
                            <CardTitle className="text-xl text-foreground">{department.name}</CardTitle>
                            <CardDescription className="text-foreground-muted">
                              {department.description}
                            </CardDescription>
                          </div>
                        </div>
                        {openDepartments.includes(department.name) ? (
                          <ChevronDown className="h-5 w-5 text-foreground-muted" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-foreground-muted" />
                        )}
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      <div className="grid gap-6 md:grid-cols-3">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Core Team</h4>
                          <div className="space-y-1">
                            {department.heads.map((head, idx) => (
                              <p key={idx} className="text-sm text-foreground-muted font-medium">{head}</p>
                            ))}
                            {department.subheads.map((subhead, idx) => (
                              <p key={idx} className="text-sm text-foreground-muted">{subhead}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Executives</h4>
                          <div className="space-y-1">
                            {department.executives.map((executive, idx) => (
                              <p key={idx} className="text-sm text-foreground-muted">{executive}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Members</h4>
                          <div className="space-y-1">
                            <p className="text-sm text-foreground-muted">Active members collaborating on projects</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Mentor */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Faculty Mentor
            </h2>
            <Card className="bg-gradient-card border-card-border card-hover mt-8">
              <CardHeader className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl text-foreground">Dr. Dhirendra Mishra</CardTitle>
                <CardDescription className="text-primary font-semibold">
                  Faculty Mentor, MSC MPSTME
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-foreground-muted leading-7">
                  Guiding and mentoring the Microsoft Student Club with extensive expertise in technology and education.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Interested in Joining?
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              We're not currently hiring for positions. If you're interested in being part of MSC MPSTME, please get in touch with us.
            </p>
            <div className="mt-10 flex items-center justify-center gap-6">
              <Button variant="hero" size="lg" asChild>
                <a href="/contact">Get in Touch</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/about">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}