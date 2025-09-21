"use client";
import { useState } from "react";
import "./index.css";
import ShortUniqueId from "short-unique-id";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setinputValue] = useState("");
  const [state, setState] = useState("All");

  const uid = new ShortUniqueId();

  const handleinputValue = (event) => {
    setinputValue(event.target.value);
  };

  const handleAddButton = () => {
    if (inputValue.trim() === "") return;
    const uidWithTimestamp = uid.stamp(32);
    setTodos([
      ...todos,
      { todo: inputValue, status: "Active", id: uidWithTimestamp },
    ]);
    setinputValue("");
  };

  const handleChangeAllButton = () => {
    setState("All");
  };

  const handleChangeActiveButton = () => {
    setState("Active");
  };

  const handleChangeCompletedButton = () => {
    setState("Completed");
  };

  const toggleCheckbox = (id) => {
    const newTodo = todos.map((todo) =>
      todo.id === id
        ? { ...todo, status: todo.status == "Active" ? "Completed" : "Active" }
        : todo
    );
    setTodos(newTodo);
  };

  const filteredTodos =
    state === "All" ? todos : todos.filter((todo) => todo.status === state);

  console.log("this is todos now", todos);
  console.log("this is state now", state);

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  return (
    <div className="Container">
      <p className="todo">To-Do list</p>
      <div className="bigtask">
        <input
          className="task"
          placeholder="Add a new task..."
          onChange={handleinputValue}
          value={inputValue}
        />
        <button className="taskadd" onClick={handleAddButton}>
          Add
        </button>
      </div>
      <div className="copybig">
        <button
          className="all"
          onClick={handleChangeAllButton}
          style={{ backgroundColor: state === "All" ? "#3C82F6" : "white" }}
        >
          All
        </button>
        <button
          className="Active"
          onClick={handleChangeActiveButton}
          style={{
            backgroundColor: state === "Active" ? "#3C82F6" : "white",
          }}
        >
          Active
        </button>
        <button
          className="complete"
          onClick={handleChangeCompletedButton}
          style={{
            backgroundColor: state === "Completed" ? "#3C82F6" : "white",
          }}
        >
          Completed
        </button>
      </div>

      {todos.length === 0 && (
        <div className="text">No tasks yet. Add one above!</div>
      )}

      {filteredTodos.map((todo) => {
        return (
          <div key={todo.id} className="Create">
            <input
              className="taskcheck"
              type="checkbox"
              checked={todo.status === "Completed" ? true : false}
              onChange={() => toggleCheckbox(todo.id)}
            />
            <p className="create-pr">{todo.todo}</p>
            <button className="delete" onClick={() => handleDelete(todo.id)}>
              Delete
            </button>
          </div>
        );
      })}
      <div className="powerdiv">
        <p className="powertext">Powered by</p>
        <p className="pinecone">Pinecone Academy</p>
      </div>
    </div>
  );
}
