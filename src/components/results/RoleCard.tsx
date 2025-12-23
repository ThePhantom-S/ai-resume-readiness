import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";

export type FitLevel = "strong" | "potential" | "not-recommended";

interface RoleCardProps {
  roleName: string;
  fitLevel: FitLevel;
  justification: string;
  whatsMissing?: string;
}

const RoleCard = ({
  roleName,
  fitLevel,
  justification,
  whatsMissing,
}: RoleCardProps) => {
  const getFitConfig = (level: FitLevel) => {
    switch (level) {
      case "strong":
        return {
          label: "Strong Fit",
          bgClass: "bg-success-muted border-success-border",
          badgeClass: "bg-success text-success-foreground",
          icon: CheckCircle2,
          iconClass: "text-success",
        };
      case "potential":
        return {
          label: "Potential Fit",
          bgClass: "bg-warning-muted border-warning-border",
          badgeClass: "bg-warning text-warning-foreground",
          icon: AlertCircle,
          iconClass: "text-warning",
        };
      case "not-recommended":
        return {
          label: "Not Recommended",
          bgClass: "bg-neutral-muted border-neutral-border",
          badgeClass: "bg-neutral text-neutral-foreground",
          icon: XCircle,
          iconClass: "text-neutral",
        };
    }
  };

  const config = getFitConfig(fitLevel);
  const Icon = config.icon;

  return (
    <div className={`card-elevated overflow-hidden border ${config.bgClass}`}>
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className={`shrink-0 mt-0.5 ${config.iconClass}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-base font-medium text-foreground">
                {roleName}
              </h4>
              <div className={`px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider shrink-0 ${config.badgeClass}`}>
                {config.label}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              {justification}
            </p>
            {whatsMissing && fitLevel !== "strong" && (
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground/70">Gap:</span>{" "}
                  {whatsMissing}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleCard;
