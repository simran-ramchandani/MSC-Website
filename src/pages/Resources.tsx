import { Download, ExternalLink, FileText, Book, Code, Video, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";

const downloadableResources = [
  {
    title: "Annual Report 2024-25",
    description: "Comprehensive overview of MSC MPSTME activities, achievements, and future plans.",
    type: "PDF",
    size: "2.5 MB",
    icon: FileText,
    fileName: "MSC_Annual_Report_2024-25.pdf",
    featured: true,
  },
  {
    title: "Equinox 2.0 Report",
    description: "Detailed report of our Generative AI Symposium event and outcomes.",
    type: "PDF",
    size: "2.1 MB",
    icon: FileText,
    fileName: "Equinox_2.0_Report.pdf",
    featured: true,
  },
  {
    title: "Memotron 2025 Proposal",
    description: "Proposal for Memotron 2025 - Freshers' induction event featuring Generative AI, ethical tech practices, and Microsoft tools.",
    type: "PDF",
    size: "1.9 MB",
    icon: FileText,
    fileName: "Memotron_2025_Proposal.pdf",
    featured: true,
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

export default function Resources() {
  const handleDownload = (fileName: string) => {
    // Files should be uploaded to: public/resources/
    const fileUrl = `/resources/${fileName}`;
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Learning <span className="gradient-text">Resources</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground-muted max-w-2xl mx-auto">
              Access our comprehensive collection of resources to accelerate your learning and development journey.
            </p>
          </div>
        </div>
      </section>

      {/* Downloadable Resources */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Downloadable Resources
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Download official documents, reports, and guides from MSC MPSTME.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto">
            {downloadableResources.map((resource, index) => (
              <Card 
                key={index} 
                className={`bg-gradient-card border-card-border card-hover animate-scale-in ${
                  resource.featured ? 'ring-2 ring-primary/20' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <resource.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-foreground">{resource.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {resource.type}
                          </Badge>
                          <span className="text-xs text-foreground-muted">{resource.size}</span>
                          {resource.featured && (
                            <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30 text-xs">
                              Featured
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm mb-4">{resource.description}</p>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleDownload(resource.fileName)}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download {resource.type}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="py-16 sm:py-24 bg-background-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              External Resources
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground-muted">
              Explore Microsoft's ecosystem of tools, platforms, and learning resources.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {externalResources.map((resource, index) => (
              <Card 
                key={index} 
                className="bg-gradient-card border-card-border card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`h-4 w-4 rounded-full bg-gradient-to-r ${resource.color}`} />
                    <Badge variant="outline" className="text-xs">
                      {resource.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-foreground">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground-muted text-sm mb-4">{resource.description}</p>
                  <Button variant="outline" className="w-full" asChild>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      Visit Resource
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}