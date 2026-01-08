import { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // FETCH NOTES
  const fetchNotes = async () => {
    const res = await fetch("http://127.0.0.1:5000/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ADD NOTE
  const addNote = async () => {
    if (!title || !content) {
      setMessage("Title & content required");
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    const res = await fetch("http://127.0.0.1:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    const data = await res.json();
    setMessage(data.message);
    setTitle("");
    setContent("");
    fetchNotes();
    setTimeout(() => setMessage(""), 2000);
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    const res = await fetch(`http://127.0.0.1:5000/notes/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    setMessage(data.message);
    fetchNotes();
    setTimeout(() => setMessage(""), 2000);
  };

  // EDIT NOTE
  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
    setIsEditing(true);
  };

  // UPDATE NOTE
  const updateNote = async () => {
    await fetch(`http://127.0.0.1:5000/notes/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    setIsEditing(false);
    setEditId(null);
    setMessage("Note updated successfully");
    fetchNotes();
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

        {message && (
          <p className="bg-green-100 text-green-700 p-2 mb-3 text-center rounded">
            {message}
          </p>
        )}

        <h1 className="text-2xl font-bold mb-4 text-center">Notes App</h1>

        <input
          className="border p-2 w-full mb-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2 rounded"
          placeholder="Write note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          onClick={isEditing ? updateNote : addNote}
          className={`${isEditing ? "bg-green-500" : "bg-blue-500"} 
          text-white px-4 py-2 rounded w-full`}
        >
          {isEditing ? "Update Note" : "Add Note"}
        </button>

        {isEditing && (
          <button
            onClick={() => {
              setIsEditing(false);
              setTitle("");
              setContent("");
            }}
            className="mt-2 text-sm text-gray-500 w-full"
          >
            Cancel Edit
          </button>
        )}

        <div className="mt-6">
          {notes.map((n) => (
            <div key={n.id} className="bg-gray-100 p-3 mb-2 rounded">
              <h3 className="font-bold">{n.title}</h3>
              <p className="text-sm">{n.content}</p>

              <div className="flex gap-4 mt-2">
                <button
                  onClick={() => editNote(n)}
                  className="text-blue-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(n.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;
