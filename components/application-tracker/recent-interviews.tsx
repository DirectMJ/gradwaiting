import { Card, CardContent } from "@/components/ui/card";

export default function RecentInterviews() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="mb-6 text-xl font-semibold">Upcoming Interviews</h2>

        <div className="space-y-4">
          <div>
            <p className="font-medium">Google</p>

            <p className="text-sm text-muted-foreground">
              Frontend Developer • June 5
            </p>
          </div>

          <div>
            <p className="font-medium">Microsoft</p>

            <p className="text-sm text-muted-foreground">
              Software Engineer • June 10
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
