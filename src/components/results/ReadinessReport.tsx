import { Card, CardContent } from "@/components/ui/card";

interface ReadinessReportProps {
  score: number;
  evidenceUsed: string[];
  strengths: string[];
  weaknesses: string[];
}

const ReadinessReport = ({
  score,
  evidenceUsed,
  strengths,
  weaknesses,
}: ReadinessReportProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-score-high";
    if (score >= 50) return "text-score-medium";
    return "text-score-low";
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 70) return "bg-score-high";
    if (score >= 50) return "bg-score-medium";
    return "bg-score-low";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "High Readiness";
    if (score >= 60) return "Moderate Readiness";
    if (score >= 40) return "Developing";
    return "Early Stage";
  };

  return (
    <div className="space-y-5">
      {/* Score Display */}
      <div className="card-elevated p-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Readiness Score
          </p>
          <div className={`text-7xl font-semibold ${getScoreColor(score)} font-mono tracking-tight`}>
            {score}
          </div>
          <p className="text-sm font-medium text-muted-foreground mt-2">
            {getScoreLabel(score)}
          </p>
          
          {/* Score Bar */}
          <div className="mt-8 max-w-xs mx-auto">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${getScoreBarColor(score)} transition-all duration-500 rounded-full`}
                style={{ width: `${score}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-medium text-muted-foreground">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mt-6 max-w-sm mx-auto leading-relaxed">
            Derived from resume content analysis and project evidence evaluation
          </p>
        </div>
      </div>

      {/* Evidence Used */}
      <div className="card-elevated overflow-hidden">
        <div className="px-5 py-4 border-b border-border bg-muted/30">
          <h3 className="section-header mb-0">Evidence Used</h3>
        </div>
        <div className="p-5">
          <ul className="evidence-list">
            {evidenceUsed.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Strengths */}
        <div className="card-elevated overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-success-muted/50">
            <h3 className="section-header mb-0 text-success">Strengths</h3>
          </div>
          <div className="p-5">
            <ul className="evidence-list">
              {strengths.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Weaknesses */}
        <div className="card-elevated overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-destructive/5">
            <h3 className="section-header mb-0 text-destructive">Weaknesses</h3>
          </div>
          <div className="p-5">
            <ul className="evidence-list">
              {weaknesses.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadinessReport;
