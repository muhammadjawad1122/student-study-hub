import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({ title: "", content: "", subjectId: "" });
  const [editId, setEditId] = useState(null);

  const [filterSubjectId, setFilterSubjectId] = useState("all");

  const fetchNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data.data);
  };

  const fetchSubjects = async () => {
    const res = await api.get("/subjects");
    setSubjects(res.data.data);
  };

  useEffect(() => {
    fetchSubjects();
    fetchNotes();
  }, []);

  const displayedNotes = useMemo(() => {
    if (filterSubjectId === "all") return notes;

    return notes.filter((n) => {
      const id = typeof n.subjectId === "object" ? n.subjectId?._id : n.subjectId;
      return id === filterSubjectId;
    });
  }, [notes, filterSubjectId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      content: form.content,
      subjectId: form.subjectId || null,
    };

    try {
      if (editId) {
        await api.put(`/notes/${editId}`, payload);
        setEditId(null);
      } else {
        await api.post("/notes", payload);
      }

      setForm({ title: "", content: "", subjectId: "" });
      fetchNotes();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (note) => {
    setEditId(note._id);

    const subjectId =
      typeof note.subjectId === "object" ? note.subjectId?._id || "" : note.subjectId || "";

    setForm({
      title: note.title,
      content: note.content,
      subjectId,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ title: "", content: "", subjectId: "" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this note?")) return;
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Notes</h1>
        <p className="text-slate-600 text-sm">
          Save your study notes and organize them by subject.
        </p>
      </div>

      {/* Filter */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="font-semibold text-slate-900">Filter</div>

        <select
          className="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
          value={filterSubjectId}
          onChange={(e) => setFilterSubjectId(e.target.value)}
        >
          <option value="all">All Notes</option>
          {subjects.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-900">
            {editId ? "Edit Note" : "Add Note"}
          </h2>

          {editId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg text-sm font-medium transition"
            >
              Cancel
            </button>
          )}
        </div>

        <select
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.subjectId}
          onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
        >
          <option value="">No Subject</option>
          {subjects.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Note title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <textarea
          className="border border-slate-300 rounded-lg px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Write your note here..."
          rows={4}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition w-full">
          {editId ? "Update Note" : "Add Note"}
        </button>
      </form>

      {/* Notes List */}
      <div className="space-y-3">
        {displayedNotes.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 text-slate-600 text-sm">
            No notes found.
          </div>
        ) : (
          displayedNotes.map((n) => (
            <div key={n._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{n.title}</h3>

                  {n.subjectId?.name && (
                    <span className="inline-block mt-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                      {n.subjectId.name}
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => startEdit(n)}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(n._id)}
                    className="text-rose-600 hover:text-rose-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <p className="text-slate-700 mt-3 whitespace-pre-wrap">{n.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}