import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function Tasks() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const addTask = () => {
    if (title === "") {
      alert("Please Enter Task");
      return;
    }
    if (description === "") {
  alert("Please Enter Description");
  return;
  }
    if (dueDate === "") {
  alert("Please Select Due Date");
  return;
  }

    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      priority: priority,
      dueDate: dueDate,
      status: "Pending",
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setPriority("Low");
    setDueDate("");
  };
  const deleteTask = (id) => {
  setTasks(
    tasks.filter(task => task.id !== id)
  );
};
const completeTask = (id) => {
  const updatedTasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        status: "Completed",
      };
      
    }

    return task;
  });

  setTasks(updatedTasks);
};
const editTask = (id) => {
  const newTitle = prompt("Enter New Task Title");

  if (!newTitle) {
    return;
  }

  const updatedTasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        title: newTitle,
      };
    }

    return task;
  });

  setTasks(updatedTasks);
};
const filteredTasks = tasks.filter((task) => {

  const matchesSearch =
    task.title
      .toLowerCase()
      .includes(search.toLowerCase());

  if (filter === "Completed") {
    return matchesSearch && task.status === "Completed";
  }

  if (filter === "Pending") {
    return matchesSearch && task.status === "Pending";
  }

  if (filter === "High") {
    return matchesSearch && task.priority === "High";
  }

  return matchesSearch;
});
useEffect(() => {
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}, [tasks]);
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 text-primary">
         Employee Task Dashboard
      </h1>

      <input
        type="text"
        className="form-control"
        placeholder="Enter Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
  className="form-control mt-2"
  placeholder="Enter Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  ></textarea> 
       <select
  className="form-control mt-2"
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
  </select>
      <input
  type="date"
  className="form-control mt-2"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>

      <button
        className="btn btn-primary mt-3"
        onClick={addTask}
      >
        Add Task
      </button>
      <input
  type="text"
  className="form-control mt-3"
  placeholder="Search Task"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<select
  className="form-control mt-2"
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
>
  <option value="All">All Tasks</option>
  <option value="Completed">Completed</option>
  <option value="Pending">Pending</option>
  <option value="High">High Priority</option>
</select>
      <hr />
       <div className="row text-center mb-4">

  <div className="col-md-4 mb-3">
    <div className="card p-3">
      <h5>Total Tasks</h5>
      <h3>{tasks.length}</h3>
    </div>
  </div>

  <div className="col-md-4 mb-3">
    <div className="card p-3">
      <h5>Completed Tasks</h5>
      <h3>
        {tasks.filter(
          task => task.status === "Completed"
        ).length}
      </h3>
    </div>
  </div>

  <div className="col-md-4 mb-3">
    <div className="card p-3">
      <h5>Pending Tasks</h5>
      <h3>
        {tasks.filter(
          task => task.status === "Pending"
        ).length}
      </h3>
    </div>
  </div>

</div>

<hr />
      

      {filteredTasks.map((task) => (
        <div
          key={task.id}
          className="card p-3 mt-3 shadow"
        >
          <h5>{task.title}</h5>
          <p>{task.description}</p>
          <p>Priority : {task.priority}</p>
          <p>Due Date : {task.dueDate}</p>
          <p>Status : {task.status}</p>
          <button
  className="btn btn-success me-2"
  onClick={() => completeTask(task.id)}
>
  Complete
</button>

<button
  className="btn btn-warning me-2"
  onClick={() => editTask(task.id)}
>
  Edit
</button>

<button
  className="btn btn-danger"
  onClick={() => deleteTask(task.id)}
>
  Delete
</button>
        </div>
      ))}
    </div>
  );
}

export default Tasks;