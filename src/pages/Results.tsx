import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReadinessReport from "@/components/results/ReadinessReport";
import SkillGaps from "@/components/results/SkillGaps";
import EligibleRoles from "@/components/results/EligibleRoles";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ClipboardList, Target, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockData = {
  readiness: {
    score: 67,
    evidenceUsed: [
      "Resume document (3 pages, parsed 2024-01-15)",
      "GitHub profile: 47 public repositories analyzed",
      "Contribution history: 234 commits in past 12 months",
    ],
    strengths: [
      "Demonstrated experience with REST API development",
      "Evidence of database design in multiple projects",
      "Consistent commit history indicating sustained development activity",
      "Experience with containerization (Docker) in production environments",
    ],
    weaknesses: [
      "No evidence of system design at scale",
      "Limited exposure to message queue architectures",
      "Test coverage metrics not demonstrated",
      "No observable experience with CI/CD pipeline configuration",
    ],
  },
  skillGaps: {
    missingCoreSkills: [
      "Distributed systems fundamentals",
      "Message broker implementation (Kafka, RabbitMQ)",
      "Performance optimization techniques",
      "Load balancing and horizontal scaling",
    ],
    practicalGaps: [
      "No evidence of handling concurrent requests at scale",
      "Missing implementation of caching strategies",
      "Absence of monitoring and observability setup",
      "No demonstrated experience with infrastructure as code",
    ],
    roadmap: {
      thirtyDays: {
        title: "Foundation",
        items: [
          "Complete distributed systems course",
          "Implement basic message queue",
          "Set up monitoring stack",
        ],
      },
      sixtyDays: {
        title: "Application",
        items: [
          "Build scalable API project",
          "Implement caching layer",
          "Configure CI/CD pipeline",
        ],
      },
      ninetyDays: {
        title: "Demonstration",
        items: [
          "Load test and optimize",
          "Document architecture decisions",
          "Deploy with IaC",
        ],
      },
    },
  },
  eligibleRoles: [
    {
      roleName: "Junior Backend Engineer",
      fitLevel: "strong" as const,
      justification:
        "Resume demonstrates foundational backend skills with consistent development activity.",
    },
    {
      roleName: "Backend Engineer",
      fitLevel: "potential" as const,
      justification:
        "Core skills present but lacks evidence of system design experience.",
      whatsMissing: "Distributed systems and scaling experience required.",
    },
    {
      roleName: "API Developer",
      fitLevel: "strong" as const,
      justification:
        "Clear evidence of REST API development across multiple projects.",
    },
    {
      roleName: "Senior Backend Engineer",
      fitLevel: "not-recommended" as const,
      justification:
        "Insufficient evidence of technical leadership and architecture ownership.",
      whatsMissing:
        "Requires demonstrated experience leading technical decisions and mentoring.",
    },
    {
      roleName: "Platform Engineer",
      fitLevel: "potential" as const,
      justification:
        "Docker experience present but infrastructure automation skills underdeveloped.",
      whatsMissing: "Kubernetes, Terraform, and cloud platform expertise needed.",
    },
  ],
};

const Results = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container-wide">
        {/* Header */}
        <header className="page-header">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/upload")}
            className="mb-4 -ml-3 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Upload
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Evaluation Results
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Target Role: Backend Engineer
              </p>
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground">Evaluated on</p>
              <p className="text-sm font-medium text-foreground">
                {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </header>

        {/* Tabbed Content */}
        <Tabs defaultValue="readiness" className="w-full">
          <TabsList className="w-full justify-start bg-muted/50 border border-border rounded-lg p-1 h-auto mb-6">
            <TabsTrigger
              value="readiness"
              className="flex items-center gap-2 rounded-md px-4 py-2.5 text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
            >
              <ClipboardList className="w-4 h-4" />
              <span className="hidden sm:inline">Readiness Report</span>
              <span className="sm:hidden">Report</span>
            </TabsTrigger>
            <TabsTrigger
              value="gaps"
              className="flex items-center gap-2 rounded-md px-4 py-2.5 text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
            >
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Skill Gaps</span>
              <span className="sm:hidden">Gaps</span>
            </TabsTrigger>
            <TabsTrigger
              value="roles"
              className="flex items-center gap-2 rounded-md px-4 py-2.5 text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm data-[state=active]:text-foreground"
              onClick={() => navigate("/eligible-roles")}
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Eligible Roles</span>
              <span className="sm:hidden">Roles</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="readiness" className="mt-0">
            <ReadinessReport {...mockData.readiness} />
          </TabsContent>

          <TabsContent value="gaps" className="mt-0">
            <SkillGaps {...mockData.skillGaps} />
          </TabsContent>

          <TabsContent value="roles" className="mt-0">
            <EligibleRoles roles={mockData.eligibleRoles} />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            Results are based on submitted materials only and reflect current readiness at time of evaluation.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Results;
