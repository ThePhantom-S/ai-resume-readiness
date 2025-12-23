import RoleCard, { FitLevel } from "./RoleCard";
import { Info } from "lucide-react";

interface Role {
  roleName: string;
  fitLevel: FitLevel;
  justification: string;
  whatsMissing?: string;
}

interface EligibleRolesProps {
  roles: Role[];
}

const EligibleRoles = ({ roles }: EligibleRolesProps) => {
  const strongFit = roles.filter((r) => r.fitLevel === "strong");
  const potentialFit = roles.filter((r) => r.fitLevel === "potential");
  const notRecommended = roles.filter((r) => r.fitLevel === "not-recommended");

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="flex items-start gap-3 text-xs text-muted-foreground bg-muted/50 border border-border p-4 rounded-lg">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Role eligibility is determined by matching resume evidence against role
          requirements. Results reflect current readiness based on submitted materials only.
        </p>
      </div>

      {/* Strong Fit Roles */}
      {strongFit.length > 0 && (
        <div className="space-y-3">
          <h3 className="section-header">Strong Fit ({strongFit.length})</h3>
          <div className="space-y-3">
            {strongFit.map((role, index) => (
              <RoleCard key={index} {...role} />
            ))}
          </div>
        </div>
      )}

      {/* Potential Fit Roles */}
      {potentialFit.length > 0 && (
        <div className="space-y-3">
          <h3 className="section-header">Potential Fit ({potentialFit.length})</h3>
          <div className="space-y-3">
            {potentialFit.map((role, index) => (
              <RoleCard key={index} {...role} />
            ))}
          </div>
        </div>
      )}

      {/* Not Recommended Roles */}
      {notRecommended.length > 0 && (
        <div className="space-y-3">
          <h3 className="section-header">Not Recommended ({notRecommended.length})</h3>
          <div className="space-y-3">
            {notRecommended.map((role, index) => (
              <RoleCard key={index} {...role} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EligibleRoles;
