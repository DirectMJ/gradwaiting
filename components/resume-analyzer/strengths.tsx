import { Card, CardContent } from "@/components/ui/card";

export default function Strengths() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Strengths</h2>

        <ul className="space-y-3">
          <li>✓ Clear formatting</li>
          <li>✓ Relevant skills section</li>
          <li>✓ Experience section included</li>
          <li>✓ Easy to scan</li>
        </ul>
      </CardContent>
    </Card>
  );
}
