import TargetRole from "@/components/skill-gap-analyzer/target-role";
import SkillReadinessScore from "@/components/skill-gap-analyzer/readiness-score";
import CurrentSkills from "@/components/skill-gap-analyzer/current-skills";
import MissingSkills from "@/components/skill-gap-analyzer/missing-skills";
import LearningRoadmap from "@/components/skill-gap-analyzer/learning-roadmap";

export default function SkillGapAnalyzerPage() {
  return (
    <main className="p-8 space-y-6 bg-slate-50 min-h-screen">
      <TargetRole />

      <div className="grid gap-6 lg:grid-cols-3">
        <SkillReadinessScore />

        <div className="lg:col-span-2">
          <MissingSkills />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CurrentSkills />
        <LearningRoadmap />
      </div>
    </main>
  );
}
