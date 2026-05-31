import { Card, CardContent } from "@/components/ui/card";

const journeySteps = [
  {
    title: "Resume Uploaded",
    completed: true,
  },
  {
    title: "Skills Analyzed",
    completed: true,
  },
  {
    title: "Applications Started",
    completed: true,
  },
  {
    title: "First Interview",
    completed: false,
  },
  {
    title: "Job Offer",
    completed: false,
  },
];

export default function CareerJourney() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="mb-6 text-xl font-semibold">Career Journey</h2>

        <div className="space-y-4">
          {journeySteps.map((step) => (
            <div key={step.title} className="flex items-center gap-3">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  step.completed
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {step.completed ? "✓" : "○"}
              </div>

              <span
                className={
                  step.completed ? "font-medium" : "text-muted-foreground"
                }
              >
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
