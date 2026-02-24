import React, { useState } from "react";
import "./index.css";

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  
  
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  
  function startEditing(index, task) {
    setEditingIndex(index);
    setEditingText(task);
  }

  function saveEdit(index) {
    if (editingText.trim() !== "") {
      const updatedTasks = [...tasks];
      updatedTasks[index] = editingText; 
      setTasks(updatedTasks);
      setEditingIndex(null); 
    }
  }

  function cancelEdit() {
    setEditingIndex(null); 
    setEditingText("");
  }

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>To-Do-List</h1>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task"
            value={newTask}
            onChange={handleInputChange}
          />
          <button className="add-button" onClick={addTask}>
            Add
          </button>
        </div>

        <ol>
          {tasks.map((task, index) => (
            <li key={index}>
             
              {editingIndex === index ? (
                <>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="edit-input"
                  />
                  <div>
                    <button className="save-button" onClick={() => saveEdit(index)}>
                      Save
                    </button>
                    <button className="cancel-button" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="text">{task}</span>
                  <div>
                   
                    <button
                      className="edit-button"
                      onClick={() => startEditing(index, task)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => deleteTask(index)}
                    >
                      Delete
                    </button>

                    <button
                      className="move-button"
                      onClick={() => moveTaskUp(index)}
                    >
                      ⬆️
                    </button>

                    <button
                      className="move-button"
                      onClick={() => moveTaskDown(index)}
                    >
                      ⬇️
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default ToDoList;