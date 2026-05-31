import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    title: "Resume uploaded",
    time: "2 hours ago",
  },
  {
    title: "Skill analysis completed",
    time: "Yesterday",
  },
  {
    title: "Application added",
    time: "2 days ago",
  },
  {
    title: "Profile updated",
    time: "3 days ago",
  },
];

export default function RecentActivity() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="mb-6 text-xl font-semibold">Recent Activity</h2>

        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.title}
              className="flex items-center justify-between"
            >
              <span>{activity.title}</span>

              <span className="text-sm text-muted-foreground">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
