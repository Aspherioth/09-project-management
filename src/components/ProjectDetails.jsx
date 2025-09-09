export default function ProjectDetails({ project }) {
  console.log(project);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-stone-600 mb-2">{project.title}</h1>
        <button className="text-stone-600 hover:text-stone-950">Delete</button>
      </div>

      <p className="mb-4 text-stone-400">{project.dueDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      })}</p>
    </>
  );
};