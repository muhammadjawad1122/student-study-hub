import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState({ title: "", dueDate: "" });
  const [editTask, setEditTask] = useState(null);

  const [tab, setTab] = useState("all"); // all | pending | completed
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdDesc"); // createdDesc | dueAsc

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editTask) {
        await api.put(`/tasks/${editTask._id}`, {
          title: form.title,
          dueDate: form.dueDate || null,
          completed: editTask.completed,
        });
        setEditTask(null);
      } else {
        await api.post("/tasks", {
          title: form.title,
          dueDate: form.dueDate || null,
        });
      }

      setForm({ title: "", dueDate: "" });
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (task) => {
    setEditTask(task);
    setForm({
      title: task.title,
      dueDate: task.dueDate ? String(task.dueDate).slice(0, 10) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditTask(null);
    setForm({ title: "", dueDate: "" });
  };

  const toggleComplete = async (task) => {
    await api.put(`/tasks/${task._id}`, {
      title: task.title,
      dueDate: task.dueDate || null,
      completed: !task.completed,
    });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const isOverdue = (task) => {
    if (!task.dueDate) return false;
    if (task.completed) return false;
    const due = new Date(task.dueDate);
    const now = new Date();
    due.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    return due < now;
  };

  const counts = useMemo(() => {
    const pending = tasks.filter((t) => !t.completed).length;
    const completed = tasks.filter((t) => t.completed).length;
    return { pending, completed, total: tasks.length };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let list = [...tasks];

    if (tab === "pending") list = list.filter((t) => !t.completed);
    if (tab === "completed") list = list.filter((t) => t.completed);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((t) => t.title.toLowerCase().includes(q));
    }

    if (sort === "dueAsc") {
      list.sort((a, b) => {
        const ad = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        const bd = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
        return ad - bd;
      });
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [tasks, tab, search, sort]);

  const tabBtn = (active) =>
    `px-3 py-2 rounded-lg text-sm font-medium border transition ${
      active ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
        <p className="text-slate-600 text-sm">
          Track assignments, due dates, and completion status.
        </p>
      </div>

      {/* Tabs + Search + Sort */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={tabBtn(tab === "all")} onClick={() => setTab("all")}>
            All ({counts.total})
          </button>
          <button type="button" className={tabBtn(tab === "pending")} onClick={() => setTab("pending")}>
            Pending ({counts.pending})
          </button>
          <button type="button" className={tabBtn(tab === "completed")} onClick={() => setTab("completed")}>
            Completed ({counts.completed})
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="createdDesc">Sort: Newest</option>
            <option value="dueAsc">Sort: Due date</option>
          </select>
        </div>
      </div>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-900">
            {editTask ? "Edit Task" : "Add Task"}
          </h2>

          {editTask && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg text-sm font-medium transition"
            >
              Cancel
            </button>
          )}
        </div>

        <input
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <input
          type="date"
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition w-full">
          {editTask ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Tasks List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 text-slate-600 text-sm">
            No tasks found.
          </div>
        ) : (
          filteredTasks.map((t) => {
            const overdue = isOverdue(t);

            return (
              <div
                key={t._id}
                className={`bg-white border rounded-xl shadow-sm p-4 flex items-center justify-between gap-4 ${
                  overdue ? "border-rose-300" : "border-slate-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleComplete(t)}
                    className="mt-1"
                  />

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className={t.completed ? "line-through text-slate-400" : "font-medium text-slate-900"}>
                        {t.title}
                      </p>

                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          t.completed
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {t.completed ? "Completed" : "Pending"}
                      </span>

                      {overdue && (
                        <span className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">
                          Overdue
                        </span>
                      )}
                    </div>

                    {t.dueDate && (
                      <p className="text-xs text-slate-500 mt-1">
                        Due: {new Date(t.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(t)}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(t._id)}
                    className="text-rose-600 hover:text-rose-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}