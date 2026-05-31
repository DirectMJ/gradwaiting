import { Card, CardContent } from "@/components/ui/card";

export default function MissingSkills() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Missing Skills</h2>

        <ul className="space-y-2">
          <li>• TypeScript</li>
          <li>• Next.js</li>
          <li>• Testing</li>
          <li>• CI/CD</li>
        </ul>
      </CardContent>
    </Card>
  );
}
