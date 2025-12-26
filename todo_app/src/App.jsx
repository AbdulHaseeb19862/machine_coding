import { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodoes] = useState([]);

  const handleSubmit = () => {
    if (!input.trim()) return;

    setTodoes((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        todo: input,
        completed: false,
      },
    ]);

    setInput("");
  };

  const handleCompleted = (id) => {
    setTodoes(
      todos.map((item) => {
        if (item.id === id) {
          return { ...item, completed: !item.completed };
        } else {
          return item;
        }
      })
    );
  };

  const handleDelete = (id) => {
    setTodoes(todos.filter((item) => item.id !== id));
  };
  return (
    <>
      <div className="w-full bg-gray-900 h-screen flex justify-center items-center ">
        <div className="w-full max-w-xl min-h-72 bg-gray-700 text-white flex flex-col gap-7 rounded-md  p-10">
          <div className="flex justify-center gap-6">
            <input
              type="text"
              className="w-full self-start p-2 bg-white text-gray-500 placeholder:text-gray-400 focus:outline-none rounded-md"
              placeholder="Enter Todo here"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <input
              type="submit"
              onClick={() => handleSubmit()}
              className="w-36 self-start bg-green-700 p-2 px-4 rounded-md cursor-pointer"
            />
          </div>
          <ol className="flex flex-col gap-3">
            {todos.map((t) => {
              return (
                <li key={t.id} className="flex items-center gap-8">
                  <div>
                    <input
                      type="checkbox"
                      className="cursor-pointer"
                      checked={t.completed}
                      onChange={() => handleCompleted(t.id)}
                    />{" "}
                    <span
                      className={`cursor-pointer ${
                        t.completed ? "line-through" : ""
                      }`}
                    >
                      {t.todo}
                    </span>{" "}
                  </div>
                  <button
                    className="bg-red-700 px-4 py-1 rounded-md cursor-pointer hover:bg-red-500"
                    onClick={() => handleDelete(t.id)}
                  >
                    Delete
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </>
  );
};

export default App;
