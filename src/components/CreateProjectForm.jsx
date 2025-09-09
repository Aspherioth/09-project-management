import { useRef } from "react";

export default function CreateProjectForm({ onCreateProject, onCancelCreateProject }) {
  const refProjectForm = useRef(null);

  function handleCreateProject(event) {
    event.preventDefault();

    // TODO Add validation.
    const formData = new FormData(refProjectForm.current);
    const title = formData.get("project-title");
    const description = formData.get("project-description");
    const dueDate = formData.get("project-due-date");
    onCreateProject(title, description, dueDate);
    refProjectForm.current.reset();
  }

  return (
    <form
      ref={refProjectForm}
      onSubmit={handleCreateProject}
      className="mt-4 text-left"
    >
      <menu className="flex items-center justify-end gap-4 my-4">
        <button onClick={onCancelCreateProject} type="button" className="text-stone-800 hover:text-stone-950">Cancel</button>
        <button type="submit" className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button>
      </menu>

      <label
        className="text-sm font-bold uppercase text-stone-500"
        htmlFor="project-title"
      >
        Title
        <input
          id="project-title"
          name="project-title"
          type="text"
          className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
        />
      </label>

      <label
        className="text-sm font-bold uppercase text-stone-500"
        htmlFor="project-description"
      >
        Description
        <textarea
          id="project-description"
          name="project-description"
          rows="2"
          className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
        />
      </label>

      <label
        className="text-sm font-bold uppercase text-stone-500"
        htmlFor="project-due-date"
      >
        Due Date
        <input
          id="project-due-date"
          name="project-due-date"
          type="date"
          className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
        />
      </label>
    </form>
  );
};