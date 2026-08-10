import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setError("");
        setLoading(true);

        const [statsRes, notesRes, tasksRes] = await Promise.all([
          api.get("/dashboard/stats"),
          api.get("/notes"),
          api.get("/tasks"),
        ]);

        setStats(statsRes.data.data);
        setNotes(notesRes.data.data);
        setTasks(tasksRes.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const progress = useMemo(() => {
    const total = stats?.totalTasks || 0;
    const completed = stats?.completedTasks || 0;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percent };
  }, [stats]);

  const upcomingTasks = useMemo(() => {
    return tasks
      .filter((t) => !t.completed && t.dueDate)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 5);
  }, [tasks]);

  const recentNotes = useMemo(() => {
    return [...notes]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [notes]);

  const isOverdue = (task) => {
    if (!task.dueDate) return false;
    if (task.completed) return false;
    const due = new Date(task.dueDate);
    const now = new Date();
    due.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    return due < now;
  };

  if (loading) return <div className="p-6">Loading dashboard...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!stats) return <div className="p-6">No data</div>;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">Total Subjects</p>
          <p className="text-2xl font-bold text-slate-900">{stats.totalSubjects}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">Total Notes</p>
          <p className="text-2xl font-bold text-slate-900">{stats.totalNotes}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">Pending Tasks</p>
          <p className="text-2xl font-bold text-orange-600">{stats.pendingTasks}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm">Completed Tasks</p>
          <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-2">
          <p className="font-semibold text-slate-900">Task Progress</p>
          <p className="text-sm text-slate-600">
            {progress.completed}/{progress.total} ({progress.percent}%)
          </p>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div className="bg-green-500 h-3" style={{ width: `${progress.percent}%` }} />
        </div>
      </div>

      {/* Quick Buttons */}
      <div className="flex flex-wrap gap-3">
        <Link
          to="/subjects"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Manage Subjects
        </Link>
        <Link
          to="/notes"
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Manage Notes
        </Link>
        <Link
          to="/tasks"
          className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition"
        >
          Manage Tasks
        </Link>
      </div>

      {/* Upcoming + Recent */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upcoming Tasks */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-lg text-slate-900">Upcoming Tasks</h2>
            <Link to="/tasks" className="text-indigo-600 text-sm underline">
              View all
            </Link>
          </div>

          {upcomingTasks.length === 0 ? (
            <p className="text-slate-500 text-sm">No upcoming tasks with due dates.</p>
          ) : (
            <div className="space-y-2">
              {upcomingTasks.map((t) => {
                const overdue = isOverdue(t);
                return (
                  <div
                    key={t._id}
                    className={`border rounded-lg p-2 ${
                      overdue ? "border-rose-300 bg-rose-50" : "border-slate-200"
                    }`}
                  >
                    <p className="font-medium text-slate-900">{t.title}</p>
                    <p className={`text-xs ${overdue ? "text-rose-700" : "text-slate-500"}`}>
                      Due: {new Date(t.dueDate).toLocaleDateString()} {overdue ? "(Overdue)" : ""}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Notes */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-lg text-slate-900">Recent Notes</h2>
            <Link to="/notes" className="text-indigo-600 text-sm underline">
              View all
            </Link>
          </div>

          {recentNotes.length === 0 ? (
            <p className="text-slate-500 text-sm">No notes yet.</p>
          ) : (
            <div className="space-y-2">
              {recentNotes.map((n) => (
                <div key={n._id} className="border border-slate-200 rounded-lg p-2">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-medium text-slate-900">{n.title}</p>

                    {n.subjectId?.name && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">
                        {n.subjectId.name}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}