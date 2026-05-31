import { Card, CardContent } from "@/components/ui/card";

export default function SkillReadinessScore() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Skill Readiness</h2>

        <div className="text-6xl font-bold">71%</div>

        <p className="mt-3 text-muted-foreground">
          You're close to matching this role.
        </p>
      </CardContent>
    </Card>
  );
}
