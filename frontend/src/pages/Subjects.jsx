import { useEffect, useState } from "react";
import api from "../services/api";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");

  const fetchSubjects = async () => {
    const res = await api.get("/subjects");
    setSubjects(res.data.data);
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await api.post("/subjects", { name });
      setName("");
      fetchSubjects();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add subject");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this subject?")) return;
    await api.delete(`/subjects/${id}`);
    fetchSubjects();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Subjects</h1>
        <p className="text-slate-600 text-sm">
          Create and manage your study subjects.
        </p>
      </div>

      {/* Add Subject */}
      <form
        onSubmit={handleAdd}
        className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col md:flex-row gap-3"
      >
        <input
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="New subject name (e.g. DBMS, Programming)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Add Subject
        </button>
      </form>

      {/* List */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="p-4 border-b border-slate-200">
          <p className="font-semibold text-slate-900">
            Your Subjects ({subjects.length})
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {subjects.length === 0 ? (
            <div className="p-4 text-slate-600 text-sm">No subjects yet.</div>
          ) : (
            subjects.map((s) => (
              <div
                key={s._id}
                className="p-4 flex items-center justify-between"
              >
                <span className="font-medium text-slate-900">{s.name}</span>

                <button
                  onClick={() => handleDelete(s._id)}
                  className="text-rose-600 hover:text-rose-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}