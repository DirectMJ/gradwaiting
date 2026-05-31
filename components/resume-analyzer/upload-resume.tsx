import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function UploadResume() {
  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold mb-2">Resume Analyzer</h2>

        <p className="text-muted-foreground mb-6">
          Upload your resume and receive AI-powered feedback.
        </p>

        <div className="border-2 border-dashed rounded-lg p-12 text-center">
          <p className="font-medium">Drag & Drop Resume Here</p>

          <p className="text-sm text-muted-foreground mt-2">PDF or DOCX</p>

          <Button className="mt-6">Upload Resume</Button>
        </div>
      </CardContent>
    </Card>
  );
}
