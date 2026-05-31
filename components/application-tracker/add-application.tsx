import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AddApplication() {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <h2 className="text-xl font-semibold">Add Application</h2>

          <p className="text-muted-foreground">Track a new job application.</p>
        </div>

        <Button>Add Application</Button>
      </CardContent>
    </Card>
  );
}
