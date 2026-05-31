import { Card, CardContent } from "@/components/ui/card";

export default function ApplicationPipeline() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-6">Application Pipeline</h2>

        <div className="space-y-4">
          <div className="flex justify-between">
            <span>Applied</span>
            <span className="font-bold">12</span>
          </div>

          <div className="flex justify-between">
            <span>Interview</span>
            <span className="font-bold">3</span>
          </div>

          <div className="flex justify-between">
            <span>Offer</span>
            <span className="font-bold">1</span>
          </div>

          <div className="flex justify-between">
            <span>Rejected</span>
            <span className="font-bold">8</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
