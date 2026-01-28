import { Crown, Star, Users, Award, Mail, Linkedin, Github } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";

const supercoreTeam = [
  {
    name: "Aradhy Shrivastav",
    position: "President",
    description:
      "With an inquisitive mind, discerning judgment, and a truly collaborative spirit, Aradhy keeps the community sharp and connected.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    email: "president@msc-mpstme.com",
    linkedin: "#",
    github: "#",
    achievements: [
      "Collaborative Leadership",
      "Strong Community Vision",
      "Strategic Decision-Making",
    ],
    icon: Crown,
  },
  {
    name: "Dishank Vyas",
    position: "Vice President",
    description:
      "Leads with visionary thinking, stays resilient through challenges, and keeps the entire tech community optimistic about the future",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=400&h=400&fit=crop&crop=face",
    email: "vp@msc-mpstme.com",
    linkedin: "#",
    github: "#",
    achievements: [
      "Visionary Leadership",
      "Resilient Execution",
      "Community Optimism",
    ],
    icon: Star,
  },
  {
    name: "Atharva Naik",
    position: "Secretary",
    description:
      "Blends detail-oriented precision with strategic moves, staying optimistic as he turns every big idea into reality",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    email: "secretary@msc-mpstme.com",
    linkedin: "#",
    github: "#",
    achievements: [
      "Operational Precision",
      "Strategic Planning",
      "Execution Excellence",
    ],
    icon: Users,
  },
];


