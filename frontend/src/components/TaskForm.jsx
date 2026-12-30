import { useState } from "react";

function TaskForm() {
    const [title, setTitle] = useState("");
const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
        alert("Please enter a task");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/tasks",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        console.log("Created Task:", data);

        setTitle("");
    } catch (error) {
        console.error("Error creating task:", error);
        alert("Server error");
    }
};

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter task"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />

            <button type="submit">
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;