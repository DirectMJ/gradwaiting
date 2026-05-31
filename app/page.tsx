import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import ReadinessScore from "@/components/dashboard/readiness-score";
import MetricCard from "@/components/dashboard/metric-card";
import CareerJourney from "@/components/dashboard/career-journey";
import ApplicationPipeline from "@/components/dashboard/application-pipeline";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentActivity from "@/components/dashboard/recent-activity";

export default function HomePage() {
  return (
    <main className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 overflow-auto p-8">
        <Header />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ReadinessScore />
          </div>

          <div className="grid gap-4">
            <MetricCard title="Resume Strength" value="82%" />

            <MetricCard title="Skill Match" value="71%" />

            <MetricCard title="Application Momentum" value="65%" />

            <MetricCard title="Profile Completion" value="100%" />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <CareerJourney />
          <ApplicationPipeline />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <RecentActivity />
          <QuickActions />
        </div>
      </div>
    </main>
  );
}
