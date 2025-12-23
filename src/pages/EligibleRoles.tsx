import { Button } from "@/components/ui/button";
import { ArrowLeft, Briefcase, Code2, Database, Server, Cloud, Terminal, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import RoleCard, { FitLevel } from "@/components/results/RoleCard";
import { Info } from "lucide-react";

interface TechStack {
  name: string;
  icon: React.ElementType;
}

interface Role {
  roleName: string;
  fitLevel: FitLevel;
  justification: string;
  whatsMissing?: string;
  techStack: TechStack[];
  requiredExperience: string;
  keyResponsibilities: string[];
}

const mockRoles: Role[] = [
  {
    roleName: "Junior Backend Engineer",
    fitLevel: "strong",
    justification: "Resume demonstrates foundational backend skills with consistent development activity.",
    techStack: [
      { name: "Node.js", icon: Server },
      { name: "PostgreSQL", icon: Database },
      { name: "REST APIs", icon: Code2 },
      { name: "Git", icon: Terminal },
    ],
    requiredExperience: "0-2 years",
    keyResponsibilities: [
      "Develop and maintain backend services",
      "Write unit and integration tests",
      "Collaborate with frontend engineers",
      "Participate in code reviews",
    ],
  },
  {
    roleName: "Backend Engineer",
    fitLevel: "potential",
    justification: "Core skills present but lacks evidence of system design experience.",
    whatsMissing: "Distributed systems and scaling experience required.",
    techStack: [
      { name: "Node.js / Python", icon: Server },
      { name: "PostgreSQL / MongoDB", icon: Database },
      { name: "Redis", icon: Layers },
      { name: "Docker", icon: Cloud },
      { name: "AWS / GCP", icon: Cloud },
    ],
    requiredExperience: "2-4 years",
    keyResponsibilities: [
      "Design and implement scalable APIs",
      "Optimize database performance",
      "Implement caching strategies",
      "Set up monitoring and alerting",
    ],
  },
  {
    roleName: "API Developer",
    fitLevel: "strong",
    justification: "Clear evidence of REST API development across multiple projects.",
    techStack: [
      { name: "REST / GraphQL", icon: Code2 },
      { name: "OpenAPI / Swagger", icon: Terminal },
      { name: "Node.js", icon: Server },
      { name: "Authentication", icon: Layers },
    ],
    requiredExperience: "1-3 years",
    keyResponsibilities: [
      "Design and document APIs",
      "Implement authentication flows",
      "Ensure API versioning and backwards compatibility",
      "Write comprehensive API documentation",
    ],
  },
  {
    roleName: "Senior Backend Engineer",
    fitLevel: "not-recommended",
    justification: "Insufficient evidence of technical leadership and architecture ownership.",
    whatsMissing: "Requires demonstrated experience leading technical decisions and mentoring.",
    techStack: [
      { name: "Microservices", icon: Layers },
      { name: "Kafka / RabbitMQ", icon: Server },
      { name: "Kubernetes", icon: Cloud },
      { name: "System Design", icon: Code2 },
      { name: "IaC (Terraform)", icon: Terminal },
    ],
    requiredExperience: "5+ years",
    keyResponsibilities: [
      "Lead technical architecture decisions",
      "Mentor junior engineers",
      "Design distributed systems",
      "Own critical production services",
    ],
  },
  {
    roleName: "Platform Engineer",
    fitLevel: "potential",
    justification: "Docker experience present but infrastructure automation skills underdeveloped.",
    whatsMissing: "Kubernetes, Terraform, and cloud platform expertise needed.",
    techStack: [
      { name: "Kubernetes", icon: Cloud },
      { name: "Terraform", icon: Terminal },
      { name: "CI/CD", icon: Layers },
      { name: "AWS / GCP / Azure", icon: Cloud },
      { name: "Monitoring", icon: Server },
    ],
    requiredExperience: "3-5 years",
    keyResponsibilities: [
      "Build and maintain infrastructure",
      "Implement CI/CD pipelines",
      "Manage cloud resources",
      "Ensure platform reliability",
    ],
  },
];

const EligibleRoles = () => {
  const navigate = useNavigate();

  const strongFit = mockRoles.filter((r) => r.fitLevel === "strong");
  const potentialFit = mockRoles.filter((r) => r.fitLevel === "potential");
  const notRecommended = mockRoles.filter((r) => r.fitLevel === "not-recommended");

  const RoleWithTechStack = ({ role }: { role: Role }) => (
    <div className="card-elevated overflow-hidden">
      <RoleCard
        roleName={role.roleName}
        fitLevel={role.fitLevel}
        justification={role.justification}
        whatsMissing={role.whatsMissing}
      />
      
      {/* Tech Stack Section */}
      <div className="px-5 pb-5 pt-0 border-t border-border bg-muted/20">
        <div className="pt-4">
          <h5 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Required Tech Stack
          </h5>
          <div className="flex flex-wrap gap-2">
            {role.techStack.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-background border border-border rounded-md text-xs text-foreground"
              >
                <tech.icon className="w-3.5 h-3.5 text-muted-foreground" />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience & Responsibilities */}
        <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h5 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Experience Required
            </h5>
            <p className="text-sm font-medium text-foreground">{role.requiredExperience}</p>
          </div>
          <div>
            <h5 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Key Responsibilities
            </h5>
            <ul className="text-xs text-muted-foreground space-y-1">
              {role.keyResponsibilities.slice(0, 3).map((resp, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-primary mt-1">•</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container-wide">
        {/* Header */}
        <header className="page-header">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/results")}
            className="mb-4 -ml-3 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Results
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Eligible Roles
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Role eligibility with required tech stack
              </p>
            </div>
          </div>
        </header>

        {/* Disclaimer */}
        <div className="flex items-start gap-3 text-xs text-muted-foreground bg-muted/50 border border-border p-4 rounded-lg mb-6">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Role eligibility is determined by matching resume evidence against role
            requirements. Tech stack requirements reflect industry standards for each position.
          </p>
        </div>

        {/* Role Sections */}
        <div className="space-y-8">
          {/* Strong Fit */}
          {strongFit.length > 0 && (
            <section>
              <h2 className="section-header flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success" />
                Strong Fit ({strongFit.length})
              </h2>
              <div className="space-y-4">
                {strongFit.map((role, index) => (
                  <RoleWithTechStack key={index} role={role} />
                ))}
              </div>
            </section>
          )}

          {/* Potential Fit */}
          {potentialFit.length > 0 && (
            <section>
              <h2 className="section-header flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-warning" />
                Potential Fit ({potentialFit.length})
              </h2>
              <div className="space-y-4">
                {potentialFit.map((role, index) => (
                  <RoleWithTechStack key={index} role={role} />
                ))}
              </div>
            </section>
          )}

          {/* Not Recommended */}
          {notRecommended.length > 0 && (
            <section>
              <h2 className="section-header flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neutral" />
                Not Recommended ({notRecommended.length})
              </h2>
              <div className="space-y-4">
                {notRecommended.map((role, index) => (
                  <RoleWithTechStack key={index} role={role} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            Tech stack requirements are based on industry standards and may vary by company.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default EligibleRoles;