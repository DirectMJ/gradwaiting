export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white p-6">
      <h2 className="text-2xl font-bold">GradWaiting</h2>

      <nav className="mt-8 flex flex-col gap-4">
        <a href="#">Dashboard</a>
        <a href="#">Resume Analyzer</a>
        <a href="#">Skill Gap Analyzer</a>
        <a href="#">Applications</a>
        <a href="#">Profile</a>
      </nav>
    </aside>
  );
}