const departmentHeads = [
  {
    department: "Research & Development",
    head: "Eshan Shukla, Sia Nair",
    subhead: "Simran Ramchandani, Vinayak Rastogi, Jal Bafna, Arnav Iyer",
    description: "Leading innovation through cutting-edge research and technology exploration.",
    color: "from-blue-500 to-blue-600",
    image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Marketing",
    head: "Kathan Dedia, Sahil Shah",
    subhead: "Mohit Shindore, Div Gandhi",
    description: "Building brand awareness and promoting MSC initiatives across campus.",
    color: "from-green-500 to-green-600",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Public Relations",
    head: "Yuvraj Bishnoi, Gagandeep Singh",
    subhead: "Bharat Baswan, Aashvika Dubey, Aarya Chavan, Puranjay Shrivastav",
    description: "Managing external communications and building industry connections.",
    color: "from-purple-500 to-purple-600",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Operations",
    head: "Ishvi Singh, Hiya Navalakha",
    subhead: "Tanmay Sharma",
    description: "Ensuring smooth execution of events and day-to-day club activities.",
    color: "from-orange-500 to-orange-600",
    image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Digital Creative",
    head: "Param Soni, Twisha Patel",
    subhead: "Swayam Miglani, Ananya Baweja",
    description: "Creating visual content and managing digital assets for the club.",
    color: "from-pink-500 to-pink-600",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "SMCW",
    head: "Aarya Garg, Shaivi Mehta",
    subhead: "Vidit Singhal, Raniya Amre, Rishi Vishwakarma",
    description: "Managing social media presence and creating engaging content.",
    color: "from-cyan-500 to-cyan-600",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Photography",
    head: "Krish Sachdev",
    subhead: "-",
    description: "Capturing moments and documenting MSC events and initiatives.",
    color: "from-yellow-500 to-yellow-600",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
  {
    department: "Informals & Creatives",
    head: "Ishita Manchanda, Krish Sachdev",
    subhead: "Pranjal Bhansal, Dhruvil Parekh, Neha Vaidya",
    description: "Driving engagement through creativity, fun initiatives, and community bonding.",
    color: "from-red-500 to-red-600",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop&crop=face",
    openPositions: 0,
  },
];


const facultyMentor = {
  name: "Dr. Dhirendra Mishra",
  position: "Faculty Mentor",
  description: "Guiding and mentoring the Microsoft Student Club with extensive expertise in technology and education. Providing strategic direction and academic support to help students achieve their potential.",
  image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&h=400&fit=crop&crop=face",
  department: "MPSTME, NMIMS University",
  expertise: ["Technology Education", "Research Supervision", "Student Mentorship", "Academic Leadership"],
};

export default function Team() {
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);

  const SupercoreCard = ({ member, index }: { member: typeof supercoreTeam[0]; index: number }) => {
    const isHovered = hoveredMember === member.name;

    return (
      <div
        className="relative w-full max-w-xs h-fit"
        onMouseEnter={() => setHoveredMember(member.name)}
        onMouseLeave={() => setHoveredMember(null)}
      >
        {/* Expanded Profile - Shows on Hover */}
        {isHovered && (
          <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none">
            <Card 
              className="bg-gradient-card border-card-border animate-scale-in pointer-events-auto w-full max-w-xs mx-4"
              style={{ animationDelay: "0s" }}
            >
              <CardHeader className="text-center">
                <div className="relative mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto shadow-blue"
                  />
                  <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                    <member.icon className="h-4 w-4 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl text-foreground">{member.name}</CardTitle>
                <CardDescription className="text-primary font-semibold text-lg">
                  {member.position}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground-muted text-sm leading-6 mb-6 text-center">{member.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3 text-sm">Key Achievements</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-md">
                        <Award className="h-3 w-3 text-primary" />
                        <span className="text-foreground-muted text-xs">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${member.email}`}>
                      <Mail className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={member.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Compact Card - Default View */}
        <Card 
          className={`bg-gradient-card border-card-border card-hover animate-scale-in transition-all duration-300 w-full ${
            isHovered ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <CardHeader className="text-center py-6">
            <div className="relative mx-auto mb-3">
              <img
                src={member.image}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover mx-auto shadow-blue"
              />
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <member.icon className="h-3 w-3 text-white" />
              </div>
            </div>
            <CardTitle className="text-base text-foreground">{member.name}</CardTitle>
            <CardDescription className="text-primary font-semibold text-sm">
              {member.position}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Meet Our <span className="gradient-text">Team</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              Get to know the passionate individuals driving innovation and building the future of tech at MSC MPSTME.
            </p>
          </div>
        </div>
      </section>



      {/* Supercore Team */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Supercore Team
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              The leadership team guiding MSC MPSTME's vision and strategic direction. Hover over any member to see their full profile.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8 max-w-6xl mx-auto">
            {/* President - Top */}
            <div className="flex justify-center w-full">
              {supercoreTeam.slice(0, 1).map((member, index) => (
                <div key={index} className="w-full max-w-xs">
                  <SupercoreCard member={member} index={index} />
                </div>
              ))}
            </div>

            {/* Vice President & Secretary - Middle Row */}
            <div className="flex flex-wrap justify-center gap-8 w-full">
              {supercoreTeam.slice(1, 3).map((member, index) => (
                <div key={index + 1} className="w-full max-w-xs">
                  <SupercoreCard member={member} index={index + 1} />
                </div>
              ))}
            </div>

            {/* Joint Secretary - Bottom Row */}
            <div className="flex flex-wrap justify-center gap-8 w-full">
              {supercoreTeam.slice(3).map((member, index) => (
                <div key={index + 3} className="w-full max-w-xs">
                  <SupercoreCard member={member} index={index + 3} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Department Heads */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Department Heads
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Leading specialized teams across various domains of technology and innovation.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {departmentHeads.map((dept, index) => (
              <Card 
                key={index} 
                className="bg-gradient-card border-card-border card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-4 w-4 rounded-full bg-gradient-to-r ${dept.color}`} />
                    <CardTitle className="text-lg text-foreground">{dept.department}</CardTitle>
                  </div>
                  <div className="text-center">
                    <img
                      src={dept.image}
                      alt={`${dept.department} Head`}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                    />
                    <div className="space-y-1">
                      <p className="text-foreground font-medium">Head: {dept.head}</p>
                      <p className="text-foreground-muted text-sm">Subhead: {dept.subhead}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm leading-6">{dept.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Mentor */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Faculty Mentor
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Our guiding mentor providing wisdom and direction to our community.
            </p>
          </div>

          <Card className="bg-gradient-card border-card-border card-hover mx-auto max-w-4xl">
            <CardContent className="p-8">
              <div className="grid gap-8 md:grid-cols-2 items-center">
                <div className="text-center md:text-left">
                  <img
                    src={facultyMentor.image}
                    alt={facultyMentor.name}
                    className="w-48 h-48 rounded-full object-cover mx-auto md:mx-0 mb-6 shadow-glow"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground mb-2">{facultyMentor.name}</h3>
                  <p className="text-xl text-primary font-semibold mb-2">{facultyMentor.position}</p>
                  <p className="text-foreground-muted text-sm mb-4">{facultyMentor.department}</p>
                  <p className="text-foreground-muted leading-7 mb-6">{facultyMentor.description}</p>
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Areas of Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {facultyMentor.expertise.map((skill, index) => (
                        <Badge key={index} variant="outline" className="bg-primary/10 text-primary border-primary/30">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to Join Our Team?
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              We're always looking for passionate individuals to join our mission of innovation and community building.
            </p>
            <div className="mt-10 flex items-center justify-center gap-6">
              <Button variant="hero" size="lg" asChild>
                <a href="/contact">Apply Now</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/committee">View Positions</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}