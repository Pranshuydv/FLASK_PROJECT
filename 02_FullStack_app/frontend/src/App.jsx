import { useEffect, useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [message, setMessage] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("http://127.0.0.1:5000/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ADD TODO
  const addTodo = async () => {
    const res = await fetch("http://127.0.0.1:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: todo }),
    });

    const data = await res.json();
    setMessage(data.message);

    if (res.ok) {
      setTodo("");
      fetchTodos();
    }

    setTimeout(() => setMessage(""), 2000);
  };

  // DELETE TODO
  const deleteTodo = async (id) => {
    const res = await fetch(`http://127.0.0.1:5000/todos/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    setMessage(data.message);

    fetchTodos();
    setTimeout(() => setMessage(""), 2000);
  };

  // START EDIT
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.title);
  };

  // UPDATE TODO
  const updateTodo = async () => {
    const res = await fetch(`http://127.0.0.1:5000/todos/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editingText }),
    });

    const data = await res.json();
    setMessage(data.message);

    setEditingId(null);
    setEditingText("");
    fetchTodos();
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">

        {message && (
          <p className="bg-green-100 text-green-700 p-2 mb-3 rounded text-center">
            {message}
          </p>
        )}

        <h1 className="text-2xl font-bold mb-4 text-center">Todo App</h1>

        <div className="flex gap-2 mb-4">
          <input
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="border p-2 flex-1 rounded"
            placeholder="Enter todo"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <ul>
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center mb-2 bg-gray-100 p-2 rounded"
            >
              {editingId === t.id ? (
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="border p-1 flex-1 mr-2 rounded"
                />
              ) : (
                <span>{t.title}</span>
              )}

              <div className="flex gap-2">
                {editingId === t.id ? (
                  <button
                    onClick={updateTodo}
                    className="text-green-600 font-semibold"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(t)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTodo(t.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
