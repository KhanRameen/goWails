import {useEffect, useState} from 'react';
import './App';

import {
    GetTask,
    AddTask,
    DeleteTask
} from "../wailsjs/go/main/App"
import { main } from '../wailsjs/go/models';


function App() {
     const [tasks, setTasks] = useState<main.Task[] | []>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const data = await GetTask();
    setTasks(data);
  };

  const handleAdd = async () => {
    if (!input) return;
    const updated = await AddTask(input);
    setTasks(updated);
    setInput("");
  };

  const handleDelete = async (id: number) => {
    const updated = await DeleteTask(id);
    setTasks(updated);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🐾 Todo Pet</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {tasks?.map((t: any) => (
          <li key={t.id}>
            {t.text}
            <button onClick={() => handleDelete(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
