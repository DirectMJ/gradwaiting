import { Card, CardContent } from "@/components/ui/card";

export default function Recommendations() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Recommendations</h2>

        <div className="space-y-4">
          <p>
            Focus on adding measurable accomplishments using numbers and
            percentages.
          </p>

          <p>
            Strengthen your summary section to highlight your career goals and
            strengths.
          </p>

          <p>Tailor keywords to match your target job descriptions.</p>
        </div>
      </CardContent>
    </Card>
  );
}
