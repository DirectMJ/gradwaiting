import ApplicationStats from "@/components/application-tracker/application-stats";
import AddApplication from "@/components/application-tracker/add-application";
import ApplicationTable from "@/components/application-tracker/application-table";
import RecentInterviews from "@/components/application-tracker/recent-interviews";

export default function ApplicationTrackerPage() {
  return (
    <main className="p-8 space-y-6 bg-slate-50 min-h-screen">
      <ApplicationStats />

      <AddApplication />

      <ApplicationTable />

      <RecentInterviews />
    </main>
  );
}
