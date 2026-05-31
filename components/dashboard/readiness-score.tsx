import { Card, CardContent } from "@/components/ui/card";

export default function ReadinessScore() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold">Career Readiness Score</h2>

        <div className="mt-6">
          <p className="mt-4 text-5xl font-bold">78%</p>
          <p className="text-muted-foreground mt-2">
            You're closer to your first job.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
