export default function Tasks({ tasks, onTaskRemoved }) {
  if (!tasks.length) return (<></>);

  return (
    <ul className="p-4 mt-8 rounded-md bg-stone-100">
      {tasks.map(task => (
        <li
          key={task.id}
          className="flex justify-between my-4">
          {task.text}
          <button
            onClick={() => onTaskRemoved(task.id)}
            className="text-stone-700 hover:text-red-500">
            Clear
          </button>
        </li>
      ))}
    </ul>
  );
};