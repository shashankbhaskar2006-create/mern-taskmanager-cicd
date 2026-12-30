import { useEffect, useState } from "react";

function TaskList() {
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/tasks"
            );

            const data = await response.json();

            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    const toggleTask = async (id, completed) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/tasks/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        completed: !completed
                    })
                }
            );

            const updatedTask = await response.json();

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === updatedTask._id
                        ? updatedTask
                        : task
                )
            );
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    const deleteTask = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/tasks/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            console.log(data);

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== id)
            );
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div>
            <h2>My Tasks</h2>

            {tasks.map((task) => (
                <div key={task._id}>
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() =>
                            toggleTask(
                                task._id,
                                task.completed
                            )
                        }
                    />

                    <span
                        style={{
                            textDecoration: task.completed
                                ? "line-through"
                                : "none",
                            marginLeft: "10px"
                        }}
                    >
                        {task.title}
                    </span>

                    <button
                        onClick={() => deleteTask(task._id)}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TaskList;