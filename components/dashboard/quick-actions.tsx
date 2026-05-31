import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuickActions() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="mb-6 text-xl font-semibold">Quick Actions</h2>

        <div className="flex flex-col gap-3">
          <Button>Upload Resume</Button>

          <Button variant="outline">Analyze Skills</Button>

          <Button variant="outline">Add Application</Button>
        </div>
      </CardContent>
    </Card>
  );
}
