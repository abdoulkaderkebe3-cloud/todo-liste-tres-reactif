import "./App.css";
import { useState } from "react";
import { nanoid } from "nanoid";
function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: nanoid(), texte: input, completed: false }]); //creer une copie des elements todos et ajouter la nouvelle
      setInput("");
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-600 to-red-600 flex items-center justify-center ">
      <div className="bg-white shadow-lg m-5 max-w-500 rounded-3xl p-16">
        <h1 className="font-bold text-center text-3xl text-gray-900">
          TODO LISTE 2026
        </h1>
        <div className="mb-4 flex gap-5">
          <input
            onChange={(e) => setInput(e.target.value)} //a chaque fois que tu tape on recupere la valeur
            value={input}
            className=" px-3 py-2 border border-gray-300 rounded-md mt-5"
            placeholder="ajouter vos objectifs"
            type="text"
          />
          <button
            onClick={addTodo}
            className="mt-5 bg-blue-500 text-white rounded-md px-2 active:rotate-6 py-2 hover:bg-blue-600 "
          >
            Ajouter
          </button>
        </div>
        <ul className="space-y-2">
          {
            //pour chaque element de la liste on creer un li
            //on utlise id de la liste comme cle
            todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center p-3 rounded-md bg-sky-100 border border-gray-200 "
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    setTodos(
                      todos.map((t) =>
                        t.id === todo.id ? { ...t, completed: !t.completed } : t
                      )
                    )
                  }
                  className=" text-blue-600 mr-2 h-5 w-5 "
                />
                <span
                  className={`  ${
                    todo.completed
                      ? "line-through text-gray-500"
                      : "text-gray-800"
                  }`}
                >
                  {todo.texte}
                </span>
                <button
                  className="bg-red-500 text-white rounded-md ml-auto hover:bg-red-700 active:rotate-45  py-2 px-2 "
                  onClick={() =>
                    setTodos(todos.filter((t) => t.id !== todo.id))
                  }
                >
                  supprimer
                </button>
              </li>
            ))
          }
        </ul>
      </div>
    </div>
  );
}

export default App;
