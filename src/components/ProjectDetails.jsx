import Tasks from "./Tasks.jsx";
import { useRef } from "react";

export default function ProjectDetails({ project, onTasksUpdated }) {
  const taskTextInput = useRef(null);

  const handleCreateTask = () => {
    if (!taskTextInput.current.value) return;

    onTasksUpdated(project.id, [...project.tasks, {id: Math.random().toString(), text: taskTextInput.current.value}])
  };

  return (
    <>
      <header className="pb-4 mb-4 border-b-2 border-stone-300">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-stone-600 mb-2">{project.title}</h1>
          <button className="text-stone-600 hover:text-stone-950">Delete</button>
        </div>

        <div className="text-start">
          <p className="mb-4 text-stone-400">{project.dueDate.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric"
          })}</p>

          <p className="text-stone-600 whitespace-pre-wrap">
            {project.description}
          </p>
        </div>
      </header>

      <div className="flex flex-col items-start">
        <h1 className="text-3xl font-bold text-stone-600 mb-2">Tasks</h1>

        <div className="flex items-baseline justify-start gap-4">
          <input ref={taskTextInput} className="w-64 px-2 py-1 rounded-sm bg-stone-200"/>
          <button
            onClick={handleCreateTask}
            className="text-stone-700 hover:text-stone-950">
            Add Task
          </button>
        </div>
      </div>

      <Tasks
        tasks={project.tasks}
        onTaskRemoved={(id) => {onTasksUpdated(project.id, project.tasks.filter(task => task.id !== id))}} />
    </>
  );
};