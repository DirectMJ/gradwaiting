import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { title: "Applied", value: "12" },
  { title: "Interview", value: "3" },
  { title: "Offers", value: "1" },
  { title: "Rejected", value: "8" },
];

export default function ApplicationStats() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">{stat.title}</p>

            <h2 className="mt-2 text-4xl font-bold">{stat.value}</h2>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
