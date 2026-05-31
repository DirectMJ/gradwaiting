import { Card, CardContent } from "@/components/ui/card";

export default function ResumeScore() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Resume Score</h2>

        <div className="text-6xl font-bold">82%</div>

        <p className="text-muted-foreground mt-3">
          Strong foundation with room for improvement.
        </p>
      </CardContent>
    </Card>
  );
}
