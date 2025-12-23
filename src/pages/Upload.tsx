import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { Upload as UploadIcon, FileText, X, Github, Briefcase } from "lucide-react";

const Upload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [githubUrl, setGithubUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const targetRole = "Backend Engineer";

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleEvaluate = () => {
    if (file) {
      navigate("/results");
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container-narrow">
        {/* Page Header */}
        <header className="page-header">
          <h1 className="text-2xl font-semibold text-foreground">
            Placement Readiness Evaluation
          </h1>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Submit your resume and optional materials for role eligibility assessment
          </p>
        </header>

        <div className="space-y-5">
          {/* Target Role Display */}
          <div className="card-flat p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                  Target Role
                </p>
                <p className="text-base font-medium text-foreground">
                  {targetRole}
                </p>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground bg-background px-2.5 py-1 rounded border border-border">
                Read-only
              </div>
            </div>
          </div>

          {/* Resume Upload */}
          <div className="card-elevated overflow-hidden">
            <div className="px-5 py-4 border-b border-border bg-muted/30">
              <h2 className="text-sm font-medium text-foreground">
                Resume Upload
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                PDF format only. Maximum file size: 5MB.
              </p>
            </div>
            <div className="p-5">
              {!file ? (
                <div
                  className={`
                    border-2 border-dashed rounded-lg p-10
                    flex flex-col items-center justify-center
                    cursor-pointer transition-all duration-200
                    ${isDragging 
                      ? "border-primary bg-primary/5" 
                      : "border-border hover:border-muted-foreground/50 hover:bg-muted/30"
                    }
                  `}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                    <UploadIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-foreground font-medium">
                    Drop PDF here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Accepted format: .pdf
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) => {
                      const selected = e.target.files?.[0];
                      if (selected) handleFileSelect(selected);
                    }}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-success-muted border border-success-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {(file.size / 1024).toFixed(1)} KB — Ready for evaluation
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeFile}
                    className="p-2 hover:bg-background/50 rounded-lg transition-colors"
                    aria-label="Remove file"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* GitHub Profile (Optional) */}
          <div className="card-elevated overflow-hidden">
            <div className="px-5 py-4 border-b border-border bg-muted/30">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-medium text-foreground">
                  GitHub Profile
                </h2>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground bg-background px-2 py-0.5 rounded border border-border">
                  Optional
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Provides additional project evidence for evaluation
              </p>
            </div>
            <div className="p-5">
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Github className="w-4 h-4" />
                </div>
                <Input
                  id="github"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username"
                  className="input-enhanced pl-10"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <Button
              onClick={handleEvaluate}
              disabled={!file}
              className="w-full h-12 text-base font-medium shadow-md"
            >
              Evaluate
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Evaluation typically takes 30–60 seconds to complete
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
