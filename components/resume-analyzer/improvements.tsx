import { Card, CardContent } from "@/components/ui/card";

export default function Improvements() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">Areas for Improvement</h2>

        <ul className="space-y-3">
          <li>• Add measurable achievements</li>

          <li>• Improve professional summary</li>

          <li>• Include more industry keywords</li>

          <li>• Add project accomplishments</li>
        </ul>
      </CardContent>
    </Card>
  );
}
