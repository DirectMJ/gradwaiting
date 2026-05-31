import { Card, CardContent } from "@/components/ui/card";

export default function CurrentSkills() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Current Skills</h2>

        <ul className="space-y-2">
          <li>✓ HTML</li>
          <li>✓ CSS</li>
          <li>✓ JavaScript</li>
          <li>✓ React</li>
        </ul>
      </CardContent>
    </Card>
  );
}
