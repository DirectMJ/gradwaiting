import { Card, CardContent } from "@/components/ui/card";

export default function TargetRole() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-2">Target Role</h2>

        <p className="text-muted-foreground mb-4">
          Analyze your skills against a target job.
        </p>

        <div className="rounded-lg border p-4">Frontend Developer</div>
      </CardContent>
    </Card>
  );
}
