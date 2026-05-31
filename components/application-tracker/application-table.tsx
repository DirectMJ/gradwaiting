import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent } from "@/components/ui/card";

const applications = [
  {
    company: "Google",
    position: "Frontend Developer",
    status: "Interview",
    date: "May 25",
  },
  {
    company: "Microsoft",
    position: "Software Engineer",
    status: "Applied",
    date: "May 28",
  },
  {
    company: "Accenture",
    position: "Associate Developer",
    status: "Rejected",
    date: "May 15",
  },
];

export default function ApplicationTable() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="mb-6 text-xl font-semibold">Applications</h2>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Position</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {applications.map((app) => (
              <TableRow key={app.company}>
                <TableCell>{app.company}</TableCell>

                <TableCell>{app.position}</TableCell>

                <TableCell>{app.status}</TableCell>

                <TableCell>{app.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
