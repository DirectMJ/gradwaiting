import { Card, CardContent } from "@/components/ui/card";

export default function LearningRoadmap() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Learning Roadmap</h2>

        <ol className="space-y-3">
          <li>1. Learn TypeScript Fundamentals</li>
          <li>2. Build a Next.js Project</li>
          <li>3. Learn Unit Testing</li>
          <li>4. Deploy a Portfolio Project</li>
        </ol>
      </CardContent>
    </Card>
  );
}
