import UploadResume from "@/components/resume-analyzer/upload-resume";
import ResumeScore from "@/components/resume-analyzer/resume-score";
import Strengths from "@/components/resume-analyzer/strengths";
import Improvements from "@/components/resume-analyzer/improvements";
import Recommendations from "@/components/resume-analyzer/recommendations";

export default function ResumeAnalyzerPage() {
  return (
    <div className="p-8 space-y-6">
      <UploadResume />

      <div className="grid gap-6 lg:grid-cols-3">
        <ResumeScore />

        <div className="lg:col-span-2">
          <Strengths />
        </div>
      </div>

      <Improvements />

      <Recommendations />
    </div>
  );
}
